// Modello: scheda da stampare (A4), compilabile anche a schermo.
// Dati: contenuto.livelli[] = { nome, esercizi: [{ consegna, tipo: "risposta"|"scelta", items: [{ testo, soluzione, opzioni?, accetta?, figura? }] }] }
// figura: uno stimolo (vedi comune.js figura), ad esempio { disegno: "cubo", alt: "un cubo" }.
import { el, normalizza } from "../assets/js/dom.js";
import { caricaMateriale, preparaPagina, titolo, consegna, noteDocente, intestazioneStampa, sceltaStampa, mostraErrore, figura } from "../assets/js/comune.js";
import { bottoneAscolta } from "../assets/js/voce.js";
import { segnala } from "../assets/js/suoni.js";

const main = document.querySelector("main");
const disegnoItem = (it) => it.figura ? el("div", { class: "figura-item" }, figura(it.figura)) : null;


const giusta = (it, v) => [it.soluzione, ...(it.accetta || [])].map(x => normalizza(x).replace(/\s/g, "").replace(",", "."))
  .includes(normalizza(v).replace(/\s/g, "").replace(",", "."));

function avvia(m) {
  preparaPagina(m);
  const c = m.contenuto;
  let livello = 0;
  const area = el("div", { class: "solo-schermo" });

  const scelta = el("fieldset", {}, el("legend", {}, "Livello"),
    el("div", { class: "scelte" }, c.livelli.map((l, i) => {
      const r = el("input", { type: "radio", name: "livello", value: i });
      r.checked = i === 0;
      r.addEventListener("change", () => { livello = i; disegna(); });
      return el("label", {}, r, l.nome);
    })));

  const stampa = c.livelli.map((l) => ({ etichetta: `Scheda – livello ${l.nome.toLowerCase()}`, blocco: foglio(m, l) }));
  const sol = soluzioni(m);
  main.replaceChildren(titolo(m), el("div", { id: "avvisi" }),
    consegna(c.consegna, "it-IT", c.pittogramma || "✏️"),
    c.livelli.length > 1 ? el("div", { class: "solo-schermo" }, scelta) : "",
    area, noteDocente(m),
    sceltaStampa([...stampa, { etichetta: "Soluzioni (per il docente)", blocco: sol }]),
    ...stampa.map(s => s.blocco), sol);

  function disegna() {
    const l = c.livelli[livello];
    area.replaceChildren(...l.esercizi.map((es, ne) => {
      const msg = el("div", { class: "messaggio", role: "status", "aria-live": "polite" });
      const campi = [];
      const lista = el("ol", { class: "items" }, es.items.map((it, ni) => {
        const idc = `l${livello}-e${ne}-i${ni}`;
        if (es.tipo === "scelta") {
          const gruppo = el("div", { class: "scelte", role: "radiogroup", "aria-label": it.testo }, it.opzioni.map(o => {
            const r = el("input", { type: "radio", name: idc, value: o });
            return el("label", {}, r, o);
          }));
          campi.push({ it, valore: () => gruppo.querySelector("input:checked")?.value || "", nodo: gruppo });
          return el("li", { class: "item" }, disegnoItem(it), el("p", {}, it.testo), gruppo, el("span", { class: "esito" }));
        }
        const input = el("input", { type: "text", id: idc, autocomplete: "off", inputmode: es.tastiera_numerica ? "decimal" : null, size: 8, spellcheck: "false" });
        campi.push({ it, valore: () => input.value, nodo: input });
        return el("li", { class: "item" }, disegnoItem(it), el("label", { for: idc }, it.testo, " "), input, el("span", { class: "esito" }));
      }));
      const controlla = () => {
        let ok = 0, vuoti = 0;
        campi.forEach(({ it, valore, nodo }) => {
          const esito = nodo.closest("li").querySelector(".esito");
          const v = valore();
          if (!v.trim()) { vuoti++; esito.textContent = ""; return; }
          if (giusta(it, v)) { ok++; esito.textContent = " ✔ giusto"; esito.className = "esito giusto"; }
          else { esito.textContent = " ↻ riprova"; esito.className = "esito riprova"; }
        });
        if (ok === campi.length) segnala(msg, "fine", "Ottimo lavoro! Tutto giusto.");
        else if (vuoti === campi.length) segnala(msg, "info", "Scrivi almeno una risposta.");
        else segnala(msg, "riprova", `${ok} risposte giuste. Ricontrolla quelle con ↻.`);
      };
      const ricomincia = () => { campi.forEach(({ nodo }) => {
        if (nodo.tagName === "INPUT") nodo.value = ""; else nodo.querySelectorAll("input").forEach(r => r.checked = false);
        nodo.closest("li").querySelector(".esito").textContent = "";
      }); msg.replaceChildren(); msg.className = "messaggio"; };
      return el("section", { class: "esercizio riquadro" },
        el("h2", {}, `${ne + 1}. ${es.consegna}`), bottoneAscolta(es.consegna),
        lista, msg,
        el("div", { class: "gruppo-bottoni" },
          el("button", { type: "button", class: "principale", onclick: controlla }, el("span", { class: "icona", "aria-hidden": "true" }, "✔"), "Controlla"),
          el("button", { type: "button", onclick: ricomincia }, el("span", { class: "icona", "aria-hidden": "true" }, "⟲"), "Ricomincia")));
    }));
  }
  disegna();
}

function foglio(m, l) {
  return el("section", { class: "solo-stampa" }, el("div", { class: "foglio" },
    intestazioneStampa(m, m.contenuto.livelli.length > 1 ? `livello ${l.nome.toLowerCase()}` : ""),
    l.esercizi.map((es, ne) => el("div", { class: "esercizio" },
      el("h2", {}, `${ne + 1}. ${es.consegna}`),
      el("ol", {}, es.items.map(it => el("li", { class: "riga-stampa" }, disegnoItem(it),
        es.tipo === "scelta"
          ? [el("p", {}, it.testo), el("p", {}, it.opzioni.map(o => `○ ${o}`).join("     "))]
          : [it.testo, " ", el("span", { class: "spazio-risposta" })])))))));
}

function soluzioni(m) {
  return el("section", { class: "solo-stampa soluzioni" }, el("div", { class: "foglio" },
    el("h2", {}, `Soluzioni – ${m.titolo}`),
    m.contenuto.livelli.map(l => [el("h3", {}, `Livello ${l.nome.toLowerCase()}`),
      l.esercizi.map((es, ne) => el("p", {}, el("strong", {}, `Esercizio ${ne + 1}: `),
        es.items.map((it, i) => `${i + 1}) ${it.soluzione}`).join("; ")))])));
}

try {
  const m = await caricaMateriale();
  avvia(m);
} catch (e) { mostraErrore(e); }
