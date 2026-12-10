# Come si aggiunge un materiale

1. Trova l'obiettivo in `indicazioni/` (parti da `indicazioni/INDICE.md`) e copialo **alla lettera**.
2. Crea `contenuti/<ordine>/<anno>/<disciplina>/<id>.json` partendo da un materiale esistente con lo stesso modello.
3. `python3 scripts/valida.py` → deve dire 0 errori (controlla anche che l'obiettivo esista davvero nel file citato).
4. `python3 scripts/catalogo.py` → aggiorna `catalogo.json`.
5. Apri `templates/<modello>.html?id=<id>` con un server locale (`python3 -m http.server`) e prova tocco, tastiera, stampa.

## Metadati
Obbligatori (CLAUDE.md §6): `id, titolo, descrizione, ordine, classi, disciplina, argomento, tipo, modalita, durata_minuti, dispositivi, obiettivo, indicazioni_ref, facilitazioni, parole_chiave, data, stato`.
In più: `modello` (`abbinamento` | `classe-turni` | `scheda`), `scenari` (vedi sotto), `fonte_idea`, `contenuto`.

- `ordine`: `infanzia` | `primaria` | `secondaria`. `classi`: `"4 anni"`, `"5 anni"`, `"1ª"`…
- `indicazioni_ref`: `{documento: "2012"|"2025", file, pagina, campo_o_disciplina, sezione}`.
- `scenari[]`: `{uso, dispositivi, svolgimento}` con `uso` = **A** docente e alunno · **B** classe intera · **C** piccolo gruppo · **D** alunno in autonomia. La ricerca filtra la «Modalità» su questi codici.

## Contenuto per modello
- **abbinamento**: `consegna, consegna_stampa, pittogramma, leggi_al_tocco, lingua_voce, schermate[].coppie[] = {a, b, voce}`.
- **classe-turni**: `consegna, consegna_posto, gruppi_predefiniti, risposta_scritta, etichetta_risposta, spazio_disegno, carte[] = {domanda, voce, risposta, risposta_voce, accetta[]}, carte_risposta[]`. Nel testo, `[[parola]]` mette la parola in un riquadro.
- **scheda**: `consegna, livelli[] = {nome, esercizi[] = {consegna, tipo: risposta|scelta, items[] = {testo, soluzione, opzioni, accetta}}}`.

Uno *stimolo* (`a`, `b`, `domanda`, `risposta`) può avere: `testo`, `emoji` (+`ripeti`), `punti` (1–6), `faccia` (felice, triste, arrabbiato, spaventato), `frazione` [n, d] (+`forma`: cerchio | barra), `alt` (testo alternativo, obbligatorio per le immagini), `lingua`.

## Area IDEE
Contenuto cifrato in `site/idee.dati.json`. Per modificarlo:
`IDEE_PASSWORD='…' node scripts/idee-cifra.mjs --decifra > /percorso/fuori/dal/repo/idee.html`, modifica, poi
`IDEE_PASSWORD='…' node scripts/idee-cifra.mjs /percorso/fuori/dal/repo/idee.html`. Mai salvare la password o il file in chiaro nel repository.
