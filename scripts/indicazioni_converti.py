"""Converte i PDF delle Indicazioni Nazionali in file md divisi per ordine e disciplina.

Uso:  python3 scripts/indicazioni_converti.py 2025|2012|2025-bozza
Legge il PDF da indicazioni/originali/, scrive in indicazioni/md/<versione>/ (la cartella viene ricreata).
Richiede pdftotext (poppler-utils). Ogni file riporta i commenti <!-- pagina N --> per le citazioni.
"""
import os, re, shutil, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P, S = 'primaria', 'secondaria'
SPLIT_25 = [(r'^## SCUOLA PRIMARIA\s*$', P), (r'^## SCUOLA SECONDARIA DI PRIMO GRADO\s*$', S)]
SPLIT_12 = [(r'^## Traguardi .*scuola primaria', P), (r'^## Traguardi .*scuola secondaria', S)]

# sezione: (file o cartella, titolo, regex della riga di inizio, pagina pdf minima, divisione per ordine)
DOC = {
 '2025': dict(
  pdf='Indicazioni Nazionali 2025 - DM 221 2025.pdf', nome='Indicazioni Nazionali per il curricolo 2025',
  stato='Testo definitivo 2025 (PDF del 9 dicembre 2025). Verificare che coincida con l’allegato al D.M. 221/2025.',
  offset=1, fine=r'^__FINE__$', split=SPLIT_25,
  sez=[('premessa-e-curricolo', 'Premesse, finalità, profilo, organizzazione del curricolo', r'^Premesse culturali alle Indicazioni Nazionali', 7, None),
       ('infanzia/introduzione', 'Scuola dell’infanzia', r'^INDICAZIONI NAZIONALI PER LA SCUOLA DELL’INFANZIA', 26, None),
       ('infanzia/campo-il-se-e-l-altro', 'Campo di esperienza: Il sé e l’altro', r'^CAMPO DI ESPERIENZA', 29, None),
       ('infanzia/campo-il-corpo-e-il-movimento', 'Campo di esperienza: Il corpo e il movimento', r'^CAMPO DI ESPERIENZA', 30, None),
       ('infanzia/campo-immagini-suoni-colori', 'Campo di esperienza: Immagini, suoni e colori', r'^CAMPO DI ESPERIENZA', 31, None),
       ('infanzia/campo-i-discorsi-e-le-parole', 'Campo di esperienza: I discorsi e le parole', r'^CAMPO DI ESPERIENZA', 32, None),
       ('infanzia/campo-la-conoscenza-del-mondo', 'Campo di esperienza: La conoscenza del mondo', r'^CAMPO DI ESPERIENZA', 33, None),
       ('infanzia/passaggio-alla-primaria', 'Dalla scuola dell’infanzia alla scuola primaria', r'^Dalla scuola dell’infanzia alla scuola primaria', 35, None),
       ('primo-ciclo/introduzione', 'Scuole del primo ciclo', r'^INDICAZIONI NAZIONALI PER LE SCUOLE DEL PRIMO', 36, None),
       ('primo-ciclo/italiano', 'Italiano', r'^ITALIANO \(lingua e letteratura\)', 36, 'split'),
       ('primo-ciclo/latino-lel', 'Latino per l’educazione linguistica (LEL)', r'^LATINO PER L’EDUCAZIONE LINGUISTICA', 44, S),
       ('primo-ciclo/inglese', 'Lingua inglese', r'^LINGUA INGLESE\s*$', 46, 'split'),
       ('primo-ciclo/seconda-lingua-comunitaria', 'Seconda lingua comunitaria', r'^SECONDA LINGUA COMUNITARIA', 51, S),
       ('primo-ciclo/storia', 'Storia', r'^STORIA\s*$', 55, 'split'),
       ('primo-ciclo/geografia', 'Geografia', r'^GEOGRAFIA\s*$', 61, 'split'),
       ('primo-ciclo/stem', 'Istruzione integrata matematico-scientifico-tecnologica (STEM)', r'^Istruzione integrata matematico', 66, 'introduzione'),
       ('primo-ciclo/matematica', 'Matematica', r'^MATEMATICA\s*$', 68, 'split'),
       ('primo-ciclo/scienze', 'Scienze', r'^SCIENZE\s*$', 75, 'split'),
       ('primo-ciclo/tecnologia', 'Tecnologia', r'^TECNOLOGIA\s*$', 81, 'split'),
       ('primo-ciclo/musica', 'Musica', r'^MUSICA\s*$', 86, 'split'),
       ('primo-ciclo/strumento-musicale', 'Strumento musicale', r'^STRUMENTO MUSICALE', 89, S),
       ('primo-ciclo/arte-e-immagine', 'Arte e immagine', r'^ARTE E IMMAGINE', 93, 'split'),
       ('primo-ciclo/educazione-motoria-fisica', 'Educazione motoria e fisica', r'^EDUCAZIONE MOTORIA E FISICA', 99, 'split')]),
 '2012': dict(
  pdf='Indicazioni Nazionali 2012 - DM 254 2012.pdf', nome='Indicazioni nazionali per il curricolo 2012 (D.M. 254/2012, Annali della Pubblica Istruzione)',
  stato='Testo ufficiale 2012.', offset=None, fine=r'^Appendice: Integrazioni', split=SPLIT_12,
  sez=[('premessa-e-curricolo', 'Cultura scuola persona, finalità generali, organizzazione del curricolo', r'^Regolamento recante', 10, None),
       ('infanzia/introduzione', 'La scuola dell’infanzia', r'^La scuola dell’infanzia\s*$', 28, None),
       ('infanzia/campo-il-se-e-l-altro', 'Campo di esperienza: Il sé e l’altro', r'^Il sé e l’altro\s*$', 31, None),
       ('infanzia/campo-il-corpo-e-il-movimento', 'Campo di esperienza: Il corpo e il movimento', r'^Il corpo e il movimento\s*$', 32, None),
       ('infanzia/campo-immagini-suoni-colori', 'Campo di esperienza: Immagini, suoni, colori', r'^Immagini, suoni, colori\s*$', 33, None),
       ('infanzia/campo-i-discorsi-e-le-parole', 'Campo di esperienza: I discorsi e le parole', r'^I discorsi e le parole\s*$', 34, None),
       ('infanzia/campo-la-conoscenza-del-mondo', 'Campo di esperienza: La conoscenza del mondo', r'^La conoscenza del mondo\s*$', 35, None),
       ('infanzia/passaggio-alla-primaria', 'Dalla scuola dell’infanzia alla scuola primaria', r'^Dalla scuola dell’infanzia alla scuola primaria', 36, None),
       ('primo-ciclo/introduzione', 'La scuola del primo ciclo', r'^La scuola del primo ciclo\s*$', 38, None),
       ('primo-ciclo/italiano', 'Italiano', r'^italiano\s*$', 43, 'split'),
       ('primo-ciclo/inglese-e-seconda-lingua', 'Lingua inglese e seconda lingua comunitaria', r'^lingua inglese e seconda lingua comunitaria', 53, 'split'),
       ('primo-ciclo/storia', 'Storia', r'^storia\s*$', 58, 'split'),
       ('primo-ciclo/geografia', 'Geografia', r'^geografia\s*$', 63, 'split'),
       ('primo-ciclo/matematica', 'Matematica', r'^matematica\s*$', 67, 'split'),
       ('primo-ciclo/scienze', 'Scienze', r'^scienze\s*$', 73, 'split'),
       ('primo-ciclo/musica', 'Musica', r'^musica\s*$', 78, 'split'),
       ('primo-ciclo/arte-e-immagine', 'Arte e immagine', r'^arte e immagine\s*$', 80, 'split'),
       ('primo-ciclo/educazione-fisica', 'Educazione fisica', r'^educazione fisica\s*$', 83, 'split'),
       ('primo-ciclo/tecnologia', 'Tecnologia', r'^tecnologia\s*$', 86, 'split')]),
 '2025-bozza': dict(
  pdf='Nuove indicazioni 2025 - bozza marzo 2025.pdf', nome='Nuove Indicazioni 2025 – Materiali per il dibattito pubblico (marzo 2025)',
  stato='**BOZZA superata dal testo definitivo 2025: non citare.** Conservata solo come confronto.',
  offset=1, fine=r'^Appendice n\. 1', split=SPLIT_25,
  sez=[('premessa-e-curricolo', 'Premessa, finalità, profilo, organizzazione del curricolo', r'^Premessa\s*$', 3, None),
       ('infanzia/introduzione', 'Scuola dell’infanzia', r'^INDICAZIONI NAZIONALI PER LA SCUOLA DELL’INFANZIA', 23, None),
       ('infanzia/campo-il-se-e-l-altro', 'Campo di esperienza: Il sé e l’altro', r'^CAMPO DI ESPERIENZA Il sé', 26, None),
       ('infanzia/campo-il-corpo-e-il-movimento', 'Campo di esperienza: Il corpo e il movimento', r'^CAMPO DI ESPERIENZA Il corpo', 27, None),
       ('infanzia/campo-immagini-suoni-colori', 'Campo di esperienza: Immagini, suoni, colori', r'^CAMPO DI ESPERIENZA Immagini', 28, None),
       ('infanzia/campo-i-discorsi-e-le-parole', 'Campo di esperienza: I discorsi e le parole', r'^CAMPO DI ESPERIENZA I discorsi', 30, None),
       ('infanzia/campo-la-conoscenza-del-mondo', 'Campo di esperienza: La conoscenza del mondo', r'^CAMPO DI ESPERIENZA La conoscenza', 32, None),
       ('infanzia/passaggio-alla-primaria', 'Dalla scuola dell’infanzia alla scuola primaria', r'^Dalla scuola dell’infanzia alla scuola primaria', 35, None),
       ('primo-ciclo/introduzione', 'Le discipline', r'^Le discipline\s*$', 36, None),
       ('primo-ciclo/italiano', 'Italiano', r'^ITALIANO \(Lingua e Letteratura\)', 37, 'split'),
       ('primo-ciclo/latino-lel', 'Latino per l’educazione linguistica (LEL)', r'^LATINO PER L’EDUCAZIONE', 49, S),
       ('primo-ciclo/inglese', 'Lingua inglese', r'^LINGUA INGLESE\s*$', 53, 'split'),
       ('primo-ciclo/seconda-lingua-comunitaria', 'Seconda lingua comunitaria', r'^SECONDA LINGUA COMUNITARIA', 61, S),
       ('primo-ciclo/storia', 'Storia', r'^STORIA\s*$', 69, 'split'),
       ('primo-ciclo/geografia', 'Geografia', r'^GEOGRAFIA\s*$', 79, 'split'),
       ('primo-ciclo/stem', 'Istruzione integrata STEM', r'^Istruzione integrata STEM', 88, 'introduzione'),
       ('primo-ciclo/matematica', 'Matematica', r'^MATEMATICA\s*$', 91, 'split'),
       ('primo-ciclo/tecnologia', 'Tecnologia', r'^TECNOLOGIA\s*$', 102, 'split'),
       ('primo-ciclo/scienze', 'Scienze', r'^SCIENZE\s*$', 109, 'split'),
       ('primo-ciclo/musica', 'Musica', r'^MUSICA\s*$', 117, 'split'),
       ('primo-ciclo/strumento-musicale', 'Strumento musicale', r'^STRUMENTO MUSICALE', 123, S),
       ('primo-ciclo/arte-e-immagine', 'Arte e immagine', r'^ARTE E IMMAGINE', 129, 'split'),
       ('primo-ciclo/educazione-motoria-fisica', 'Educazione motoria – Educazione fisica', r'^EDUCAZIONE MOTORIA', 134, 'split')]),
}

# righe di servizio da togliere (intestazioni e piè di pagina dell'impaginato 2012)
JUNK = [r'^\d+ • indicazioni nazionali per la scuola', r'^[a-zà-ù’ ,]+ • \d+$', r'\.indd\b', r'^\d\d/\d\d/\d\d \d\d:\d\d$']
FULL = 85
NUM_PAG = {}

def pagine(pdf):
    raw = subprocess.run(['pdftotext', pdf, '-'], capture_output=True, text=True, check=True).stdout
    return raw.split('\f')

def numero(i, d):
    """Numero di pagina stampato per la pagina pdf i (1-based)."""
    return i - d['offset'] if d['offset'] is not None else NUM_PAG.get(i, i)

def righe(pages, d):
    out = []  # (pagina pdf, testo)
    for i, p in enumerate(pages, 1):
        ls = [l.rstrip() for l in p.splitlines()]
        for l in ls:
            m = re.match(r'^(\d+) • indicazioni nazionali per la scuola|^[a-zà-ù’ ,]+ • (\d+)$', l.strip())
            if m: NUM_PAG[i] = int(m.group(1) or m.group(2))
        while ls and not ls[-1].strip(): ls.pop()
        if ls and re.fullmatch(r'\d+', ls[-1].strip()): ls.pop()
        for l in ls:
            if any(re.search(j, l.strip()) for j in JUNK): continue
            out.append((i, l))
    return out

def titolo(s):
    if re.match(r'^(Traguardi|Obiettivi di apprendimento|Obiettivi generali|Competenze attese)', s): return True
    letters = re.sub(r'[^A-Za-zÀ-ÿ]', '', s)
    return len(letters) >= 4 and letters.isupper() and len(s) < 110

def converti(rows, d):
    out, para, pag = [], '', None
    def flush():
        nonlocal para
        if para: out.append(para.strip()); para = ''
    prev = ''
    for i, l in rows:
        if i != pag:
            flush(); out.append(f'<!-- pagina {numero(i, d)} (pdf {i}) -->'); pag = i
        s = l.strip()
        if not s: flush(); prev = ''; continue
        if out and out[-1].startswith('## ') and not para and s[:1].islower() and not out[-1].rstrip().endswith('.'):
            out[-1] += ' ' + s; prev = l; continue  # titolo andato a capo
        if titolo(s):
            flush(); out.append('## ' + s)
        elif s.startswith(('•', '- ', '– ', '·')) and len(s) > 2:
            flush(); para = '- ' + s.lstrip('•-–·⁠ ').strip()
        elif para and len(prev.rstrip()) < FULL and (not para.startswith('- ') or s[:1].isupper()):
            flush(); para = s
        else:
            para = (para + ' ' + s) if para else s
        prev = l
    flush()
    return '\n\n'.join(out)

def scrivi(path, titolo_f, d, testo):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    pp = [int(x) for x in re.findall(r'<!-- pagina (\d+)', testo)]
    head = (f'# {titolo_f}\n\n> Fonte: `indicazioni/originali/{d["pdf"]}`, {d["nome"]}, pagine {min(pp)}–{max(pp)}. '
            f'{d["stato"]} Conversione automatica: per citare un obiettivo copia il testo da qui e controllalo sul PDF.\n\n')
    open(path, 'w', encoding='utf-8').write(head + testo.strip() + '\n')

def main(ver):
    d = DOC[ver]
    pdf = os.path.join(ROOT, 'indicazioni', 'originali', d['pdf'])
    outdir = os.path.join(ROOT, 'indicazioni', 'md', ver)
    shutil.rmtree(outdir, ignore_errors=True)
    rows = righe(pagine(pdf), d)
    starts, k = [], 0
    for fn, tit, rx, minp, kind in d['sez']:
        while not (rows[k][0] >= minp and re.search(rx, rows[k][1].strip())):
            k += 1
            if k >= len(rows): sys.exit(f'non trovato: {fn} {rx}')
        starts.append(k); k += 1
    end = next((j for j in range(starts[-1], len(rows)) if re.search(d['fine'], rows[j][1].strip())), len(rows))
    for n, (fn, tit, rx, minp, kind) in enumerate(d['sez']):
        chunk = rows[starts[n]: starts[n+1] if n + 1 < len(starts) else end]
        md = converti(chunk, d)
        if kind is None:
            scrivi(os.path.join(outdir, fn + '.md'), tit, d, md)
        elif kind in (S, 'introduzione'):
            nome = {S: 'Scuola secondaria di primo grado', 'introduzione': 'Introduzione'}[kind]
            scrivi(os.path.join(outdir, fn, kind + '.md'), f'{tit} – {nome}', d, md)
        else:
            lines = md.split('\n'); cuts = [(0, 'introduzione')]
            for j, l in enumerate(lines):
                for r, name in d['split']:
                    if re.match(r, l) and name not in [c[1] for c in cuts]: cuts.append((j, name))
            cuts.append((len(lines), None))
            for (a, name), (b, _) in zip(cuts, cuts[1:]):
                part = lines[a:b]
                if not part or not part[0].startswith('<!--'):
                    page = [x for x in lines[:a] if x.startswith('<!-- pagina')]
                    if page: part = [page[-1], ''] + part
                nome = {'introduzione': 'Introduzione', P: 'Scuola primaria', S: 'Scuola secondaria di primo grado'}[name]
                scrivi(os.path.join(outdir, fn, name + '.md'), f'{tit} – {nome}', d, '\n'.join(part))
    for r, _, fs in sorted(os.walk(outdir)):
        for f in sorted(fs):
            p = os.path.join(r, f); print(os.path.relpath(p, outdir), sum(1 for _ in open(p, encoding='utf-8')))

if __name__ == '__main__':
    main(sys.argv[1])
