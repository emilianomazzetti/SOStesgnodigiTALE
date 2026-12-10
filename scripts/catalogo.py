#!/usr/bin/env python3
"""Crea catalogo.json (indice leggero per home e ricerca) e permette di interrogarlo.
Uso:
  python3 scripts/catalogo.py                 # rigenera catalogo.json
  python3 scripts/catalogo.py --cerca parola  # cerca nel catalogo senza aprirlo tutto"""
import json, sys, pathlib, unicodedata

R = pathlib.Path(__file__).resolve().parent.parent
CAMPI = ["id", "titolo", "descrizione", "ordine", "classi", "disciplina", "argomento", "tipo", "modalita",
         "durata_minuti", "dispositivi", "facilitazioni", "parole_chiave", "stato", "modello", "data"]

def senza_accenti(s):
    return "".join(c for c in unicodedata.normalize("NFD", s) if unicodedata.category(c) != "Mn").lower()

def crea():
    mat = []
    for f in sorted([f for o in ("infanzia", "primaria", "secondaria") for f in (R / "contenuti" / o).rglob("*.json")]):
        m = json.loads(f.read_text(encoding="utf-8"))
        v = {k: m.get(k) for k in CAMPI}
        v["uso"] = sorted({s["uso"] for s in m.get("scenari", [])})
        v["stampabile"] = True
        v["percorso"] = str(f.relative_to(R))
        mat.append(v)
    ordine = {"infanzia": 0, "primaria": 1, "secondaria": 2}
    mat.sort(key=lambda v: (ordine.get(v["ordine"], 9), v["classi"][0], v["disciplina"], v["titolo"]))
    (R / "catalogo.json").write_text(json.dumps({"materiali": mat}, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"catalogo.json: {len(mat)} materiali")

def cerca(q):
    cat = json.loads((R / "catalogo.json").read_text(encoding="utf-8"))
    q = senza_accenti(q)
    for v in cat["materiali"]:
        if q in senza_accenti(json.dumps(v, ensure_ascii=False)):
            print(f"{v['id']}: {v['titolo']} ({v['ordine']} {', '.join(v['classi'])}, {v['tipo']}, {v['stato']})")

if __name__ == "__main__":
    if "--cerca" in sys.argv: cerca(sys.argv[sys.argv.index("--cerca") + 1])
    else: crea()
