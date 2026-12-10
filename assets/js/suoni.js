// Suoni brevi e morbidi con Web Audio API (nessun file esterno).
// Ogni suono ha anche un segnale visivo (messaggio scritto con icona).
import { el } from "./dom.js";
import { leggi } from "./preferenze-attivita.js";

let ctx = null;
function contesto() {
  if (!ctx) {
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return null;
    ctx = new C();
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

function nota(c, frequenza, inizio, durata, volume = 0.12) {
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = "sine";
  o.frequency.value = frequenza;
  const t = c.currentTime + inizio;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(volume, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + durata);
  o.connect(g).connect(c.destination);
  o.start(t);
  o.stop(t + durata + 0.05);
}

const SUONI = {
  tocco: c => nota(c, 660, 0, 0.08, 0.06),
  giusto: c => { nota(c, 523, 0, 0.18); nota(c, 659, 0.12, 0.25); },
  riprova: c => { nota(c, 440, 0, 0.18, 0.08); nota(c, 392, 0.14, 0.25, 0.08); }, // morbido, mai aspro
  fine: c => { nota(c, 523, 0, 0.2); nota(c, 659, 0.15, 0.2); nota(c, 784, 0.3, 0.4); }
};

export function suona(tipo) {
  if (!leggi("suoni")) return;
  try { const c = contesto(); if (c && SUONI[tipo]) SUONI[tipo](c); } catch { /* nessun audio: resta il segnale visivo */ }
}

const ICONE = { giusto: "✔", riprova: "↻", fine: "★", info: "ℹ" };

/** Mostra il messaggio visivo e, se attivi, il suono corrispondente. */
export function segnala(zona, tipo, testo) {
  if (!zona) return;
  zona.className = "messaggio " + (tipo === "fine" ? "giusto" : tipo);
  zona.replaceChildren(el("span", { class: "icona", "aria-hidden": "true" }, ICONE[tipo] || ""), testo);
  if (tipo !== "info") suona(tipo);
}
