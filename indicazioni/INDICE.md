# Indice delle Indicazioni Nazionali

Parti da qui. Apri solo il file di ordine e disciplina che serve, alle righe indicate.

## Stato dei testi

| Testo | Stato | Dove |
|---|---|---|
| Nuove Indicazioni 2025, **bozza** “Materiali per il dibattito pubblico” (marzo 2025) | presente, convertito | `originali/`, `md/2025-bozza/` |
| **D.M. 9 dicembre 2025 n. 221** (testo ufficiale 2025) | **MANCA** | – |
| **D.M. 254/2012** (Indicazioni 2012) | **MANCA** | – |

**Attenzione.** La bozza non è il testo ufficiale. Non usarla per citare obiettivi nei metadati (`indicazioni_ref`): finché mancano i testi ufficiali, i materiali restano in `stato: bozza` e non si pubblicano (CLAUDE.md, sezione 5).

## Come è fatto `md/`

- Conversione automatica dal PDF con `scripts/indicazioni_converti.py` e `scripts/indicazioni_dividi.py`. I commenti `<!-- pagina N -->` danno la pagina del documento, da citare insieme al file.
- Infanzia: un file per campo di esperienza; obiettivi e competenze sono per l'intera scuola dell'infanzia, non per età.
- Primo ciclo: una cartella per disciplina con `introduzione.md` (perché si studia, finalità), `primaria.md` (competenze al termine della quinta, obiettivi al termine della terza e della quinta) e `secondaria.md` (competenze e obiettivi al termine della terza).
- Latino (LEL), seconda lingua comunitaria e strumento musicale: solo secondaria. STEM: solo introduzione trasversale. Tecnologia primaria: obiettivi solo al termine della terza.
- Righe di titoli e a capo possono essere imperfette: per una citazione esatta confronta sempre con il PDF.

## File

| File | Righe | Pagine | Sezioni (riga: titolo) |
|---|---|---|---|
| `md/2025-bozza/infanzia/campo-i-discorsi-e-le-parole.md` | 91 | 30–31 | 20: Competenze attese<br>56: Obiettivi specifici |
| `md/2025-bozza/infanzia/campo-il-corpo-e-il-movimento.md` | 69 | 26–28 | 26: Competenze attese<br>42: Obiettivi specifici |
| `md/2025-bozza/infanzia/campo-il-se-e-l-altro.md` | 61 | 25–26 | 26: Competenze attese<br>42: Obiettivi specifici |
| `md/2025-bozza/infanzia/campo-immagini-suoni-colori.md` | 69 | 28–30 | 22: Competenze attese<br>40: Obiettivi specifici |
| `md/2025-bozza/infanzia/campo-la-conoscenza-del-mondo.md` | 121 | 31–34 | 28: Competenze attese<br>48: Obiettivi specifici |
| `md/2025-bozza/infanzia/introduzione.md` | 81 | 22–25 |  |
| `md/2025-bozza/premessa-e-curricolo.md` | 873 | 1–21 |  |
| `md/2025-bozza/primo-ciclo/arte-e-immagine/introduzione.md` | 55 | 128–129 |  |
| `md/2025-bozza/primo-ciclo/arte-e-immagine/primaria.md` | 58 | 129–130 | 11: Competenze attese al termine della classe quinta<br>23: Obiettivi specifici di apprendimento al termine della classe terza<br>37: Obiettivi specifici di apprendimento al termine della classe quinta |
| `md/2025-bozza/primo-ciclo/arte-e-immagine/secondaria.md` | 138 | 130–132 | 11: Competenze attese al termine della classe terza<br>23: Obiettivi specifici di apprendimento al termine della classe terza |
| `md/2025-bozza/primo-ciclo/educazione-motoria-fisica/introduzione.md` | 65 | 133–135 |  |
| `md/2025-bozza/primo-ciclo/educazione-motoria-fisica/primaria.md` | 148 | 135–136 | 11: Competenze attese al termine della classe quinta<br>29: Obiettivi specifici di apprendimento al termine della classe terza<br>71: Obiettivi specifici di apprendimento al termine della classe quinta |
| `md/2025-bozza/primo-ciclo/educazione-motoria-fisica/secondaria.md` | 178 | 136–140 | 11: Competenze attese al termine della classe terza<br>27: Obiettivi specifici di apprendimento al termine della classe terza |
| `md/2025-bozza/primo-ciclo/geografia/introduzione.md` | 75 | 78–80 |  |
| `md/2025-bozza/primo-ciclo/geografia/primaria.md` | 176 | 80–82 | 11: Competenze attese al termine della classe quinta<br>49: Obiettivi specifici di apprendimento al termine della classe terza<br>101: Obiettivi specifici di apprendimento al termine della classe quinta |
| `md/2025-bozza/primo-ciclo/geografia/secondaria.md` | 212 | 82–86 | 11: Competenze attese al termine della classe terza<br>37: Obiettivi specifici di apprendimento al termine della classe terza |
| `md/2025-bozza/primo-ciclo/inglese/introduzione.md` | 51 | 52–53 |  |
| `md/2025-bozza/primo-ciclo/inglese/primaria.md` | 130 | 53–55 | 11: Competenze attese al termine della classe quinta<br>39: Obiettivi specifici di apprendimento al termine della classe terza<br>79: Obiettivi specifici di apprendimento al termine della classe quinta |
| `md/2025-bozza/primo-ciclo/inglese/secondaria.md` | 212 | 55–59 | 11: Competenze attese al termine della classe terza<br>39: Obiettivi specifici di apprendimento al termine della classe terza |
| `md/2025-bozza/primo-ciclo/italiano/introduzione.md` | 73 | 36–38 |  |
| `md/2025-bozza/primo-ciclo/italiano/primaria.md` | 84 | 38–41 | 11: Competenze attese al termine della classe quinta<br>27: Obiettivi specifici di apprendimento al termine della classe terza<br>51: Obiettivi specifici di apprendimento al termine della classe quinta |
| `md/2025-bozza/primo-ciclo/italiano/secondaria.md` | 178 | 41–47 | 11: Competenze attese al termine della classe terza<br>29: Obiettivi specifici di apprendimento al termine della classe terza |
| `md/2025-bozza/primo-ciclo/latino-lel/secondaria.md` | 183 | 48–51 | 28: Competenze attese al termine della classe terza<br>48: Obiettivi specifici di apprendimento al termine della classe terza |
| `md/2025-bozza/primo-ciclo/matematica/introduzione.md` | 45 | 90–91 |  |
| `md/2025-bozza/primo-ciclo/matematica/primaria.md` | 204 | 91–94 | 11: Competenze attese al termine della classe quinta<br>57: Obiettivi specifici di apprendimento al termine della classe terza<br>113: Obiettivi specifici di apprendimento al termine della classe quinta |
| `md/2025-bozza/primo-ciclo/matematica/secondaria.md` | 408 | 94–100 | 11: Competenze attese al termine della classe terza<br>69: Obiettivi specifici di apprendimento al termine della classe terza |
| `md/2025-bozza/primo-ciclo/musica/introduzione.md` | 45 | 116–117 |  |
| `md/2025-bozza/primo-ciclo/musica/primaria.md` | 112 | 117–118 | 11: Competenze attese al termine della classe quinta<br>47: Obiettivi specifici di apprendimento al termine della classe terza<br>87: Obiettivi specifici di apprendimento al termine della classe quinta |
| `md/2025-bozza/primo-ciclo/musica/secondaria.md` | 108 | 118–121 | 11: Competenze attese al termine della classe terza<br>31: Obiettivi specifici di apprendimento al termine della classe terza |
| `md/2025-bozza/primo-ciclo/scienze/introduzione.md` | 63 | 108–109 |  |
| `md/2025-bozza/primo-ciclo/scienze/primaria.md` | 164 | 109–111 | 11: Competenze attese al termine della classe quinta<br>43: Obiettivi specifici di apprendimento al termine della classe terza<br>101: Obiettivi specifici di apprendimento al termine della classe quinta |
| `md/2025-bozza/primo-ciclo/scienze/secondaria.md` | 276 | 111–115 | 11: Competenze attese al termine della classe terza<br>27: Obiettivi specifici di apprendimento al termine della classe terza |
| `md/2025-bozza/primo-ciclo/seconda-lingua-comunitaria/secondaria.md` | 295 | 60–67 | 70: Competenze attese al termine della classe terza<br>96: Obiettivi specifici di apprendimento al termine della classe terza |
| `md/2025-bozza/primo-ciclo/stem/introduzione.md` | 61 | 87–89 |  |
| `md/2025-bozza/primo-ciclo/storia/introduzione.md` | 67 | 68–71 |  |
| `md/2025-bozza/primo-ciclo/storia/primaria.md` | 180 | 71–73 | 11: Competenze attese al termine della classe quinta<br>25: Obiettivi specifici di apprendimento al termine della classe terza<br>39: Obiettivi specifici di apprendimento al termine della classe quinta |
| `md/2025-bozza/primo-ciclo/storia/secondaria.md` | 284 | 73–77 | 11: Competenze attese al termine della classe terza<br>23: Obiettivi specifici di apprendimento al termine della classe terza |
| `md/2025-bozza/primo-ciclo/strumento-musicale/secondaria.md` | 279 | 122–127 | 48: Competenze attese al termine della classe terza<br>102: Obiettivi specifici di apprendimento al termine della classe terza |
| `md/2025-bozza/primo-ciclo/tecnologia/introduzione.md` | 27 | 101–102 |  |
| `md/2025-bozza/primo-ciclo/tecnologia/primaria.md` | 114 | 102–103 | 11: Competenze attese al termine della classe quinta<br>61: Obiettivi specifici di apprendimento al termine della classe terza |
| `md/2025-bozza/primo-ciclo/tecnologia/secondaria.md` | 292 | 103–107 | 11: Competenze attese al termine della classe terza<br>73: Obiettivi specifici di apprendimento al termine della classe terza |
