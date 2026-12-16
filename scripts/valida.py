#!/usr/bin/env python3
"""Valida i materiali in contenuti/**.json.
Controlla: metadati obbligatori, valori ammessi, percorso del file, modello esistente,
obiettivo presente ALLA LETTERA nel file delle Indicazioni citato, documento giusto
secondo la tabella delle classi (CLAUDE.md §5).
Uso: python3 scripts/valida.py [--anno 2026/27]   (esce con codice 1 se ci sono errori)"""
import json, re, sys, pathlib, unicodedata

R = pathlib.Path(__file__).resolve().parent.parent
OBBLIGATORI = ["id", "titolo", "descrizione", "ordine", "classi", "disciplina", "argomento", "tipo", "modalita",
               "durata_minuti", "dispositivi", "obiettivo", "indicazioni_ref", "facilitazioni", "parole_chiave",
               "data", "stato"]
ORDINI = {"infanzia": ["3 anni", "4 anni", "5 anni"], "primaria": ["1ª", "2ª", "3ª", "4ª", "5ª"], "secondaria": ["1ª", "2ª", "3ª"]}
TIPI = {"stampa", "interattivo", "classe"}
MODALITA = {"individuale", "coppia", "gruppo", "classe"}
USO = {"A", "B", "C", "D"}
STATI = {"bozza", "approvato"}
MODELLI = {"abbinamento", "classe-turni", "scheda", "risposta-a-voce"}

# Tabella CLAUDE.md §5: quale documento usare. Chiave: (ordine, classe) -> {anno scolastico: documento}
def documento_atteso(ordine, classe, anno, disciplina):
    if ordine == "infanzia":
        return "2025"
    n = int(classe[0])
    if ordine == "primaria":
        if n == 1: return "2025"
        if n == 2: return "2025" if anno == "2027/28" else "2012"
        if n == 3: return "2025" if (anno == "2027/28" and disciplina.lower() == "storia") else "2012"
        return "2012"
    if n == 1: return "2025"
    if n == 2: return "2025" if anno == "2027/28" else "2012"
    return "2012"

def norm(s, togli_trattini):
    s = s.replace("\u2019", "'").replace("\u2018", "'").replace("\u00ad", "")
    s = re.sub(r"<!-- pagina \d+ \(pdf \d+\) -->", " ", s)
    s = re.sub(r"(?m)^#+\s*", "", s)
    s = re.sub(r"(?m)^>.*$", " ", s)
    s = re.sub(r"\d\d/\d\d/\d\d \d\d:\d\d", " ", s)
    if togli_trattini:
        s = re.sub(r"(\w)-\s*\n\s*(\w)", r"\1\2", s)
    s = re.sub(r"[•–]\s*", " ", s)
    s = unicodedata.normalize("NFC", s)
    return re.sub(r"\s+", " ", s).strip()

def pagina_di(testo_md, obiettivo):
    """Restituisce la pagina (<!-- pagina N (pdf M) -->) in cui inizia l'obiettivo, o None."""
    for togli in (False, True):
        pezzi = re.split(r"(<!-- pagina \d+ \(pdf \d+\) -->)", testo_md)
        cumul, pagine = "", []
        pag = None
        for p in pezzi:
            m = re.match(r"<!-- pagina (\d+) \(pdf \d+\) -->", p)
            if m: pag = int(m.group(1)); continue
            pagine.append((pag, p))
        tutto = norm(testo_md, togli)
        o = norm(obiettivo, togli)
        i = tutto.find(o)
        if i < 0: continue
        # trova la pagina accumulando i testi normalizzati
        pos = 0
        for pg, p in pagine:
            pos += len(norm(p, togli)) + 1
            if pos > i: return pg
        return pagine[-1][0]
    return None

def valida(f, anno, ids):
    err = []
    try:
        m = json.loads(f.read_text(encoding="utf-8"))
    except Exception as e:
        return [f"JSON non valido: {e}"]
    for k in OBBLIGATORI:
        if k not in m or m[k] in ("", None, []): err.append(f"manca il campo '{k}'")
    if err: return err
    if m["id"] in ids: err.append(f"id duplicato: {m['id']}")
    ids.add(m["id"])
    if f.stem != m["id"]: err.append(f"il nome del file deve essere {m['id']}.json")
    if m["ordine"] not in ORDINI: err.append(f"ordine non valido: {m['ordine']}")
    else:
        for c in m["classi"]:
            if c not in ORDINI[m["ordine"]]: err.append(f"classe non valida: {c}")
    if m["tipo"] not in TIPI: err.append(f"tipo non valido: {m['tipo']}")
    for x in m["modalita"]:
        if x not in MODALITA: err.append(f"modalità non valida: {x}")
    for s in m.get("scenari", []):
        if s.get("uso") not in USO: err.append(f"scenario con uso non valido: {s.get('uso')}")
    if m["stato"] not in STATI: err.append(f"stato non valido: {m['stato']}")
    if m.get("modello") not in MODELLI: err.append(f"modello mancante o inesistente: {m.get('modello')}")
    elif not (R / "templates" / f"{m['modello']}.html").exists(): err.append("file del modello assente")
    if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", str(m["data"])): err.append("data non in formato AAAA-MM-GG")
    if not isinstance(m["durata_minuti"], int) or m["durata_minuti"] <= 0: err.append("durata_minuti deve essere un intero positivo")
    rel = f.relative_to(R / "contenuti").parts
    if rel[0] != m["ordine"]: err.append(f"cartella d'ordine sbagliata: {rel[0]}")
    ref = m["indicazioni_ref"]
    for k in ["documento", "file", "pagina", "campo_o_disciplina", "sezione"]:
        if k not in ref: err.append(f"indicazioni_ref: manca '{k}'")
    if err: return err
    if ref["documento"] not in ("2012", "2025"): err.append("indicazioni_ref.documento deve essere 2012 o 2025")
    if f"indicazioni/md/{ref['documento']}/" not in ref["file"]: err.append("il file citato non appartiene al documento indicato")
    for c in m["classi"]:
        atteso = documento_atteso(m["ordine"], c, anno, m["disciplina"])
        if ref["documento"] != atteso:
            err.append(f"per {m['ordine']} {c} nell'a.s. {anno} va usato il documento {atteso}, non {ref['documento']}")
    src = R / ref["file"]
    if not src.exists():
        err.append(f"file delle Indicazioni inesistente: {ref['file']}")
    else:
        pg = pagina_di(src.read_text(encoding="utf-8"), m["obiettivo"])
        if pg is None: err.append("OBIETTIVO NON TROVATO alla lettera nel file citato: non pubblicare")
        elif pg != ref["pagina"] and pg + 1 != ref["pagina"]:
            err.append(f"pagina citata {ref['pagina']}, ma l'obiettivo inizia a pag. {pg}")
    c = m.get("contenuto", {})
    if m["modello"] == "abbinamento" and not c.get("schermate"): err.append("contenuto.schermate mancante")
    if m["modello"] == "classe-turni" and not c.get("carte"): err.append("contenuto.carte mancante")
    if m["modello"] == "scheda" and not c.get("livelli"): err.append("contenuto.livelli mancante")
    nomi_disegni = set(re.findall(r'^  "?([a-z-]+)"?: \(', (R / "assets/js/disegni.js").read_text(encoding="utf-8"), re.M))
    for l in c.get("livelli", []):
        for e in l.get("esercizi", []):
            for it in e.get("items", []):
                f = it.get("figura")
                if f and f.get("disegno") not in nomi_disegni: err.append(f"disegno inesistente: {f.get('disegno')}")
                if f and not f.get("alt"): err.append("figura senza testo alternativo (alt)")
    if m["modello"] == "risposta-a-voce":
        if not c.get("livelli"): err.append("contenuto.livelli mancante")
        for l in c.get("livelli", []):
            for d in l.get("domande", []):
                if not d.get("stimoli") or not isinstance(d.get("risposta"), int) or not 0 <= d["risposta"] <= 10:
                    err.append(f"domanda non valida in «{l.get('nome')}»: servono stimoli e una risposta intera da 0 a 10")
    return err

def main():
    anno = "2026/27"
    if "--anno" in sys.argv: anno = sys.argv[sys.argv.index("--anno") + 1]
    ids, totale_err = set(), 0
    files = sorted([f for o in ("infanzia", "primaria", "secondaria") for f in (R / "contenuti" / o).rglob("*.json")])
    for f in files:
        e = valida(f, anno, ids)
        stato = "OK " if not e else "ERR"
        print(f"{stato} {f.relative_to(R)}")
        for x in e: print(f"    - {x}")
        totale_err += len(e)
    print(f"\n{len(files)} materiali, {totale_err} errori (anno scolastico {anno}).")
    sys.exit(1 if totale_err else 0)

if __name__ == "__main__":
    main()
