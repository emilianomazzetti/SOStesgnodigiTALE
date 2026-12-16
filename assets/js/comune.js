// Parti comuni a tutti i modelli: caricamento del materiale, barra, note per il docente, figure, stampa.
import { el } from "./dom.js";
import { disegno } from "./disegni.js";
import { leggi, imposta, impostaMaiuscoloAuto, pannello } from "./preferenze-attivita.js";
import { bottoneAscolta, bottoneFerma } from "./voce.js";

export const RADICE = new URL("../../", import.meta.url);

export const ETICHETTE_USO = {
  A: "A · Docente e alunno",
  B: "B · Classe intera",
  C: "C · Piccolo gruppo",
  D: "D · Alunno in autonomia"
};
export const ETICHETTE_TIPO = { stampa: "Scheda da stampare", interattivo: "Attività interattiva", classe: "Attività di classe" };
const ORDINI = { infanzia: "Scuola dell'infanzia", primaria: "Scuola primaria", secondaria: "Secondaria di primo grado" };

export function classiTesto(m) {
  const c = m.classi.join(", ");
  return m.ordine === "infanzia" ? `${ORDINI.infanzia}, ${c}` : `${ORDINI[m.ordine]}, classe ${c}`;
}

/** Carica il catalogo e il materiale indicato da ?id= */
export async function caricaMateriale() {
  const id = new URLSearchParams(location.search).get("id");
  if (!id) throw new Error("Manca l'identificativo del materiale (?id=...).");
  const cat = await (await fetch(new URL("catalogo.json", RADICE))).json();
  const voce = cat.materiali.find(x => x.id === id);
  if (!voce) throw new Error(`Materiale "${id}" non trovato nel catalogo.`);
  const m = await (await fetch(new URL(voce.percorso, RADICE))).json();
  return m;
}

/** Prepara la pagina: lingua, dimensione del testo, maiuscolo automatico, barra superiore. */
export function preparaPagina(m) {
  const r = document.documentElement;
  if (m.ordine === "infanzia" || m.ordine === "primaria") r.classList.add("bimbi");
  else r.classList.add("secondaria");
  impostaMaiuscoloAuto(m.ordine === "infanzia" || (m.ordine === "primaria" && m.classi.includes("1ª")));
  document.title = `${m.titolo} – SOStegno digitale`;
  document.body.prepend(barra());
}

export function barra(conStampa = true) {
  const pref = pannello();
  const audio = el("button", { type: "button", "aria-pressed": String(!!leggi("suoni")) });
  const aggiornaAudio = () => {
    const on = !!leggi("suoni");
    audio.setAttribute("aria-pressed", String(on));
    audio.replaceChildren(el("span", { class: "icona", "aria-hidden": "true" }, on ? "🔔" : "🔕"), on ? "Suoni accesi" : "Suoni spenti");
  };
  audio.addEventListener("click", () => { imposta("suoni", !leggi("suoni")); aggiornaAudio(); });
  document.addEventListener("preferenze", aggiornaAudio);
  aggiornaAudio();
  return el("header", { class: "barra no-stampa" },
    el("a", { class: "titolo-sito", href: new URL("site/index.html", RADICE).href },
      el("span", { "aria-hidden": "true" }, "🏠"), "SOStegno digitale"),
    el("div", { class: "barra-comandi" },
      audio,
      conStampa ? el("button", { type: "button", "aria-haspopup": "dialog", onclick: apriDocente }, el("span", { class: "icona", "aria-hidden": "true" }, "📘"), "Per il docente") : null,
      bottoneFerma(),
      el("button", { type: "button", onclick: () => pref.apri() }, el("span", { class: "icona", "aria-hidden": "true" }, "⚙"), "Preferenze"),
      conStampa ? el("button", { type: "button", "aria-haspopup": "dialog", onclick: apriStampa }, el("span", { class: "icona", "aria-hidden": "true" }, "🖨"), "Stampa") : null
    ));
}

/** Titolo del materiale. */
export function titolo(m) {
  const fs = document.fullscreenEnabled || document.webkitFullscreenEnabled;
  if (!fs) return el("h1", {}, m.titolo);   // es. iPhone: niente tutto schermo, niente pulsante
  const b = el("button", { type: "button", class: "no-stampa", "aria-pressed": "false" });
  const attivo = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
  const aggiorna = () => {
    const on = attivo();
    b.setAttribute("aria-pressed", String(on));
    b.classList.toggle("esci-schermo", on);   // a tutto schermo: solo l'icona, in un angolo
    if (on) b.setAttribute("aria-label", "Esci da tutto schermo"); else b.removeAttribute("aria-label");
    b.title = on ? "Esci da tutto schermo" : "";
    b.replaceChildren(el("span", { class: "icona", "aria-hidden": "true" }, on ? "✕" : "⛶"), on ? "" : "A tutto schermo");
  };
  b.addEventListener("click", () => {
    const r = document.documentElement;
    if (attivo()) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    else (r.requestFullscreen || r.webkitRequestFullscreen).call(r);
  });
  document.addEventListener("fullscreenchange", aggiorna);
  document.addEventListener("webkitfullscreenchange", aggiorna);
  aggiorna();
  return el("div", { class: "riga-titolo" }, el("h1", {}, m.titolo), b);
}

/** Consegna con pittogramma e pulsante Ascolta. */
export function consegna(testo, lingua = "it-IT", pittogramma = "👉") {
  return el("div", { class: "consegna" },
    el("span", { class: "pittogramma", "aria-hidden": "true" }, pittogramma),
    el("p", { class: "testo" }, testo),
    bottoneAscolta(testo, lingua));
}

/** Note per il docente: obiettivo, riferimento, come usarlo.
 *  Stanno in una finestra aperta dal pulsante "Per il docente" della barra in alto. */
let dialogoDocente = null;
function apriDocente() { if (dialogoDocente) dialogoDocente.showModal(); }
export function noteDocente(m) {
  const ref = m.indicazioni_ref;
  const d = el("dialog", { "aria-labelledby": "titolo-docente", class: "no-stampa finestra-docente" });
  d.append(
    el("h2", { id: "titolo-docente" }, "Per il docente: obiettivo e come usarlo"),
    el("p", {}, m.descrizione),
    el("p", {}, el("strong", {}, "Per chi: "), classiTesto(m), ". ", el("strong", {}, "Durata: "), `circa ${m.durata_minuti} minuti.`),
    el("p", {}, el("strong", {}, "Obiettivo (testo ufficiale): "), `«${m.obiettivo}»`),
    el("p", { class: "nota" }, `Fonte: Indicazioni Nazionali ${ref.documento}, ${ref.campo_o_disciplina}, ${ref.sezione}, pag. ${ref.pagina}.`),
    el("h3", {}, "Come usarlo"),
    el("ul", {}, (m.scenari || []).map(s => el("li", {},
      el("strong", {}, `${ETICHETTE_USO[s.uso] || s.uso}`), ` (${s.dispositivi}): ${s.svolgimento}`))),
    el("p", { class: "nota" }, el("strong", {}, "Facilitazioni: "), m.facilitazioni.join(", "), "."),
    el("div", { class: "gruppo-bottoni" }, el("button", { type: "button", class: "principale", onclick: () => d.close() }, "Chiudi"))
  );
  document.body.append(d);
  dialogoDocente = d;
  return "";
}

/** Intestazione per i fogli stampati. */
export function intestazioneStampa(m, sottotitolo = "") {
  return el("div", { class: "intestazione-stampa" },
    el("span", {}, "Nome ____________________"),
    el("span", {}, "Data ____________"),
    el("span", {}, `${m.titolo}${sottotitolo ? " – " + sottotitolo : ""}`));
}

/** Finestra "Stampa: scegli i fogli", aperta dal pulsante Stampa della barra in alto. */
let dialogoStampa = null;
function apriStampa() {
  if (dialogoStampa) dialogoStampa.showModal();
  else window.print();   // pagina senza scelte: stampa diretta
}

/** Scelte di stampa: ogni voce mostra o nasconde un blocco .solo-stampa.
 *  Le scelte vanno nella finestra del pulsante Stampa in alto; nella pagina non resta nulla. */
export function sceltaStampa(voci) {
  const fs = el("fieldset", {}, el("legend", {}, "Cosa stampare"));
  const box = el("div", { class: "scelte" });
  for (const v of voci) {
    const c = el("input", { type: "checkbox" });
    c.checked = v.attivo !== false;
    const aggiorna = () => v.blocco.classList.toggle("nascosta", !c.checked);
    c.addEventListener("change", () => { aggiorna(); segnaPrimoFoglio(); });
    aggiorna();
    box.append(el("label", {}, c, v.etichetta));
  }
  queueMicrotask(segnaPrimoFoglio);
  const d = el("dialog", { "aria-labelledby": "titolo-stampa", class: "no-stampa" });
  fs.append(box);
  d.append(el("h2", { id: "titolo-stampa" }, "Stampa: scegli i fogli"), fs,
    el("div", { class: "gruppo-bottoni" },
      el("button", { type: "button", class: "principale", onclick: () => { d.close(); window.print(); } },
        el("span", { class: "icona", "aria-hidden": "true" }, "🖨"), "Stampa"),
      el("button", { type: "button", onclick: () => d.close() }, "Chiudi")));
  document.body.append(d);
  dialogoStampa = d;
  return "";
}

/** Il primo foglio stampato non deve iniziare con una pagina bianca. */
function segnaPrimoFoglio() {
  const fogli = [...document.querySelectorAll(".solo-stampa:not(.nascosta) .foglio")];
  fogli.forEach((f, i) => f.classList.toggle("primo", i === 0));
}

/* ---------- Figure semplici disegnate in SVG ---------- */

const POS_PUNTI = {
  1: [[50, 50]], 2: [[28, 28], [72, 72]], 3: [[25, 25], [50, 50], [75, 75]],
  4: [[28, 28], [72, 28], [28, 72], [72, 72]], 5: [[25, 25], [75, 25], [50, 50], [25, 75], [75, 75]],
  6: [[28, 22], [72, 22], [28, 50], [72, 50], [28, 78], [72, 78]]
};

function svg(vb, ...figli) {
  return el("svg", { viewBox: vb, role: "presentation", "aria-hidden": "true", focusable: "false" }, ...figli);
}

function punti(n) {
  return svg("0 0 100 100",
    el("rect", { x: 3, y: 3, width: 94, height: 94, rx: 16, fill: "var(--figura-vuoto)", stroke: "var(--figura-tratto)", "stroke-width": 4 }),
    ...(POS_PUNTI[n] || []).map(([x, y]) => el("circle", { cx: x, cy: y, r: 10, fill: "var(--figura-tratto)" })));
}

function faccia(tipo) {
  const bocche = {
    felice: "M30 62 Q50 82 70 62", triste: "M30 74 Q50 56 70 74",
    arrabbiato: "M32 70 L68 70", spaventato: null
  };
  const parti = [
    el("circle", { cx: 50, cy: 50, r: 45, fill: "var(--figura-vuoto)", stroke: "var(--figura-tratto)", "stroke-width": 4 }),
    el("circle", { cx: 35, cy: 40, r: tipo === "spaventato" ? 7 : 5, fill: "var(--figura-tratto)" }),
    el("circle", { cx: 65, cy: 40, r: tipo === "spaventato" ? 7 : 5, fill: "var(--figura-tratto)" })
  ];
  if (tipo === "spaventato") parti.push(el("ellipse", { cx: 50, cy: 70, rx: 9, ry: 12, fill: "none", stroke: "var(--figura-tratto)", "stroke-width": 4 }),
    el("path", { d: "M25 26 Q35 18 44 26 M56 26 Q65 18 75 26", fill: "none", stroke: "var(--figura-tratto)", "stroke-width": 4, "stroke-linecap": "round" }));
  else parti.push(el("path", { d: bocche[tipo], fill: "none", stroke: "var(--figura-tratto)", "stroke-width": 5, "stroke-linecap": "round" }));
  if (tipo === "arrabbiato") parti.push(el("path", { d: "M24 26 L44 34 M76 26 L56 34", stroke: "var(--figura-tratto)", "stroke-width": 5, "stroke-linecap": "round" }));
  if (tipo === "triste") parti.push(el("path", { d: "M26 32 L42 27 M74 32 L58 27", stroke: "var(--figura-tratto)", "stroke-width": 4, "stroke-linecap": "round" }));
  return svg("0 0 100 100", ...parti);
}

function frazione([n, d], forma = "cerchio") {
  const pieno = { fill: "var(--figura-pieno)", stroke: "var(--figura-tratto)", "stroke-width": 3 };
  const vuoto = { fill: "var(--figura-vuoto)", stroke: "var(--figura-tratto)", "stroke-width": 3 };
  if (forma === "barra") {
    const w = 180 / d;
    return svg("0 0 200 70", ...Array.from({ length: d }, (_, i) =>
      el("rect", { x: 10 + i * w, y: 10, width: w, height: 50, ...(i < n ? pieno : vuoto) })));
  }
  const fette = [];
  for (let i = 0; i < d; i++) {
    const a0 = (i / d) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / d) * 2 * Math.PI - Math.PI / 2;
    const p = (a) => `${(50 + 44 * Math.cos(a)).toFixed(2)} ${(50 + 44 * Math.sin(a)).toFixed(2)}`;
    const grande = a1 - a0 > Math.PI ? 1 : 0;
    fette.push(d === 1
      ? el("circle", { cx: 50, cy: 50, r: 44, ...(i < n ? pieno : vuoto) })
      : el("path", { d: `M50 50 L${p(a0)} A44 44 0 ${grande} 1 ${p(a1)} Z`, ...(i < n ? pieno : vuoto) }));
  }
  return svg("0 0 100 100", ...fette);
}

/**
 * Disegna uno stimolo. Campi possibili: testo, emoji (+ripeti), punti, faccia, frazione (+forma), alt, lingua.
 */
export function figura(s) {
  const alt = s.alt || s.testo || "";
  const box = el("span", { class: "figura", role: s.testo && !s.emoji && !s.punti && !s.faccia && !s.frazione && !s.disegno ? null : "img", "aria-label": alt || null });
  if (s.emoji) box.append(el("span", { class: "emoji", "aria-hidden": "true" }, Array(s.ripeti || 1).fill(s.emoji).join(" ")));
  if (s.punti) box.append(punti(s.punti));
  if (s.faccia) box.append(faccia(s.faccia));
  if (s.frazione) box.append(frazione(s.frazione, s.forma));
  if (s.disegno) box.append(disegno(s.disegno, s.quote, s.gradi) || "");
  if (s.testo) box.append(el("span", { class: "testo-figura" + (s.lingua ? " lingua-straniera" : ""), lang: s.lingua || null, "aria-hidden": box.getAttribute("role") === "img" ? "true" : null }, s.testo));
  return box;
}

/** Messaggio d'errore comprensibile al docente. */
export function mostraErrore(e) {
  console.warn(e);
  document.querySelector("main")?.replaceChildren(
    el("p", { class: "avviso", role: "alert" }, "Non riesco ad aprire il materiale. ", e.message,
      " Se hai aperto il file dal computer, usa il sito online."));
}
