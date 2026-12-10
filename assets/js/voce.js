// Sintesi vocale del browser. Mai audio automatico: parla solo dopo un gesto.
import { el } from "./dom.js";
import { leggi } from "./preferenze-attivita.js";

const sintesi = "speechSynthesis" in window ? window.speechSynthesis : null;
let avvisoMostrato = false;

export function disponibile() { return !!sintesi; }

function scegliVoce(lingua) {
  const voci = sintesi.getVoices();
  const base = lingua.slice(0, 2);
  return voci.find(v => v.lang === lingua) || voci.find(v => v.lang.replace("_", "-").startsWith(base)) || null;
}

/** Legge il testo nella lingua indicata (it-IT predefinito). Restituisce false se la voce manca. */
export function parla(testo, lingua = "it-IT") {
  if (!sintesi || !testo) { avvisa(); return false; }
  sintesi.cancel();
  const u = new SpeechSynthesisUtterance(testo);
  u.lang = lingua;
  u.rate = leggi("velocita") || 0.9;
  const v = scegliVoce(lingua);
  if (v) u.voice = v;
  else if (sintesi.getVoices().length) avvisa(`Su questo dispositivo manca una voce per la lingua ${lingua}: potrebbe leggere con un'altra voce.`);
  sintesi.speak(u);
  return true;
}

export function ferma() { if (sintesi) sintesi.cancel(); }

function avvisa(testo = "Su questo dispositivo la voce non è disponibile. L'attività si può svolgere lo stesso.") {
  if (avvisoMostrato) return;
  avvisoMostrato = true;
  const zona = document.getElementById("avvisi");
  if (zona) zona.append(el("p", { class: "avviso", role: "status" }, testo));
}

/** Pulsante "Ascolta". testo può essere una funzione (letta al momento del clic). */
export function bottoneAscolta(testo, lingua = "it-IT", etichetta = "Ascolta") {
  return el("button", {
    type: "button", class: "ascolta",
    onclick: () => parla(typeof testo === "function" ? testo() : testo, lingua)
  }, el("span", { class: "icona", "aria-hidden": "true" }, "🔊"), etichetta);
}

/** Pulsante di arresto della voce. */
export function bottoneFerma() {
  return el("button", { type: "button", onclick: ferma, title: "Ferma la voce" },
    el("span", { class: "icona", "aria-hidden": "true" }, "⏹"), "Ferma voce");
}

if (sintesi) sintesi.getVoices(); // avvia il caricamento delle voci
