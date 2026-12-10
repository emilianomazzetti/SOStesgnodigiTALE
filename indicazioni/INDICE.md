# Indice delle Indicazioni Nazionali

Partire da qui: leggere solo il file di ordine e disciplina che serve.

## Documenti
| Anno | File originale | Stato |
|---|---|---|
| 2025 | `originali/indicazioni-nazionali-2025.pdf` | Testo di riferimento (D.M. 9 dicembre 2025 n. 221). **Da confermare**: il PDF non riporta il numero del decreto. |
| 2012 | `originali/indicazioni-nazionali-2012.pdf` | D.M. 254/2012 (Annali della Pubblica Istruzione, numero speciale). |
| — | `originali/bozza-2025-dibattito-pubblico-NON-USARE.pdf` | «Materiali per il dibattito pubblico»: **bozza, non citare**. |

La conversione si rifà con `python3 scripts/converti_indicazioni.py` (serve `pdftotext`).
Ogni file `md/` indica le pagine; i marcatori `<!-- pag. N -->` riportano il numero **stampato** sul documento.
Primaria e secondaria sono nello stesso file di disciplina, come nei documenti originali.
Il PDF 2025 ha l'indice sfasato di una pagina: i file 2025 includono una pagina in più all'inizio.

## Quale documento usare (a.s. 2026/27)
Infanzia, primaria 1ª, secondaria 1ª → **2025**. Tutte le altre classi → **2012**. Tabella completa in `CLAUDE.md` §5;
`scripts/valida.py` la applica in automatico.

## 2025 – `md/2025/`
- `generale/premessa-finalita-profilo-curricolo.md` (pag. 6–24)
- `infanzia/campi-di-esperienza.md` (pag. 25–34): Il sé e l'altro · Il corpo e il movimento · Immagini, suoni, colori · I discorsi e le parole · La conoscenza del mondo. Per ogni campo: Finalità, Competenze attese, Obiettivi specifici.
- `primo-ciclo/`: `italiano`, `latino-lel`, `lingua-inglese`, `seconda-lingua-comunitaria`, `storia`, `geografia`, `stem-introduzione`, `matematica`, `scienze`, `tecnologia`, `musica`, `strumento-musicale`, `arte-e-immagine`, `educazione-motoria-fisica`. Obiettivi specifici al termine della classe terza e quinta (primaria) e della classe terza (secondaria).

## 2012 – `md/2012/`
- `generale/cultura-finalita-curricolo.md` (pag. 1–20)
- `infanzia/campi-di-esperienza.md` (pag. 21–30)
- `primo-ciclo/`: `introduzione`, `italiano`, `lingua-inglese-seconda-lingua`, `storia`, `geografia`, `matematica`, `scienze`, `musica`, `arte-e-immagine`, `educazione-fisica`, `tecnologia`. Obiettivi al termine della classe terza e quinta (primaria) e della classe terza (secondaria).
- `religione-cattolica.md` (appendice)
