// Funzioni comuni a home e ricerca.
import { el } from "../assets/js/dom.js";
import { RADICE, ETICHETTE_TIPO, ETICHETTE_USO } from "../assets/js/comune.js";

export const ORDINI = [["infanzia", "Scuola dell'infanzia"], ["primaria", "Scuola primaria"], ["secondaria", "Secondaria di primo grado"]];
export const ICONE_TIPO = { stampa: "🖨", interattivo: "👆", classe: "👥" };

export async function catalogo() {
  return (await (await fetch(new URL("catalogo.json", RADICE))).json()).materiali;
}

export function link(m) { return new URL(`templates/${m.modello}.html?id=${encodeURIComponent(m.id)}`, RADICE).href; }

export function classi(m) {
  return m.ordine === "infanzia" ? m.classi.join(", ") : `classe ${m.classi.join(", ")}`;
}

/** Scheda di un materiale nell'elenco. */
export function voce(m) {
  return el("li", { class: "materiale" },
    el("h3", {}, el("a", { href: link(m) }, m.titolo), " ", m.stato === "bozza" ? el("span", { class: "scheda-bozza" }, "BOZZA") : ""),
    el("p", {}, m.descrizione),
    el("p", { class: "etichette" },
      el("span", { class: "etichetta" }, el("span", { "aria-hidden": "true" }, ICONE_TIPO[m.tipo] + " "), ETICHETTE_TIPO[m.tipo]),
      el("span", { class: "etichetta" }, `${ORDINI.find(o => o[0] === m.ordine)[1]}, ${classi(m)}`),
      el("span", { class: "etichetta" }, m.disciplina),
      el("span", { class: "etichetta" }, `⏱ ${m.durata_minuti} min`),
      el("span", { class: "etichetta" }, "🖨 stampabile")),
    el("p", { class: "nota" }, "Modalità: ", m.uso.map(u => ETICHETTE_USO[u]).join(" · ")));
}
