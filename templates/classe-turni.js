// Modello: attività di classe a turni (monitor digitale).
// Uno alla volta al monitor, gli altri al posto rispondono sulla scheda o alzano la carta-risposta.
// Dati: contenuto.carte[] = { domanda: stimolo, voce?, risposta: stimolo, risposta_voce?, accetta?: [] }
import { el, mescola, normalizza } from "../assets/js/dom.js";
import { caricaMateriale, preparaPagina, titolo, consegna, noteDocente, figura, intestazioneStampa, sceltaStampa, mostraErrore } from "../assets/js/comune.js";
import { bottoneAscolta } from "../assets/js/voce.js";
import { segnala, suona } from "../assets/js/suoni.js";

const main = document.querySelector("main");


/** Testo con [[parola]] evidenziata da un riquadro (non solo dal colore). */
function testoRicco(s) {
  const out = [];
  String(s).split(/(\[\[.+?\]\])/).forEach(p => {
    const mm = p.match(/^\[\[(.+)\]\]$/);
    out.push(mm ? el("strong", { class: "parola-riquadro" }, mm[1]) : p);
  });
  return out;
}
const pulito = s => String(s ?? "").replace(/\[\[(.+?)\]\]/g, "$1");

function stimolo(s) {
  if (s.testo && s.testo.includes("[[")) return el("span", { class: "figura" }, el("span", { class: "testo-figura" }, testoRicco(s.testo)));
  return figura(s);
}

function avvia(m) {
  preparaPagina(m);
  const c = m.contenuto;
  const lingua = c.lingua_voce || "it-IT";
  let ordine = c.carte.map((_, i) => i);
  const stato = { n: 0, gruppi: c.gruppi_predefiniti ?? 4, turno: 0, visibile: false };

  const area = el("div", { class: "solo-schermo" });
  const stampa = fogliStampa(m);
  const voci = [{ etichetta: "Scheda per il posto", blocco: stampa.posto }];
  if (stampa.carte) voci.push({ etichetta: "Carte-risposta da ritagliare", blocco: stampa.carte });
  voci.push({ etichetta: "Soluzioni (per il docente)", blocco: stampa.soluzioni });

  main.replaceChildren(
    titolo(m), el("div", { id: "avvisi" }),
    consegna(c.consegna, "it-IT", c.pittogramma || "👥"),
    area, noteDocente(m), sceltaStampa(voci),
    stampa.posto, stampa.carte || "", stampa.soluzioni);

  const selGruppi = el("select", { id: "num-gruppi" },
    [0, 2, 3, 4, 5, 6, 8].map(n => el("option", { value: n }, n === 0 ? "Senza turni" : `${n} gruppi`)));
  selGruppi.value = String(stato.gruppi);
  selGruppi.addEventListener("change", () => { stato.gruppi = Number(selGruppi.value); stato.turno = 0; disegna(); });

  function disegna() {
    const carta = c.carte[ordine[stato.n]];
    const msg = el("div", { class: "messaggio", role: "status", "aria-live": "polite" });
    const turno = stato.gruppi
      ? el("p", { class: "turno" }, el("span", { "aria-hidden": "true" }, "👉 "), `Tocca al gruppo ${stato.turno + 1}`)
      : null;

    const risposta = el("div", { class: "risposta", hidden: !stato.visibile },
      el("p", { class: "etichetta-risposta" }, c.etichetta_risposta || "Risposta:"), stimolo(carta.risposta),
      bottoneAscolta(() => carta.risposta_voce || pulito(carta.risposta.testo) || carta.risposta.alt, lingua, "Ascolta la risposta"));

    let scrittura = null;
    if (c.risposta_scritta) {
      const input = el("input", { type: "text", id: "scrivi", autocomplete: "off", inputmode: c.tastiera_numerica ? "decimal" : null, spellcheck: "false" });
      scrittura = el("form", { class: "scrittura", onsubmit: (e) => {
        e.preventDefault();
        const giuste = [carta.risposta.testo, ...(carta.accetta || [])].map(x => normalizza(pulito(x)).replace(/\s/g, ""));
        if (!input.value.trim()) { segnala(msg, "info", "Scrivi prima la risposta."); return; }
        if (giuste.includes(normalizza(input.value).replace(/\s/g, ""))) segnala(msg, "giusto", "Giusto!");
        else segnala(msg, "riprova", "Non ancora. Ragiona e riprova.");
      } }, el("label", { for: "scrivi" }, "Scrivi qui (facoltativo): "), input,
        el("button", { type: "submit" }, el("span", { class: "icona", "aria-hidden": "true" }, "✔"), "Controlla"));
    }

    area.replaceChildren(
      el("div", { class: "riga-turni" },
        el("label", { for: "num-gruppi" }, "Turni: "), selGruppi, turno),
      el("section", { class: "carta-classe", "aria-labelledby": "num-domanda" },
        el("p", { id: "num-domanda", class: "contatore" }, `Domanda ${stato.n + 1} di ${c.carte.length}`),
        el("div", { class: "domanda" }, stimolo(carta.domanda)),
        el("div", { class: "gruppo-bottoni" },
          bottoneAscolta(() => carta.voce || pulito(carta.domanda.testo) || carta.domanda.alt, lingua, "Ascolta la domanda"),
          el("button", { type: "button", class: "principale", "aria-expanded": String(stato.visibile), onclick: () => {
            stato.visibile = !stato.visibile; suona("tocco"); disegna();
            if (stato.visibile) area.querySelector(".risposta")?.focus?.();
          } }, el("span", { class: "icona", "aria-hidden": "true" }, stato.visibile ? "🙈" : "👀"), stato.visibile ? "Nascondi la risposta" : "Mostra la risposta")),
        scrittura, msg, risposta),
      el("div", { class: "gruppo-bottoni" },
        el("button", { type: "button", disabled: stato.n === 0, onclick: () => vai(-1) }, "◀ Precedente"),
        stato.n < c.carte.length - 1
          ? el("button", { type: "button", class: "principale", onclick: () => vai(1) }, "Prossima ▶")
          : el("button", { type: "button", class: "principale", onclick: fine }, "Fine ★"),
        el("button", { type: "button", onclick: () => { ordine = mescola(ordine); stato.n = 0; stato.visibile = false; disegna(); segnala(area.querySelector(".messaggio"), "info", "Domande mescolate."); } }, "🔀 Mescola"),
        el("button", { type: "button", onclick: () => { ordine = c.carte.map((_, i) => i); stato.n = 0; stato.turno = 0; stato.visibile = false; disegna(); } }, "⟲ Ricomincia"))
    );
  }

  function vai(d) {
    stato.n += d;
    if (stato.gruppi) stato.turno = (stato.turno + d + stato.gruppi) % stato.gruppi;
    stato.visibile = false;
    disegna();
    area.querySelector(".domanda")?.scrollIntoView({ block: "nearest" });
  }

  function fine() {
    const msg = area.querySelector(".messaggio");
    segnala(msg, "fine", c.messaggio_fine || "Fine! Avete lavorato tutti insieme. Ora confrontate le schede.");
  }

  disegna();
}

function fogliStampa(m) {
  const c = m.contenuto;
  const posto = el("section", { class: "solo-stampa" },
    el("div", { class: "foglio" },
      intestazioneStampa(m),
      el("p", {}, el("strong", {}, c.consegna_posto || "Scrivi la risposta accanto a ogni numero.")),
      el("ol", { class: "lista-posto" }, c.carte.map(k => el("li", { class: "riga-stampa" },
        c.scheda_con_domande === false ? "" : el("span", {}, stimolo(k.domanda)), " ",
        el("span", { class: c.spazio_disegno ? "cerchio-disegno" : "spazio-risposta" }))))));
  let carte = null;
  if (c.carte_risposta?.length) {
    carte = el("section", { class: "solo-stampa" }, el("div", { class: "foglio" },
      el("p", {}, el("strong", {}, "Carte-risposta: ritaglia lungo la linea tratteggiata. Una serie per ogni alunno o gruppo.")),
      el("div", { class: "griglia-carte" }, c.carte_risposta.map(s => el("div", { class: "carta" }, figura(s), s.alt && !s.testo ? el("p", {}, s.alt) : "")))));
  }
  const soluzioni = el("section", { class: "solo-stampa soluzioni" }, el("div", { class: "foglio" },
    el("h2", {}, `Soluzioni – ${m.titolo}`),
    el("ol", {}, c.carte.map(k => el("li", {}, `${pulito(k.domanda.testo || k.domanda.alt)} → ${pulito(k.risposta.testo || k.risposta.alt)}`)))));
  return { posto, carte, soluzioni };
}

try {
  const m = await caricaMateriale();
  avvia(m);
} catch (e) { mostraErrore(e); }
