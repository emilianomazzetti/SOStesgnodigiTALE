// Piccoli aiuti per costruire il DOM senza librerie.

/** el("button", {class:"x", onclick: fn}, "testo", figlio) */
export function el(tag, attrs = {}, ...figli) {
  const ns = ["svg", "circle", "rect", "path", "line", "g", "ellipse", "polygon", "text", "pattern", "defs"].includes(tag)
    ? "http://www.w3.org/2000/svg" : null;
  const n = ns ? document.createElementNS(ns, tag) : document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === null || v === undefined || v === false) continue;
    if (k.startsWith("on") && typeof v === "function") n.addEventListener(k.slice(2), v);
    else if (k === "testo") n.textContent = v;
    else n.setAttribute(k, v === true ? "" : String(v));
  }
  for (const f of figli.flat(Infinity)) if (f !== null && f !== undefined && f !== false) n.append(f);
  return n;
}

/** Mescola una copia dell'array (Fisher-Yates). */
export function mescola(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/** Testo senza accenti e in minuscolo, per confronti e ricerca. */
export function normalizza(s) {
  return String(s ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/\s+/g, " ").trim();
}
