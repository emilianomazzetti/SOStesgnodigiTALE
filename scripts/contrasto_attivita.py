#!/usr/bin/env python3
"""Verifica il contrasto WCAG delle coppie di colori in assets/css/attivita.css, per ogni tema.
Soglie (CLAUDE.md §7): testo/sfondo 7:1 nelle attività (mai sotto 4,5:1); bordi, icone e controlli 3:1.
Uso: python3 scripts/contrasto_attivita.py   (esce con codice 1 se una coppia non passa)"""
import re, sys, pathlib

R = pathlib.Path(__file__).resolve().parent.parent
CSS = (R / "assets/css/attivita.css").read_text(encoding="utf-8")

# (primo piano, sfondo, soglia, descrizione)
COPPIE = [
    ("--testo", "--sfondo", 7, "testo su sfondo"),
    ("--testo", "--superficie", 7, "testo su riquadri"),
    ("--testo", "--superficie-2", 7, "testo su barra e mazzo"),
    ("--testo", "--evidenza", 7, "testo su parola evidenziata"),
    ("--testo", "--sfondo-successo", 7, "testo su posto completato"),
    ("--primario", "--sfondo", 7, "link e pulsanti secondari su sfondo"),
    ("--primario", "--superficie", 7, "pulsanti secondari su riquadri"),
    ("--primario", "--superficie-2", 4.5, "pulsanti nella barra"),
    ("--testo-su-primario", "--primario", 7, "pulsanti principali"),
    ("--successo", "--sfondo-successo", 7, "messaggio giusto"),
    ("--successo", "--superficie", 4.5, "esito giusto nella scheda"),
    ("--riprova", "--sfondo-riprova", 7, "messaggio riprova"),
    ("--riprova", "--superficie", 4.5, "esito riprova nella scheda"),
    ("--bordo", "--sfondo", 3, "bordi su sfondo"),
    ("--bordo", "--superficie", 3, "bordi su riquadri"),
    ("--bordo", "--superficie-2", 3, "bordi su barra"),
    ("--focus", "--sfondo", 3, "contorno del focus"),
    ("--focus", "--superficie", 3, "contorno del focus su riquadri"),
    ("--figura-tratto", "--figura-vuoto", 3, "tratto delle figure"),
    ("--figura-pieno", "--figura-vuoto", 3, "parti colorate delle frazioni"),
]

def blocchi():
    temi = {}
    for sel, corpo in re.findall(r"([^{}]+)\{([^{}]*)\}", CSS):
        sel = sel.strip().split("\n")[-1].strip()
        nome = {":root": "chiaro", '[data-tema="alto-contrasto"]': "alto-contrasto", '[data-tema="scuro"]': "scuro"}.get(sel)
        if nome:
            temi[nome] = dict(re.findall(r"(--[\w-]+)\s*:\s*(#[0-9A-Fa-f]{6})", corpo))
    for n in ("alto-contrasto", "scuro"):
        temi[n] = {**temi["chiaro"], **temi[n]}
    return temi

def lum(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    c = [x / 12.92 if x <= 0.03928 else ((x + 0.055) / 1.055) ** 2.4 for x in c]
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]

def rapporto(a, b):
    la, lb = sorted([lum(a), lum(b)], reverse=True)
    return (la + 0.05) / (lb + 0.05)

errori = 0
for tema, v in blocchi().items():
    print(f"Tema {tema}")
    for fg, bg, soglia, descr in COPPIE:
        r = rapporto(v[fg], v[bg])
        ok = r >= soglia
        errori += not ok
        print(f"  {'OK ' if ok else 'NO '} {r:5.2f}:1 (min {soglia}) {descr}: {fg} {v[fg]} su {bg} {v[bg]}")
print(f"\n{errori} coppie sotto soglia.")
sys.exit(1 if errori else 0)
