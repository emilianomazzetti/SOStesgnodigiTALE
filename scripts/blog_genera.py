#!/usr/bin/env python3
"""Genera site/blog.html e contenuti/blog/blog-didattici.opml dalla tabella qui sotto.
Uso: python3 scripts/blog_genera.py
Per aggiungere un blog: una riga in T, poi rilancia lo script.
La pagina non contatta i blog: i titoli recenti li scrive scripts/blog_notizie.py. Nessun servizio esterno viene contattato dal sito."""
import pathlib
from html import escape as e
from xml.sax.saxutils import quoteattr as qa

DATA = "Thu, 10 Dec 2026 09:59:00 GMT"
# lingua (codice, nome), paese, nome, sito, feed
T = [
("it","Italiano","Italia","Maestro Alberto","https://www.maestroalberto.it/","https://www.maestroalberto.it/feed/"),
("it","Italiano","Italia","Blog di Davide Moreno","https://www.davidemoreno.it/blog/","https://www.davidemoreno.it/feed/"),
("en","Inglese","Stati Uniti","Ditch That Textbook (Matt Miller)","https://ditchthattextbook.com/","https://ditchthattextbook.com/feed/"),
("en","Inglese","Stati Uniti","Control Alt Achieve (Eric Curts)","https://www.controlaltachieve.com/","https://www.controlaltachieve.com/feeds/posts/default?alt=rss"),
("en","Inglese","Stati Uniti","Cult of Pedagogy (Jennifer Gonzalez)","https://www.cultofpedagogy.com/","https://www.cultofpedagogy.com/feed/"),
("en","Inglese","Regno Unito","TeacherToolkit (Ross Morrison McGill)","https://www.teachertoolkit.co.uk/blog/","https://www.teachertoolkit.co.uk/feed/"),
("fr","Francese","Francia","Charivari à l'école","https://www.charivarialecole.fr/","https://www.charivarialecole.fr/feed/"),
("fr","Francese","Francia","Outils Tice (Fidel Navamuel)","https://outilstice.com/","https://outilstice.com/feed/"),
("es","Spagnolo","Spagna","El Blog de Manu Velasco","https://www.elblogdemanuvelasco.com/","https://www.elblogdemanuvelasco.com/feeds/posts/default"),
("de","Tedesco","Germania","Bob Blume - Unterricht digital","https://bobblume.de/","https://bobblume.de/feed/"),
("de","Tedesco","Germania","Joscha Falck","https://joschafalck.de/","https://joschafalck.de/feed/"),
("ja","Giapponese","Giappone","Fight Teacher (現役教員の実践ブログ)","https://fight-teacher.com/","https://fight-teacher.com/feed/"),
("fi","Finlandese","Finlandia","Digi-HAMK Blog","https://blog.hamk.fi/digi-hamk/","https://blog.hamk.fi/digi-hamk/feed/"),
("no","Norvegese","Norvegia","Utdanningsnytt","https://www.utdanningsnytt.no/","https://www.utdanningsnytt.no/rss"),
]

R = pathlib.Path(__file__).resolve().parent.parent

def opml():
    righe = ['<?xml version="1.0" encoding="UTF-8"?>', '<opml version="2.0">', '  <head>',
             '    <title>Blog didattici: didattica digitale e pratica in classe</title>',
             f'    <dateCreated>{DATA}</dateCreated>', '  </head>', '  <body>',
             '    <outline text="Blog didattici" title="Blog didattici">']
    for _, _, _, n, s, f in T:
        righe.append(f'      <outline type="rss" text={qa(n)} title={qa(n)} xmlUrl={qa(f)} htmlUrl={qa(s)}/>')
    righe += ['    </outline>', '  </body>', '</opml>', '']
    (R / 'contenuti/blog/blog-didattici.opml').write_text('\n'.join(righe), encoding='utf-8')

def html():
    gruppi = {}
    for r in T:
        gruppi.setdefault((r[0], r[1]), []).append(r)
    sez = []
    for (cod, lingua), voci in gruppi.items():
        li = []
        for _, _, paese, n, s, f in voci:
            li.append(f'''    <li class="scheda">
      <h4 lang="{cod}">{e(n)}</h4>
      <ul class="etichette"><li class="etichetta">{e(paese)}</li><li class="etichetta">{e(lingua)}</li></ul>
      <p class="gruppo-controlli"><a class="btn link-esterno" href="{e(s)}" rel="noopener noreferrer">Sito<span class="solo-lettori"> di {e(n)} (apre un sito esterno)</span></a>
      <a class="btn link-esterno" href="{e(f)}" rel="noopener noreferrer">Feed RSS<span class="solo-lettori"> di {e(n)}</span></a></p>
    </li>''')
        sez.append(f'  <h3 id="lingua-{cod}" class="lingua">{e(lingua)}</h3>\n  <ul class="elenco">\n' + '\n'.join(li) + '\n  </ul>')
    pagina = PAGINA.replace('@@N@@', str(len(T))).replace('@@SEZIONI@@', '\n'.join(sez))
    (R / 'site/blog.html').write_text(pagina, encoding='utf-8')

PAGINA = '''<!DOCTYPE html>
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Blog didattici e feed RSS</title>
<link rel="stylesheet" href="../assets/css/base.css">
</head>
<body>
<a class="salta" href="#contenuto">Vai al contenuto</a>
<header class="testata">
  <div class="contenitore">
    <a href="../index.html"><strong>Materiali didattici inclusivi</strong></a>
    <div class="gruppo-controlli" role="group" aria-label="Aspetto della pagina">
      <button type="button" data-tema="chiaro" aria-pressed="false">Chiaro</button>
      <button type="button" data-tema="contrasto" aria-pressed="false">Alto contrasto</button>
      <button type="button" data-tema="scuro" aria-pressed="false">Scuro</button>
      <button type="button" data-dim="piu" aria-label="Ingrandisci il testo">A+</button>
      <button type="button" data-dim="meno" aria-label="Riduci il testo">A−</button>
    </div>
  </div>
</header>
<main id="contenuto" class="contenitore">
  <h1>Blog didattici e feed RSS</h1>
  <p>@@N@@ blog di docenti e formatori, in Italia e all'estero, su didattica digitale, intelligenza artificiale e pratica in classe. Sono <strong>spunti per il docente, non materiali per gli alunni</strong>: i contenuti sono di terzi e non li controlliamo.</p>
  <p class="avviso">Feed e indirizzi non sono ancora stati controllati uno a uno. Siti e feed possono cambiare o chiudere.</p>

  <h2>Come seguirli</h2>
  <p>Un <strong>feed RSS</strong> avvisa quando un blog pubblica un nuovo articolo. Per leggerli serve un lettore di feed (un'app o un'estensione del browser, ce ne sono di gratuite).</p>
  <ol>
    <li>Scarica l'elenco completo: <a class="btn" href="../contenuti/blog/blog-didattici.opml" download>Scarica l'elenco (file OPML)</a></li>
    <li>Nel lettore di feed cerca la voce «Importa» o «Importa OPML» e scegli il file scaricato.</li>
    <li>In alternativa, copia il link «Feed RSS» di un solo blog e incollalo nel lettore.</li>
  </ol>
  <p class="piccolo">Mentre la consulti, questa pagina non contatta i blog e non passa dati a nessuno: i titoli più recenti li raccoglie una volta al giorno un'automazione del sito.</p>

  <h2 id="ultimi-articoli">Ultimi articoli</h2>
  <p>I titoli più recenti dei blog dell'elenco, aggiornati una volta al giorno. I titoli in lingua straniera sono tradotti in italiano, con l'originale sotto. I titoli appena arrivati possono restare in lingua originale finché non vengono tradotti. Gli articoli sono nella lingua del blog.</p>
  <p id="ultimi-stato" role="status">Caricamento degli ultimi articoli…</p>
  <ul id="ultimi" class="elenco"></ul>

  <h2 id="elenco-blog">Elenco dei blog</h2>
@@SEZIONI@@
</main>
<footer class="piede"><div class="contenitore"><p class="piccolo">I siti linkati sono di terzi: non li gestiamo e non ne siamo responsabili. Nomi e titoli dei blog sono dei rispettivi autori.</p></div></footer>
<script src="../assets/js/preferenze.js"></script>
<script src="../assets/js/blog.js"></script>
</body>
</html>
'''

if __name__ == '__main__':
    opml(); html(); print(f'{len(T)} blog: site/blog.html e contenuti/blog/blog-didattici.opml aggiornati')
