import { el } from "../assets/js/dom.js";
import { barra, RADICE } from "../assets/js/comune.js";
import { catalogo, voce, ORDINI } from "./sito.js";

document.body.prepend(barra(false));
const main = document.querySelector("main");
try {
  const mat = await catalogo();
  main.replaceChildren(
    el("h1", {}, "SOStegno digitale"),
    el("p", { class: "intro testo" }, "Materiali didattici inclusivi per docenti di sostegno e curricolari: infanzia, primaria e secondaria di primo grado. Ogni attività si usa alla LIM, sul tablet o sul computer e si può stampare."),
    el("nav", { class: "scorciatoie", "aria-label": "Scorciatoie" },
      el("a", { class: "bottone principale", href: "ricerca.html" }, el("span", { "aria-hidden": "true" }, "🔎"), "Cerca un materiale"),
      ...ORDINI.map(([k, n]) => el("a", { class: "bottone", href: `#${k}` }, n)),
      el("a", { class: "bottone", href: "idee.html" }, el("span", { "aria-hidden": "true" }, "🔒"), "Idee (riservato)")),
    ...ORDINI.map(([k, n]) => {
      const lista = mat.filter(m => m.ordine === k);
      const classi = [...new Set(lista.map(m => m.classi[0]))];
      return el("section", { class: "ordine", id: k, "aria-labelledby": `t-${k}` },
        el("h2", { id: `t-${k}` }, n),
        lista.length ? classi.map(c => [
          el("h3", {}, k === "infanzia" ? c : `Classe ${c}`),
          el("ul", { class: "elenco" }, lista.filter(m => m.classi[0] === c).map(voce))])
          : el("p", {}, "Ancora nessun materiale."));
    }),
    el("footer", { class: "piede" },
      el("p", {}, "I materiali segnati BOZZA sono in attesa di revisione da parte di un docente."),
      el("p", {}, "Nessun account, nessun tracciamento: il sito salva nel browser solo le preferenze di visualizzazione."),
      el("p", {}, el("a", { href: new URL("assets/CREDITI.md", RADICE).href }, "Crediti e licenze"))));
} catch (e) {
  main.replaceChildren(el("p", { class: "avviso", role: "alert" }, "Non riesco a caricare il catalogo. Se hai aperto il file dal computer, usa il sito online."));
}
