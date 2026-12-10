#!/usr/bin/env python3
"""Calcola il rapporto di contrasto WCAG tra le coppie di colori dei temi in assets/css/base.css.
Uso: python3 scripts/contrasto.py   (esce con 1 se una coppia non rispetta la soglia)"""
import re, sys, pathlib

CSS = pathlib.Path(__file__).resolve().parent.parent / "assets/css/base.css"
# (testo, sfondo, soglia minima): 7 per testo normale, 3 per bordi e controlli
COPPIE = [("text","bg",7),("text","surface",7),("text-soft","bg",7),("accent","bg",4.5),
          ("accent-text","accent",4.5),("text","accent-soft",7),("warn-text","warn-bg",7),
          ("border","bg",3),("border","surface",3),("focus","bg",3),("ok","bg",4.5)]

def lum(h):
    h = h.lstrip('#'); r, g, b = (int(h[i:i+2], 16)/255 for i in (0, 2, 4))
    f = lambda c: c/12.92 if c <= 0.03928 else ((c+0.055)/1.055)**2.4
    return 0.2126*f(r) + 0.7152*f(g) + 0.0722*f(b)

def rapp(a, b):
    la, lb = sorted((lum(a), lum(b)), reverse=True)
    return (la+0.05)/(lb+0.05)

def temi(css):
    out = {}
    for sel, body in re.findall(r'((?::root[^{]*))\{([^}]*)\}', css):
        v = dict(re.findall(r'--([\w-]+)\s*:\s*(#[0-9A-Fa-f]{6})', body))
        if 'bg' not in v: continue
        nome = 'scuro' if 'scuro' in sel or 'not([data-theme])' in sel else 'contrasto' if 'contrasto' in sel else 'chiaro'
        out.setdefault(nome, {}).update(v)
    return out

errori = 0
for nome, v in temi(CSS.read_text()).items():
    for t, s, soglia in COPPIE:
        if t in v and s in v:
            r = rapp(v[t], v[s]); ok = r >= soglia
            errori += not ok
            print(f"{'OK ' if ok else 'ERR'} {nome:10} {t:12} su {s:12} {r:5.2f} (min {soglia})")
sys.exit(1 if errori else 0)
