// Ricerca: testo libero + filtri combinabili. Ignora maiuscole e accenti. Tutto nel browser.
import { el, normalizza } from "../assets/js/dom.js";
import { barra, ETICHETTE_TIPO, ETICHETTE_USO } from "../assets/js/comune.js";
import { catalogo, voce, ORDINI } from "./sito.js";

document.body.prepend(barra(false));
const main = document.querySelector("main");
const DURATE = [["", "Qualsiasi"], ["10", "Fino a 10 minuti"], ["20", "Fino a 20 minuti"], ["30", "Fino a 30 minuti"], ["31", "Più di 30 minuti"]];

try {
  const mat = await catalogo();
  const uniche = (f) => [...new Set(mat.flatMap(f))].sort((a, b) => a.localeCompare(b, "it"));
  const filtri = [
    { k: "ordine", etichetta: "Ordine di scuola", opzioni: ORDINI, prova: (m, v) => m.ordine === v },
    { k: "classe", etichetta: "Classe o età", opzioni: uniche(m => m.classi.map(c => `${m.ordine}|${c}`)).map(v => {
        const [o, c] = v.split("|"); return [v, o === "infanzia" ? c : `${ORDINI.find(x => x[0] === o)[1].replace("Scuola ", "")} ${c}`]; }),
      prova: (m, v) => m.classi.some(c => `${m.ordine}|${c}` === v) },
    { k: "disciplina", etichetta: "Disciplina o campo", opzioni: uniche(m => [m.disciplina]).map(d => [d, d]), prova: (m, v) => m.disciplina === v },
    { k: "tipo", etichetta: "Tipo", opzioni: Object.entries(ETICHETTE_TIPO), prova: (m, v) => m.tipo === v },
    { k: "uso", etichetta: "Modalità", opzioni: Object.entries(ETICHETTE_USO), prova: (m, v) => m.uso.includes(v) },
    { k: "facilitazione", etichetta: "Facilitazione", opzioni: uniche(m => m.facilitazioni).map(f => [f, f]), prova: (m, v) => m.facilitazioni.includes(v) },
    { k: "durata", etichetta: "Durata", opzioni: DURATE.slice(1), prova: (m, v) => v === "31" ? m.durata_minuti > 30 : m.durata_minuti <= Number(v) }
  ];
  const parametri = new URLSearchParams(location.search);
  const testo = el("input", { type: "search", id: "q", placeholder: "Es. frazioni, emozioni, tabelline…", value: parametri.get("q") || "" });
  const selettori = filtri.map(f => {
    const s = el("select", { id: `f-${f.k}` }, el("option", { value: "" }, "Tutti"), f.opzioni.map(([v, n]) => el("option", { value: v }, n)));
    s.value = parametri.get(f.k) || "";
    s.addEventListener("change", aggiorna);
    return s;
  });
  const esito = el("p", { role: "status", "aria-live": "polite", class: "contatore" });
  const lista = el("ul", { class: "elenco" });
  const suggerimento = el("div");
  testo.addEventListener("input", aggiorna);

  main.replaceChildren(
    el("h1", {}, "Cerca un materiale"),
    el("form", { role: "search", onsubmit: e => { e.preventDefault(); aggiorna(); } },
      el("div", { class: "cerca-testo" }, el("label", { for: "q" }, el("strong", {}, "Cosa cerchi?")), testo),
      el("fieldset", {}, el("legend", {}, "Filtri"),
        el("div", { class: "filtri" }, filtri.map((f, i) => el("label", { for: `f-${f.k}` }, f.etichetta, selettori[i]))),
        el("div", { class: "gruppo-bottoni" }, el("button", { type: "button", onclick: () => { testo.value = ""; selettori.forEach(s => s.value = ""); aggiorna(); } }, "⟲ Togli tutti i filtri")))),
    esito, suggerimento, lista);

  function aggiorna() {
    const parole = normalizza(testo.value).split(" ").filter(Boolean);
    const attivi = filtri.map((f, i) => [f, selettori[i].value]).filter(([, v]) => v);
    const trovati = mat.filter(m => {
      const tutto = normalizza([m.titolo, m.descrizione, m.disciplina, m.argomento, ...m.parole_chiave, ...m.classi, m.ordine].join(" "));
      return parole.every(p => tutto.includes(p)) && attivi.every(([f, v]) => f.prova(m, v));
    });
    esito.textContent = trovati.length === 1 ? "1 materiale trovato." : `${trovati.length} materiali trovati.`;
    lista.replaceChildren(...trovati.map(voce));
    suggerimento.replaceChildren();
    if (!trovati.length) {
      suggerimento.append(el("p", {}, attivi.length ? "Nessun risultato. Prova a togliere un filtro:" : "Nessun risultato. Prova con un'altra parola."),
        el("div", { class: "gruppo-bottoni" }, attivi.map(([f]) => el("button", { type: "button", onclick: () => { selettori[filtri.indexOf(f)].value = ""; aggiorna(); } }, `Togli «${f.etichetta}»`))));
    }
    const q = new URLSearchParams();
    if (testo.value) q.set("q", testo.value);
    attivi.forEach(([f, v]) => q.set(f.k, v));
    history.replaceState(null, "", "?" + q.toString());
  }
  aggiorna();
} catch (e) {
  main.replaceChildren(el("p", { class: "avviso", role: "alert" }, "Non riesco a caricare il catalogo. Se hai aperto il file dal computer, usa il sito online."));
}
