# Indice delle Indicazioni Nazionali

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
| `md/2025/infanzia/campo-i-discorsi-e-le-parole.md` | 65 | 31–32 | 25: COMPETENZE ATTESE<br>47: OBIETTIVI SPECIFICI |
| `md/2025/infanzia/campo-il-corpo-e-il-movimento.md` | 51 | 29–30 | 29: COMPETENZE ATTESE<br>41: OBIETTIVI SPECIFICI |
| `md/2025/infanzia/campo-il-se-e-l-altro.md` | 45 | 28–29 | 21: COMPETENZE ATTESE<br>33: OBIETTIVI SPECIFICI |
| `md/2025/infanzia/campo-immagini-suoni-colori.md` | 41 | 30–31 | 21: COMPETENZE ATTESE<br>31: OBIETTIVI SPECIFICI |
| `md/2025/infanzia/campo-la-conoscenza-del-mondo.md` | 53 | 32–34 | 27: COMPETENZE ATTESE<br>39: OBIETTIVI SPECIFICI |
| `md/2025/infanzia/introduzione.md` | 77 | 25–28 |  |
| `md/2025/infanzia/passaggio-alla-primaria.md` | 13 | 34–34 |  |
| `md/2025/premessa-e-curricolo.md` | 505 | 6–24 |  |
| `md/2025/primo-ciclo/arte-e-immagine/introduzione.md` | 31 | 92–94 |  |
| `md/2025/primo-ciclo/arte-e-immagine/primaria.md` | 105 | 94–96 | 9: COMPETENZE ATTESE AL TERMINE DELLA CLASSE QUINTA<br>19: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE<br>55: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE |
| `md/2025/primo-ciclo/arte-e-immagine/secondaria.md` | 53 | 96–97 | 9: COMPETENZE ATTESE AL TERMINE DELLA CLASSE TERZA<br>17: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE |
| `md/2025/primo-ciclo/educazione-motoria-fisica/introduzione.md` | 49 | 98–99 |  |
| `md/2025/primo-ciclo/educazione-motoria-fisica/primaria.md` | 123 | 99–100 | 9: COMPETENZE ATTESE AL TERMINE DELLA CLASSE QUINTA<br>23: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE<br>57: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE |
| `md/2025/primo-ciclo/educazione-motoria-fisica/secondaria.md` | 83 | 100–101 | 9: COMPETENZE ATTESE AL TERMINE DELLA CLASSE TERZA<br>27: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE |
| `md/2025/primo-ciclo/geografia/introduzione.md` | 35 | 60–61 |  |
| `md/2025/primo-ciclo/geografia/primaria.md` | 113 | 61–63 | 9: COMPETENZE ATTESE AL TERMINE DELLA CLASSE QUINTA<br>21: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE<br>67: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE |
| `md/2025/primo-ciclo/geografia/secondaria.md` | 87 | 63–64 | 9: COMPETENZE ATTESE AL TERMINE DELLA CLASSE TERZA<br>15: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE |
| `md/2025/primo-ciclo/inglese/introduzione.md` | 15 | 45–46 |  |
| `md/2025/primo-ciclo/inglese/primaria.md` | 87 | 46–48 | 9: COMPETENZE ATTESE AL TERMINE DELLA CLASSE QUINTA<br>21: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE<br>53: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE |
| `md/2025/primo-ciclo/inglese/secondaria.md` | 67 | 48–49 | 9: COMPETENZE ATTESE AL TERMINE DELLA CLASSE TERZA<br>21: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE |
| `md/2025/primo-ciclo/introduzione.md` | 11 | 35–35 |  |
| `md/2025/primo-ciclo/italiano/introduzione.md` | 23 | 35–36 |  |
| `md/2025/primo-ciclo/italiano/primaria.md` | 107 | 36–39 | 9: COMPETENZE ATTESE AL TERMINE DELLA CLASSE QUINTA<br>27: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE<br>67: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE |
| `md/2025/primo-ciclo/italiano/secondaria.md` | 79 | 39–42 | 9: COMPETENZE ATTESE AL TERMINE DELLA CLASSE TERZA<br>29: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE |
| `md/2025/primo-ciclo/latino-lel/secondaria.md` | 69 | 43–44 | 13: COMPETENZE ATTESE AL TERMINE DELLA CLASSE TERZA<br>33: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE |
| `md/2025/primo-ciclo/matematica/introduzione.md` | 33 | 67–69 |  |
| `md/2025/primo-ciclo/matematica/primaria.md` | 133 | 69–72 | 9: COMPETENZE ATTESE AL TERMINE DELLA CLASSE QUINTA<br>33: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE<br>63: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE |
| `md/2025/primo-ciclo/matematica/secondaria.md` | 109 | 72–74 | 9: COMPETENZE ATTESE AL TERMINE DELLA CLASSE TERZA<br>29: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE |
| `md/2025/primo-ciclo/musica/introduzione.md` | 11 | 85–85 |  |
| `md/2025/primo-ciclo/musica/primaria.md` | 77 | 85–87 | 9: COMPETENZE ATTESE AL TERMINE DELLA CLASSE QUINTA<br>27: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE<br>49: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE |
| `md/2025/primo-ciclo/musica/secondaria.md` | 65 | 87–87 | 9: COMPETENZE ATTESE AL TERMINE DELLA CLASSE TERZA<br>29: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE |
| `md/2025/primo-ciclo/scienze/introduzione.md` | 15 | 74–75 |  |
| `md/2025/primo-ciclo/scienze/primaria.md` | 155 | 75–78 | 9: COMPETENZE ATTESE AL TERMINE DELLA CLASSE QUINTA<br>17: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE<br>61: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE |
| `md/2025/primo-ciclo/scienze/secondaria.md` | 139 | 78–80 | 9: COMPETENZE ATTESE AL TERMINE DELLA CLASSE TERZA<br>17: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE |
| `md/2025/primo-ciclo/seconda-lingua-comunitaria/secondaria.md` | 99 | 50–53 | 21: COMPETENZE ATTESE AL TERMINE DELLA CLASSE TERZA<br>37: OBIETTIVI SPECIFICI DI APPRENDIMENTO |
| `md/2025/primo-ciclo/stem/introduzione.md` | 35 | 65–67 |  |
| `md/2025/primo-ciclo/storia/introduzione.md` | 33 | 54–56 |  |
| `md/2025/primo-ciclo/storia/primaria.md` | 135 | 56–58 | 9: COMPETENZE ATTESE AL TERMINE DELLA CLASSE QUINTA<br>19: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE<br>27: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE |
| `md/2025/primo-ciclo/storia/secondaria.md` | 117 | 58–59 | 9: COMPETENZE ATTESE AL TERMINE DELLA CLASSE TERZA<br>17: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE |
| `md/2025/primo-ciclo/strumento-musicale/secondaria.md` | 145 | 88–91 | 17: COMPETENZE ATTESE AL TERMINE DELLA CLASSE TERZA<br>39: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE |
| `md/2025/primo-ciclo/tecnologia/introduzione.md` | 15 | 80–81 |  |
| `md/2025/primo-ciclo/tecnologia/primaria.md` | 93 | 81–82 | 9: COMPETENZE ATTESE AL TERMINE DELLA CLASSE QUINTA<br>31: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE<br>55: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE |
| `md/2025/primo-ciclo/tecnologia/secondaria.md` | 89 | 82–84 | 9: COMPETENZE ATTESE AL TERMINE DELLA CLASSE TERZA<br>37: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE |
| `md/2012/infanzia/campo-i-discorsi-e-le-parole.md` | 27 | 27–28 | 21: Traguardi per lo sviluppo della competenza |
| `md/2012/infanzia/campo-il-corpo-e-il-movimento.md` | 27 | 25–26 | 19: Traguardi per lo sviluppo della competenza |
| `md/2012/infanzia/campo-il-se-e-l-altro.md` | 35 | 24–25 | 25: Traguardi per lo sviluppo della competenza |
| `md/2012/infanzia/campo-immagini-suoni-colori.md` | 25 | 26–27 | 15: Traguardi per lo sviluppo della competenza |
| `md/2012/infanzia/campo-la-conoscenza-del-mondo.md` | 45 | 28–29 | 33: Traguardi per lo sviluppo della competenza |
| `md/2012/infanzia/introduzione.md` | 75 | 21–24 |  |
| `md/2012/infanzia/passaggio-alla-primaria.md` | 31 | 29–31 |  |
| `md/2012/premessa-e-curricolo.md` | 353 | 3–21 | 301: Traguardi per lo sviluppo delle competenze<br>307: Obiettivi di apprendimento |
| `md/2012/primo-ciclo/arte-e-immagine/introduzione.md` | 23 | 73–74 |  |
| `md/2012/primo-ciclo/arte-e-immagine/primaria.md` | 37 | 74–75 | 7: Traguardi per lo sviluppo delle competenze al termine della <br>13: Obiettivi di apprendimento al termine della classe quinta de |
| `md/2012/primo-ciclo/arte-e-immagine/secondaria.md` | 45 | 75–76 | 7: Traguardi di sviluppo delle competenze al termine della scuo<br>17: Obiettivi di apprendimento al termine della scuola secondari |
| `md/2012/primo-ciclo/educazione-fisica/introduzione.md` | 25 | 76–77 |  |
| `md/2012/primo-ciclo/educazione-fisica/primaria.md` | 49 | 77–78 | 7: Traguardi per lo sviluppo delle competenze al termine della <br>19: Obiettivi di apprendimento al termine della classe quinta de |
| `md/2012/primo-ciclo/educazione-fisica/secondaria.md` | 57 | 78–79 | 7: Traguardi per lo sviluppo delle competenze al termine della <br>17: Obiettivi di apprendimento al termine della classe terza del |
| `md/2012/primo-ciclo/geografia/introduzione.md` | 21 | 56–57 |  |
| `md/2012/primo-ciclo/geografia/primaria.md` | 65 | 57–58 | 7: Traguardi per lo sviluppo delle competenze al termine della <br>17: Obiettivi di apprendimento al termine della classe terza del<br>41: Obiettivi di apprendimento al termine della classe quinta de |
| `md/2012/primo-ciclo/geografia/secondaria.md` | 45 | 58–60 | 7: Traguardi per lo sviluppo delle competenze al termine della <br>17: Obiettivi di apprendimento al termine della classe terza del |
| `md/2012/primo-ciclo/inglese-e-seconda-lingua/introduzione.md` | 25 | 46–47 |  |
| `md/2012/primo-ciclo/inglese-e-seconda-lingua/primaria.md` | 63 | 47–48 | 7: Traguardi per lo sviluppo delle competenze al termine della <br>15: Obiettivi di apprendimento al termine della classe terza del<br>33: Obiettivi di apprendimento al termine della classe quinta de |
| `md/2012/primo-ciclo/inglese-e-seconda-lingua/secondaria.md` | 113 | 48–51 | 7: Traguardi per lo sviluppo delle competenze al termine della <br>21: Obiettivi di apprendimento al termine della classe terza del<br>67: Traguardi per lo sviluppo delle competenze al termine della <br>85: Obiettivi di apprendimento al termine della classe terza del |
| `md/2012/primo-ciclo/introduzione.md` | 77 | 31–36 |  |
| `md/2012/primo-ciclo/italiano/introduzione.md` | 69 | 36–40 |  |
| `md/2012/primo-ciclo/italiano/primaria.md` | 169 | 40–43 | 7: Traguardi per lo sviluppo delle competenze al termine della <br>23: Obiettivi di apprendimento al termine della classe terza del<br>81: Obiettivi di apprendimento al termine della classe quinta de |
| `md/2012/primo-ciclo/italiano/secondaria.md` | 127 | 43–46 | 7: Traguardi per lo sviluppo delle competenze al termine della <br>31: Obiettivi di apprendimento al termine della classe terza del |
| `md/2012/primo-ciclo/matematica/introduzione.md` | 21 | 60–61 |  |
| `md/2012/primo-ciclo/matematica/primaria.md` | 125 | 61–63 | 7: Traguardi per lo sviluppo delle competenze al termine della <br>25: Obiettivi di apprendimento al termine della classe terza del<br>63: Obiettivi di apprendimento al termine della classe quinta de |
| `md/2012/primo-ciclo/matematica/secondaria.md` | 121 | 63–66 | 7: Traguardi per lo sviluppo delle competenze al termine della <br>23: Obiettivi di apprendimento al termine della classe terza del |
| `md/2012/primo-ciclo/musica/introduzione.md` | 13 | 71–71 |  |
| `md/2012/primo-ciclo/musica/primaria.md` | 29 | 71–72 | 7: Traguardi per lo sviluppo delle competenze al termine della <br>17: Obiettivi di apprendimento al termine della classe quinta de |
| `md/2012/primo-ciclo/musica/secondaria.md` | 27 | 72–73 | 7: Traguardi per lo sviluppo delle competenze al termine della <br>11: Obiettivi di apprendimento al termine della classe terza del |
| `md/2012/primo-ciclo/scienze/introduzione.md` | 23 | 66–67 |  |
| `md/2012/primo-ciclo/scienze/primaria.md` | 89 | 67–69 | 7: Traguardi per lo sviluppo delle competenze al termine della <br>23: Obiettivi di apprendimento al termine della classe terza del<br>55: Obiettivi di apprendimento al termine della classe quinta de |
| `md/2012/primo-ciclo/scienze/secondaria.md` | 53 | 69–71 | 7: Traguardi per lo sviluppo delle competenze al termine della <br>19: Obiettivi di apprendimento al termine della classe terza del |
| `md/2012/primo-ciclo/storia/introduzione.md` | 65 | 51–53 |  |
| `md/2012/primo-ciclo/storia/primaria.md` | 85 | 53–55 | 7: Traguardi per lo sviluppo delle competenze al termine della <br>27: Obiettivi di apprendimento al termine della classe terza del<br>55: Obiettivi di apprendimento al termine della classe quinta de |
| `md/2012/primo-ciclo/storia/secondaria.md` | 55 | 55–56 | 7: Traguardi per lo sviluppo delle competenze al termine della <br>25: Obiettivi di apprendimento al termine della classe terza del |
| `md/2012/primo-ciclo/tecnologia/introduzione.md` | 17 | 79–80 |  |
| `md/2012/primo-ciclo/tecnologia/primaria.md` | 59 | 80–81 | 7: Traguardi per lo sviluppo delle competenze al termine della <br>21: Obiettivi di apprendimento al termine della classe quinta de |
| `md/2012/primo-ciclo/tecnologia/secondaria.md` | 57 | 81–83 | 7: Traguardi per lo sviluppo delle competenze al termine della <br>17: Obiettivi di apprendimento al termine della classe terza del |
| `md/2025-bozza/infanzia/campo-i-discorsi-e-le-parole.md` | 81 | 30–31 | 17: COMPETENZE ATTESE<br>49: OBIETTIVI SPECIFICI |
| `md/2025-bozza/infanzia/campo-il-corpo-e-il-movimento.md` | 61 | 26–28 | 23: COMPETENZE ATTESE<br>37: OBIETTIVI SPECIFICI |
| `md/2025-bozza/infanzia/campo-il-se-e-l-altro.md` | 51 | 25–26 | 21: COMPETENZE ATTESE<br>35: OBIETTIVI SPECIFICI |
| `md/2025-bozza/infanzia/campo-immagini-suoni-colori.md` | 57 | 28–29 | 19: COMPETENZE ATTESE<br>35: OBIETTIVI SPECIFICI |
| `md/2025-bozza/infanzia/campo-la-conoscenza-del-mondo.md` | 67 | 31–33 | 23: COMPETENZE ATTESE<br>41: OBIETTIVI SPECIFICI |
| `md/2025-bozza/infanzia/introduzione.md` | 79 | 22–25 |  |
| `md/2025-bozza/infanzia/passaggio-alla-primaria.md` | 47 | 34–34 |  |
| `md/2025-bozza/premessa-e-curricolo.md` | 605 | 2–21 |  |
| `md/2025-bozza/primo-ciclo/arte-e-immagine/introduzione.md` | 49 | 128–129 |  |
| `md/2025-bozza/primo-ciclo/arte-e-immagine/primaria.md` | 49 | 129–130 | 9: COMPETENZE ATTESE AL TERMINE DELLA CLASSE QUINTA<br>19: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE<br>31: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE |
| `md/2025-bozza/primo-ciclo/arte-e-immagine/secondaria.md` | 123 | 130–132 | 9: COMPETENZE ATTESE AL TERMINE DELLA CLASSE TERZA<br>19: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE |
| `md/2025-bozza/primo-ciclo/educazione-motoria-fisica/introduzione.md` | 59 | 133–135 |  |
| `md/2025-bozza/primo-ciclo/educazione-motoria-fisica/primaria.md` | 135 | 135–136 | 9: COMPETENZE ATTESE AL TERMINE DELLA CLASSE QUINTA<br>25: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE<br>63: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE |
| `md/2025-bozza/primo-ciclo/educazione-motoria-fisica/secondaria.md` | 161 | 136–140 | 9: COMPETENZE ATTESE AL TERMINE DELLA CLASSE TERZA<br>23: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE |
| `md/2025-bozza/primo-ciclo/geografia/introduzione.md` | 61 | 78–80 |  |
| `md/2025-bozza/primo-ciclo/geografia/primaria.md` | 161 | 80–82 | 9: COMPETENZE ATTESE AL TERMINE DELLA CLASSE QUINTA<br>41: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE<br>91: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE |
| `md/2025-bozza/primo-ciclo/geografia/secondaria.md` | 193 | 82–86 | 9: COMPETENZE ATTESE AL TERMINE DELLA CLASSE TERZA<br>31: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE |
| `md/2025-bozza/primo-ciclo/inglese/introduzione.md` | 43 | 52–53 |  |
| `md/2025-bozza/primo-ciclo/inglese/primaria.md` | 117 | 53–55 | 9: COMPETENZE ATTESE AL TERMINE DELLA CLASSE QUINTA<br>35: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE<br>73: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE |
| `md/2025-bozza/primo-ciclo/inglese/secondaria.md` | 195 | 55–59 | 9: COMPETENZE ATTESE AL TERMINE DELLA CLASSE TERZA<br>33: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE |
| `md/2025-bozza/primo-ciclo/introduzione.md` | 7 | 35–35 |  |
| `md/2025-bozza/primo-ciclo/italiano/introduzione.md` | 65 | 36–38 |  |
| `md/2025-bozza/primo-ciclo/italiano/primaria.md` | 75 | 38–41 | 9: COMPETENZE ATTESE AL TERMINE DELLA CLASSE QUINTA<br>23: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE<br>45: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE |
| `md/2025-bozza/primo-ciclo/italiano/secondaria.md` | 157 | 41–47 | 9: COMPETENZE ATTESE AL TERMINE DELLA CLASSE TERZA<br>25: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE |
| `md/2025-bozza/primo-ciclo/latino-lel/secondaria.md` | 153 | 48–51 | 21: COMPETENZE ATTESE AL TERMINE DELLA CLASSE TERZA<br>39: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE |
| `md/2025-bozza/primo-ciclo/matematica/introduzione.md` | 37 | 90–91 |  |
| `md/2025-bozza/primo-ciclo/matematica/primaria.md` | 193 | 91–94 | 9: COMPETENZE ATTESE AL TERMINE DELLA CLASSE QUINTA<br>53: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE<br>105: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE |
| `md/2025-bozza/primo-ciclo/matematica/secondaria.md` | 385 | 94–100 | 9: COMPETENZE ATTESE AL TERMINE DELLA CLASSE TERZA<br>65: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE |
| `md/2025-bozza/primo-ciclo/musica/introduzione.md` | 39 | 116–117 |  |
| `md/2025-bozza/primo-ciclo/musica/primaria.md` | 95 | 117–118 | 9: COMPETENZE ATTESE AL TERMINE DELLA CLASSE QUINTA<br>39: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE<br>73: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE |
| `md/2025-bozza/primo-ciclo/musica/secondaria.md` | 93 | 118–121 | 9: COMPETENZE ATTESE AL TERMINE DELLA CLASSE TERZA<br>27: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE |
| `md/2025-bozza/primo-ciclo/scienze/introduzione.md` | 55 | 108–109 |  |
| `md/2025-bozza/primo-ciclo/scienze/primaria.md` | 147 | 109–111 | 9: COMPETENZE ATTESE AL TERMINE DELLA CLASSE QUINTA<br>33: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE<br>87: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE |
| `md/2025-bozza/primo-ciclo/scienze/secondaria.md` | 251 | 111–115 | 9: COMPETENZE ATTESE AL TERMINE DELLA CLASSE TERZA<br>23: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE |
| `md/2025-bozza/primo-ciclo/seconda-lingua-comunitaria/secondaria.md` | 261 | 60–67 | 63: COMPETENZE ATTESE AL TERMINE DELLA CLASSE TERZA<br>87: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE |
| `md/2025-bozza/primo-ciclo/stem/introduzione.md` | 57 | 87–89 |  |
| `md/2025-bozza/primo-ciclo/storia/introduzione.md` | 57 | 68–71 |  |
| `md/2025-bozza/primo-ciclo/storia/primaria.md` | 165 | 71–73 | 9: COMPETENZE ATTESE AL TERMINE DELLA CLASSE QUINTA<br>21: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE<br>33: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE |
| `md/2025-bozza/primo-ciclo/storia/secondaria.md` | 267 | 73–77 | 9: COMPETENZE ATTESE AL TERMINE DELLA CLASSE TERZA<br>19: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE |
| `md/2025-bozza/primo-ciclo/strumento-musicale/secondaria.md` | 243 | 122–127 | 41: COMPETENZE ATTESE AL TERMINE DELLA CLASSE TERZA<br>85: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE |
| `md/2025-bozza/primo-ciclo/tecnologia/introduzione.md` | 19 | 101–102 |  |
| `md/2025-bozza/primo-ciclo/tecnologia/primaria.md` | 107 | 102–103 | 9: COMPETENZE ATTESE AL TERMINE DELLA CLASSE QUINTA<br>57: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE |
| `md/2025-bozza/primo-ciclo/tecnologia/secondaria.md` | 267 | 103–107 | 9: COMPETENZE ATTESE AL TERMINE DELLA CLASSE TERZA<br>65: OBIETTIVI SPECIFICI DI APPRENDIMENTO AL TERMINE DELLA CLASSE |
