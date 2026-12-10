#!/usr/bin/env python3
"""Scarica i feed dei blog (tabella T in blog_genera.py) e scrive
contenuti/blog/notizie.json con gli ultimi articoli: solo titolo, link, data e blog.
Uso: python3 scripts/blog_notizie.py   (lo esegue ogni giorno .github/workflows/blog-notizie.yml)
Solo libreria standard. I feed sono dati di terzi: si tiene solo testo semplice, mai HTML,
e solo link http/https. Un feed che non risponde non blocca gli altri."""
import json, pathlib, re, sys, html, urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from blog_genera import T, R

PER_BLOG = 3          # articoli tenuti per ogni blog
TOTALE = 30           # articoli mostrati in tutto
MAX_BYTE = 3_000_000  # oltre questa dimensione il feed si scarta
UA = 'Mozilla/5.0 (compatible; lettore-feed-sito-didattico)'
USCITA = R / 'contenuti/blog/notizie.json'


def testo(t, n=200):
    """Testo semplice: niente tag, spazi compattati, lunghezza limitata."""
    t = html.unescape(re.sub(r'<[^>]*>', ' ', t or ''))
    t = re.sub(r'\s+', ' ', t).strip()
    return t if len(t) <= n else t[:n - 1].rstrip() + '…'


def data_iso(t):
    t = (t or '').strip()
    if not t:
        return ''
    try:
        d = parsedate_to_datetime(t)
    except (TypeError, ValueError):
        try:
            d = datetime.fromisoformat(t.replace('Z', '+00:00'))
        except ValueError:
            return ''
    if d.tzinfo is None:
        d = d.replace(tzinfo=timezone.utc)
    return d.astimezone(timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')


def link_ok(u):
    return u if re.match(r'^https?://', u or '', re.I) else ''


def nome_locale(el):
    return el.tag.rsplit('}', 1)[-1]


def figlio(el, nome):
    for c in el:
        if nome_locale(c) == nome:
            return c
    return None


def voci(xml):
    """Restituisce (titolo, link, data) da un feed RSS 2.0, RSS 1.0 o Atom."""
    radice = ET.fromstring(xml)
    for el in radice.iter():
        n = nome_locale(el)
        if n not in ('item', 'entry'):
            continue
        tit = figlio(el, 'title')
        tit = testo(''.join(tit.itertext())) if tit is not None else ''
        lnk = ''
        for c in el:
            if nome_locale(c) != 'link':
                continue
            if c.get('href'):  # Atom: preferisci rel="alternate" o senza rel
                if c.get('rel', 'alternate') == 'alternate':
                    lnk = c.get('href'); break
            elif (c.text or '').strip():
                lnk = c.text.strip(); break
        dt = ''
        for k in ('pubDate', 'published', 'updated', 'date'):
            c = figlio(el, k)
            if c is not None and c.text:
                dt = data_iso(c.text)
                if dt:
                    break
        lnk = link_ok(lnk)
        if tit and lnk:
            yield tit, lnk, dt


def scarica(url):
    req = urllib.request.Request(url, headers={'User-Agent': UA})
    with urllib.request.urlopen(req, timeout=20) as r:
        dati = r.read(MAX_BYTE + 1)
    if len(dati) > MAX_BYTE:
        raise ValueError('feed troppo grande')
    return dati


# Se l'indirizzo del feed non funziona, si cerca il feed partendo dal sito:
# prima i link <link rel="alternate"> della home, poi gli indirizzi più comuni.
DIAGNOSI = []
COMUNI = ['feed/', 'feeds/posts/default?alt=rss', 'rss.xml', 'feed.xml', 'rss/', 'atom.xml', 'index.xml']


def candidati(sito):
    from urllib.parse import urljoin
    trovati = []
    DIAGNOSI.clear()
    try:
        pagina = scarica(sito).decode('utf-8', 'replace')
        DIAGNOSI.append('home raggiungibile')
        for tag in re.findall(r'<link\b[^>]*>', pagina, re.I):
            if re.search(r'rel=["\']?alternate', tag, re.I) and re.search(r'(rss|atom)\+xml', tag, re.I):
                h = re.search(r'href=["\']([^"\']+)', tag, re.I)
                if h:
                    trovati.append(urljoin(sito, html.unescape(h.group(1))))
    except Exception as e:
        DIAGNOSI.append(f'home: {type(e).__name__}: {testo(str(e), 80)}')
    DIAGNOSI.append('link al feed nella home: ' + (', '.join(trovati) or 'nessuno'))
    base = re.match(r'^https?://[^/]+/', sito).group(0)
    for c in COMUNI:
        trovati += [urljoin(sito, c), urljoin(base, c)]
    visti = []
    for u in trovati:
        if link_ok(u) and u not in visti and 'comments' not in u:
            visti.append(u)
    return visti


def leggi(feed, sito):
    """Restituisce (articoli, indirizzo usato). Prova il feed indicato, poi cerca dal sito."""
    try:
        v = list(voci(scarica(feed)))
        if v:
            return v, feed
    except Exception as e:
        errore = e
    else:
        errore = ValueError('feed senza articoli')
    for u in candidati(sito):
        if u == feed:
            continue
        try:
            v = list(voci(scarica(u)))
            if v:
                return v, u
        except Exception:
            continue
    raise errore


def main():
    articoli, esiti = [], []
    for cod, _, _, nome, sito, feed in T:
        try:
            v, usato = leggi(feed, sito)
            v = sorted(v, key=lambda x: x[2], reverse=True)[:PER_BLOG]
            for tit, lnk, dt in v:
                articoli.append({'titolo': tit, 'link': lnk, 'data': dt, 'blog': nome, 'lingua': cod})
            esiti.append(f'ok   {len(v)}  {nome}' + ('' if usato == feed else f'  NUOVO FEED: {usato}'))
        except Exception as e:  # un feed rotto non ferma gli altri
            esiti.append(f'ERRORE  {nome}: {type(e).__name__}: {testo(str(e), 120)} | ' + '; '.join(DIAGNOSI))
    articoli.sort(key=lambda a: a['data'], reverse=True)
    print('\n'.join(esiti))
    if not articoli:
        print('Nessun articolo letto: notizie.json non viene modificato.')
        return 1
    USCITA.write_text(json.dumps({
        'aggiornato': datetime.now(timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ'),
        'articoli': articoli[:TOTALE]}, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
    print(f'{len(articoli[:TOTALE])} articoli scritti in {USCITA.relative_to(R)}')
    return 0


if __name__ == '__main__':
    sys.exit(main())
