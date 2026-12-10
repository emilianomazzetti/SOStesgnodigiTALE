// Preferenze di visualizzazione: l'unica cosa salvata nel browser (localStorage).
import { el } from "./dom.js";

const CHIAVE = "sos-preferenze";
const PREDEFINITE = { tema: "chiaro", font: "atkinson", scala: 1, maiuscolo: "auto", suoni: true, velocita: 0.9 };

let maiuscoloAuto = false;
let prefs = carica();

function carica() {
  try { return { ...PREDEFINITE, ...JSON.parse(localStorage.getItem(CHIAVE) || "{}") }; }
  catch { return { ...PREDEFINITE }; }
}
function salva() {
  try { localStorage.setItem(CHIAVE, JSON.stringify(prefs)); } catch { /* memoria non disponibile: si continua */ }
}

export function leggi(nome) { return prefs[nome]; }
export function imposta(nome, valore) { prefs[nome] = valore; salva(); applica(); }

/** Maiuscolo attivo in partenza per infanzia e classe 1ª, salvo scelta diversa del docente. */
export function impostaMaiuscoloAuto(attivo) { maiuscoloAuto = attivo; applica(); }

export function applica() {
  const r = document.documentElement;
  r.dataset.tema = prefs.tema;
  r.dataset.font = prefs.font;
  r.style.setProperty("--scala", String(prefs.scala));
  const maiuscolo = prefs.maiuscolo === "auto" ? maiuscoloAuto : prefs.maiuscolo === "si";
  r.dataset.maiuscolo = maiuscolo ? "si" : "no";
  document.dispatchEvent(new CustomEvent("preferenze"));
}

function gruppoRadio(legenda, nome, opzioni, valore, alCambio) {
  const fs = el("fieldset", {}, el("legend", {}, legenda));
  const box = el("div", { class: "scelte" });
  for (const [v, etichetta] of opzioni) {
    const input = el("input", { type: "radio", name: nome, value: String(v) });
    input.checked = String(valore) === String(v);
    input.addEventListener("change", () => alCambio(v));
    box.append(el("label", {}, input, etichetta));
  }
  fs.append(box);
  return fs;
}

/** Pannello delle preferenze (finestra di dialogo). */
export function pannello() {
  const d = el("dialog", { "aria-labelledby": "titolo-pref", class: "no-stampa" });
  const costruisci = () => {
    d.replaceChildren(
      el("h2", { id: "titolo-pref" }, "Preferenze"),
      gruppoRadio("Colori", "tema", [["chiaro", "Chiaro"], ["alto-contrasto", "Alto contrasto"], ["scuro", "Scuro"]], prefs.tema, v => imposta("tema", v)),
      gruppoRadio("Carattere", "font", [["atkinson", "Atkinson Hyperlegible"], ["opendyslexic", "OpenDyslexic"]], prefs.font, v => imposta("font", v)),
      gruppoRadio("Grandezza del testo", "scala", [[1, "100%"], [1.25, "125%"], [1.5, "150%"], [1.75, "175%"], [2, "200%"]], prefs.scala, v => imposta("scala", v)),
      gruppoRadio("Tutto maiuscolo", "maiuscolo", [["auto", "Automatico"], ["si", "Sì"], ["no", "No"]], prefs.maiuscolo, v => imposta("maiuscolo", v)),
      gruppoRadio("Suoni", "suoni", [[true, "Accesi"], [false, "Spenti"]], prefs.suoni, v => imposta("suoni", v === true || v === "true")),
      gruppoRadio("Velocità della voce", "velocita", [[0.7, "Lenta"], [0.9, "Normale"], [1.1, "Veloce"]], prefs.velocita, v => imposta("velocita", Number(v))),
      el("div", { class: "gruppo-bottoni" },
        el("button", { type: "button", class: "principale", onclick: () => d.close() }, "Chiudi"))
    );
  };
  d.apri = () => { costruisci(); d.showModal(); };
  document.body.append(d);
  return d;
}

applica();
