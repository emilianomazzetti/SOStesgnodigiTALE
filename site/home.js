import { el } from "../assets/js/dom.js";
import { barra, RADICE } from "../assets/js/comune.js";
import { catalogo, ORDINI, ICONE_TIPO, link, classi as classiTesto } from "./sito.js";
import { ETICHETTE_TIPO } from "../assets/js/comune.js";

const ICONE_ORDINE = { infanzia: "🧸", primaria: "🎒", secondaria: "📚" };

/** Pulsante di un'attività: la descrizione compare al passaggio del mouse o con la tastiera. */
function pulsanteAttivita(m) {
  const id = `tip-${m.id}`;
  return el("li", { class: "foglia" },
    el("a", { class: "pulsante-attivita", href: link(m), "aria-describedby": id },
      el("span", { class: "icona-tipo", "aria-hidden": "true" }, ICONE_TIPO[m.tipo]),
      el("span", {}, m.titolo)),
    el("span", { class: "tooltip", role: "tooltip", id },
      el("span", { class: "tip-testo" }, m.descrizione),
      el("span", { class: "tip-info" }, `${ETICHETTE_TIPO[m.tipo]} · ${m.disciplina} · ${classiTesto(m)} · circa ${m.durata_minuti} min`)));
}

/** Ramo dell'albero: un ordine di scuola che si apre e si chiude. */
function ramo(k, n, lista, aperto) {
  const pannello = el("div", { class: "ramo-pannello", id: `p-${k}` });
  pannello.hidden = !aperto;
  const b = el("button", { type: "button", class: "ramo-pulsante", "aria-expanded": String(aperto), "aria-controls": `p-${k}` },
    el("span", { class: "freccia", "aria-hidden": "true" }),
    el("span", { class: "icona-ordine", "aria-hidden": "true" }, ICONE_ORDINE[k]),
    el("span", {}, n),
    el("span", { class: "conta" }, lista.length === 1 ? "1 attività" : `${lista.length} attività`));
  b.addEventListener("click", () => {
    const ora = b.getAttribute("aria-expanded") !== "true";
    b.setAttribute("aria-expanded", String(ora));
    pannello.hidden = !ora;
  });
  const gruppi = [...new Set(lista.map(m => m.classi[0]))];
  pannello.append(...[].concat(lista.length
    ? gruppi.map(c => el("div", { class: "gruppo-classe" },
        el("h3", {}, k === "infanzia" ? c : `Classe ${c}`),
        el("ul", { class: "foglie" }, lista.filter(m => m.classi[0] === c).map(pulsanteAttivita))))
    : el("p", {}, "Ancora nessun materiale.")));
  return el("section", { class: "ramo", id: k, "aria-labelledby": `t-${k}` }, el("h2", { id: `t-${k}` }, b), pannello);
}

document.body.prepend(barra(false));
const main = document.querySelector("main");
try {
  const mat = await catalogo();
  main.replaceChildren(
    el("h1", {}, "SOStegno digitale"),
    el("p", { class: "intro testo" }, "Materiali didattici inclusivi per docenti di sostegno e curricolari: infanzia, primaria e secondaria di primo grado. Ogni attività si usa al monitor digitale, sul tablet o sul computer e si può stampare."),
    el("nav", { class: "scorciatoie", "aria-label": "Scorciatoie" },
      el("a", { class: "bottone principale", href: "ricerca.html" }, el("span", { "aria-hidden": "true" }, "🔎"), "Cerca un materiale"),
      el("a", { class: "bottone", href: "idee.html" }, el("span", { "aria-hidden": "true" }, "🔒"), "Idee (riservato)")),
    el("div", { class: "albero" }, ORDINI.map(([k, n]) => ramo(k, n, mat.filter(m => m.ordine === k), location.hash === `#${k}`))),
    el("footer", { class: "piede" },
      el("p", {}, "Nessun account, nessun tracciamento: il sito salva nel browser solo le preferenze di visualizzazione."),
      el("p", {}, el("a", { href: new URL("assets/CREDITI.md", RADICE).href }, "Crediti e licenze"))));
  // Esc nasconde il suggerimento aperto (WCAG 1.4.13)
  document.addEventListener("keydown", e => { if (e.key === "Escape") document.querySelectorAll(".foglia").forEach(f => f.classList.add("tip-chiuso")); });
  main.addEventListener("pointerover", e => e.target.closest?.(".foglia")?.classList.remove("tip-chiuso"));
  main.addEventListener("focusin", e => e.target.closest?.(".foglia")?.classList.remove("tip-chiuso"));
} catch (e) {
  main.replaceChildren(el("p", { class: "avviso", role: "alert" }, "Non riesco a caricare il catalogo. Se hai aperto il file dal computer, usa il sito online."));
}
