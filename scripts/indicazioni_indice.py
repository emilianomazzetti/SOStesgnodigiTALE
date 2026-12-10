"""Rigenera indicazioni/INDICE.md dai file in indicazioni/md/. Uso: python3 scripts/indicazioni_indice.py"""
import glob, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TESTA = '''# Indice delle Indicazioni Nazionali

Parti da qui. Scegli il testo con la tabella della sezione 5 di `CLAUDE.md` (ordine, classe, anno scolastico), poi apri solo il file che serve, alle righe indicate.

## Testi

| Cartella | Testo | Uso |
|---|---|---|
| `md/2025/` | Indicazioni Nazionali per il curricolo 2025, PDF del 9 dicembre 2025 (`originali/Indicazioni Nazionali 2025 - DM 221 2025.pdf`) | **ufficiale**, per le classi che seguono il 2025. Da confermare che coincida con l'allegato al D.M. 221/2025 |
| `md/2012/` | Indicazioni nazionali per il curricolo 2012, D.M. 254/2012, Annali della Pubblica Istruzione (`originali/Indicazioni Nazionali 2012 - DM 254 2012.pdf`) | **ufficiale**, per le classi che seguono ancora il 2012 |
| `md/2025-bozza/` | Bozza “Materiali per il dibattito pubblico”, marzo 2025 | **non citare**: superata dal testo definitivo; solo per confronto |

## Come sono fatti i file

- Conversione automatica con `scripts/indicazioni_converti.py <versione>`; questo indice con `scripts/indicazioni_indice.py`.
- `<!-- pagina N (pdf M) -->`: N è il numero stampato sulla pagina, da citare in `indicazioni_ref` insieme al file.
- Infanzia: un file per campo di esperienza; obiettivi e traguardi valgono per tutta la scuola dell'infanzia, non per età.
- Primo ciclo: una cartella per disciplina con `introduzione.md`, `primaria.md` (al termine della terza e della quinta) e `secondaria.md` (al termine della terza).
- 2025: latino (LEL), seconda lingua comunitaria e strumento musicale solo secondaria; STEM solo introduzione trasversale.
- 2012: inglese e seconda lingua comunitaria sono un'unica disciplina (`inglese-e-seconda-lingua/`); il `secondaria.md` contiene prima l'inglese e poi la seconda lingua. Non ci sono latino, strumento musicale e STEM. Le integrazioni in appendice al PDF non sono convertite.
- Titoli e a capo possono essere imperfetti: il testo da citare va sempre confrontato con il PDF.

## File

| File | Righe | Pagine | Titoli di traguardi, competenze e obiettivi (riga) |
|---|---|---|---|
'''
rows = []
for v in ('2025', '2012', '2025-bozza'):
    for f in sorted(glob.glob(os.path.join(ROOT, 'indicazioni', 'md', v, '**', '*.md'), recursive=True)):
        L = open(f, encoding='utf-8').read().splitlines()
        pp = [int(m.group(1)) for l in L for m in [re.match(r'<!-- pagina (\d+)', l)] if m]
        secs = [f'{i+1}: {l[3:].strip()[:60]}' for i, l in enumerate(L)
                if re.match(r'## (COMPETENZE ATTESE|OBIETTIVI SPECIFICI|Traguardi|Obiettivi di apprendimento)', l, re.I)]
        rows.append(f'| `{os.path.relpath(f, os.path.join(ROOT, "indicazioni"))}` | {len(L)} | '
                    f'{min(pp)}–{max(pp) if pp else ""} | {"<br>".join(secs)} |')
open(os.path.join(ROOT, 'indicazioni', 'INDICE.md'), 'w', encoding='utf-8').write(TESTA + '\n'.join(rows) + '\n')
print(len(rows), 'file')
