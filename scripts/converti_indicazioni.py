#!/usr/bin/env python3
"""Converte i PDF delle Indicazioni in Markdown, un file per sezione.
Richiede pdftotext (poppler-utils). Uso: python3 scripts/converti_indicazioni.py
Ogni pagina è marcata con <!-- pag. N --> (numero stampato sul documento)."""
import subprocess, re, pathlib
R = pathlib.Path(__file__).resolve().parent.parent
O = R / "indicazioni" / "originali"
MD = R / "indicazioni" / "md"

DOCS = {
  "2025": {"pdf": "indicazioni-nazionali-2025.pdf", "offset": 1,
    "titolo": "Indicazioni Nazionali per il curricolo 2025 (D.M. 9 dicembre 2025 n. 221)",
    "sezioni": [  # intervalli con 1 pagina di sovrapposizione: l'indice del PDF è sfasato
      ("generale/premessa-finalita-profilo-curricolo", "Premessa, finalità, profilo, organizzazione del curricolo", 6, 24),
      ("infanzia/campi-di-esperienza", "Scuola dell'infanzia e campi di esperienza", 24, 34),
      ("primo-ciclo/italiano", "Italiano", 34, 42),
      ("primo-ciclo/latino-lel", "Latino per l'educazione linguistica (LEL)", 42, 44),
      ("primo-ciclo/lingua-inglese", "Lingua inglese", 44, 49),
      ("primo-ciclo/seconda-lingua-comunitaria", "Seconda lingua comunitaria", 49, 53),
      ("primo-ciclo/storia", "Storia", 53, 59),
      ("primo-ciclo/geografia", "Geografia", 59, 64),
      ("primo-ciclo/stem-introduzione", "Educazione integrata matematico-scientifico-tecnologica (STEM)", 64, 66),
      ("primo-ciclo/matematica", "Matematica", 66, 74),
      ("primo-ciclo/scienze", "Scienze", 74, 80),
      ("primo-ciclo/tecnologia", "Tecnologia", 80, 85),
      ("primo-ciclo/musica", "Musica", 85, 88),
      ("primo-ciclo/strumento-musicale", "Strumento musicale", 88, 92),
      ("primo-ciclo/arte-e-immagine", "Arte e immagine", 92, 97),
      ("primo-ciclo/educazione-motoria-fisica", "Educazione motoria – educazione fisica", 97, 101),
    ]},
  "2012": {"pdf": "indicazioni-nazionali-2012.pdf", "offset": 7,
    "titolo": "Indicazioni nazionali per il curricolo 2012 (D.M. 254/2012)",
    "sezioni": [
      ("generale/cultura-finalita-curricolo", "Cultura, scuola, persona; finalità; organizzazione del curricolo", 1, 20),
      ("infanzia/campi-di-esperienza", "La scuola dell'infanzia e i campi di esperienza", 21, 30),
      ("primo-ciclo/introduzione", "La scuola del primo ciclo", 31, 35),
      ("primo-ciclo/italiano", "Italiano", 36, 45),
      ("primo-ciclo/lingua-inglese-seconda-lingua", "Lingua inglese e seconda lingua comunitaria", 46, 50),
      ("primo-ciclo/storia", "Storia", 51, 55),
      ("primo-ciclo/geografia", "Geografia", 56, 59),
      ("primo-ciclo/matematica", "Matematica", 60, 65),
      ("primo-ciclo/scienze", "Scienze", 66, 70),
      ("primo-ciclo/musica", "Musica", 71, 72),
      ("primo-ciclo/arte-e-immagine", "Arte e immagine", 73, 75),
      ("primo-ciclo/educazione-fisica", "Educazione fisica", 76, 78),
      ("primo-ciclo/tecnologia", "Tecnologia", 79, 82),
      ("religione-cattolica", "Appendice: insegnamento della religione cattolica", 83, 90),
    ]},
}

def pulisci(p):
    righe = []
    for l in p.split("\n"):
        s = l.strip()
        if re.fullmatch(r"\d{1,3}", s) or re.search(r"\.indd\s", s) or re.fullmatch(r"\d{1,3} • indicazioni nazionali.*|.* • \d{1,3}", s):
            continue
        righe.append(s)
    return re.sub(r"\n{3,}", "\n\n", "\n".join(righe)).strip()

for anno, d in DOCS.items():
    txt = subprocess.run(["pdftotext", str(O / d["pdf"]), "-"], capture_output=True, text=True, check=True).stdout
    pagine = txt.split("\f")
    for nome, titolo, da, a in d["sezioni"]:
        corpo = []
        for n in range(da, a + 1):
            i = n + d["offset"] - 1
            if i < len(pagine):
                corpo.append(f"<!-- pag. {n} -->\n\n" + pulisci(pagine[i]))
        f = MD / anno / (nome + ".md")
        f.parent.mkdir(parents=True, exist_ok=True)
        f.write_text(f"# {titolo}\n\nFonte: {d['titolo']}, file `indicazioni/originali/{d['pdf']}`, pagine {da}–{a}.\nTesto estratto automaticamente: in caso di dubbio fa fede il PDF.\n\n" + "\n\n".join(corpo) + "\n", encoding="utf-8")
        print(f.relative_to(R))
