// Modello: risposta a voce. Sullo schermo compare un numero o una quantità; il bambino dice il numero.
// Il riconoscimento vocale del browser trasforma la voce in testo e la pagina lo confronta con la risposta.
// Nessuna registrazione, nessun dato salvato. Il microfono parte spento; il docente può sempre confermare con «Giusto!».
// Dati: contenuto.livelli[] = { nome, domande[] = { stimoli: [stimolo, ...], operazione?: "+", risposta: numero } }
import { el } from "../assets/js/dom.js";
import { caricaMateriale, preparaPagina, titolo, consegna, noteDocente, figura, mostraErrore } from "../assets/js/comune.js";
import { segnala, suona } from "../assets/js/suoni.js";

const main = document.querySelector("main");
const NUMERI = { zero: 0, uno: 1, una: 1, un: 1, due: 2, tre: 3, quattro: 4, cinque: 5, sei: 6, sette: 7, otto: 8, nove: 9, dieci: 10 };
const Riconoscimento = window.SpeechRecognition || window.webkitSpeechRecognition;

/** Numeri detti in una frase: parole ("tre") e cifre ("3"). */
function numeriIn(testo) {
  return testo.toLowerCase().split(/[^a-zàèéìòù0-9]+/).filter(Boolean)
    .map(p => (p in NUMERI ? NUMERI[p] : /^\d+$/.test(p) ? Number(p) : null)).filter(n => n !== null);
}

function avvia(m) {
  preparaPagina(m);
  const c = m.contenuto;
  const stato = { livello: 0, n: 0, fatto: false, mic: false, rec: null, daRisultato: 0, ultimo: 0 };

  const scelta = el("div", { class: "gruppo-bottoni", role: "group", "aria-label": "Livello" });
  const stelle = el("ol", { class: "stelle-voce", "aria-label": "Stelle guadagnate" });
  const scena = el("div", { class: "scena-voce", "aria-live": "polite" });
  const sentito = el("p", { class: "sentito-voce" });
  const msg = el("div", { class: "messaggio", role: "status", "aria-live": "polite" });
  const avviso = el("div", { class: "avviso-voce", hidden: true });
  const bMic = el("button", { type: "button", class: "mic-voce", "aria-pressed": "false" });
  const bGiusto = el("button", { type: "button", title: "Il docente conferma la risposta detta dal bambino (tasto spazio)" },
    el("span", { class: "icona", "aria-hidden": "true" }, "✔"), "Giusto!");
  const bSalta = el("button", { type: "button" }, el("span", { class: "icona", "aria-hidden": "true" }, "▶"), "Salta");
  const bDaCapo = el("button", { type: "button" }, el("span", { class: "icona", "aria-hidden": "true" }, "⟲"), "Ricomincia");

  main.replaceChildren(titolo(m), el("div", { id: "avvisi" }),
    consegna(c.consegna, "it-IT", c.pittogramma || "🗣"),
    el("div", { class: "solo-schermo" }, scelta, scena, sentito, msg,
      el("div", { class: "gruppo-bottoni" }, bMic, bGiusto, bSalta, bDaCapo), avviso, stelle),
    noteDocente(m));

  const domande = () => c.livelli[stato.livello].domande;

  function disegnaScelta() {
    scelta.replaceChildren(...c.livelli.map((l, i) => el("button", { type: "button", "aria-pressed": String(i === stato.livello),
      onclick: () => { stato.livello = i; disegnaScelta(); daCapo(); } }, l.nome)));
  }

  function disegnaStelle() {
    stelle.replaceChildren(...domande().map((_, i) => el("li", { class: i < stato.n ? "piena" : "" },
      el("span", { "aria-hidden": "true" }, i < stato.n ? "★" : "☆"),
      el("span", { class: "visivamente-nascosto" }, i < stato.n ? `stella ${i + 1} vinta` : `stella ${i + 1}`))));
  }

  function mostra() {
    disegnaStelle();
    sentito.textContent = "";
    if (stato.n >= domande().length) {
      stato.fatto = true;
      scena.replaceChildren(el("p", { class: "fine-voce" }, "★ " + (c.messaggio_fine || "Bravissimo! Hai vinto tutte le stelle!")));
      segnala(msg, "fine", "Fine! Tocca «Ricomincia» per giocare ancora.");
      return;
    }
    stato.fatto = false;
    const d = domande()[stato.n];
    const pezzi = [];
    d.stimoli.forEach((s, i) => { if (i) pezzi.push(el("span", { class: "segno-voce", "aria-label": "più" }, d.operazione || "+")); pezzi.push(figura(s)); });
    scena.replaceChildren(...pezzi);
    msg.replaceChildren(); msg.className = "messaggio";
  }

  function giusto() {
    if (stato.fatto) return;
    stato.fatto = true;
    stato.daRisultato = stato.ultimo; // ignora le frasi già dette
    const r = domande()[stato.n].risposta;
    stato.n++;
    disegnaStelle();
    segnala(msg, "giusto", `${r}! Bravo, ecco una stella!`);
    setTimeout(mostra, 1500);
  }

  function daCapo() { stato.n = 0; mostra(); }

  // --- Microfono ---
  function aggiornaMic() {
    bMic.setAttribute("aria-pressed", String(stato.mic));
    bMic.replaceChildren(el("span", { class: "icona", "aria-hidden": "true" }, stato.mic ? "🎙" : "🎤"),
      stato.mic ? "Microfono acceso: tocca per spegnere" : "Accendi il microfono");
  }

  async function accendi() {
    const rec = new Riconoscimento();
    rec.lang = "it-IT";
    rec.continuous = true;
    rec.interimResults = true;
    // Dove il browser lo permette, il riconoscimento avviene sul dispositivo.
    try {
      if ("processLocally" in rec && Riconoscimento.available &&
          (await Riconoscimento.available({ langs: ["it-IT"], processLocally: true })) === "available") rec.processLocally = true;
    } catch { /* non disponibile: si usa il riconoscimento predefinito del browser */ }
    rec.onresult = (e) => {
      stato.ultimo = e.results.length;
      for (let i = Math.max(e.resultIndex, stato.daRisultato); i < e.results.length; i++) {
        const testo = e.results[i][0].transcript;
        sentito.textContent = "Ho sentito: " + testo.trim();
        if (!stato.fatto && numeriIn(testo).includes(domande()[stato.n]?.risposta)) { giusto(); stato.daRisultato = i + 1; return; }
      }
    };
    rec.onend = () => { if (stato.mic) { stato.daRisultato = 0; stato.ultimo = 0; try { rec.start(); } catch { spegni(); } } };
    rec.onerror = (e) => {
      if (e.error === "no-speech" || e.error === "aborted") return;
      spegni();
      segnala(msg, "info", e.error === "not-allowed" ? "Il microfono non è stato permesso. Il docente può usare «Giusto!»." : "Il microfono si è fermato. Riprova o usa «Giusto!».");
    };
    stato.rec = rec; stato.mic = true; stato.daRisultato = 0; stato.ultimo = 0;
    try { rec.start(); } catch { spegni(); }
    aggiornaMic();
  }

  function spegni() {
    stato.mic = false;
    try { stato.rec?.stop(); } catch { /* già fermo */ }
    stato.rec = null;
    aggiornaMic();
  }

  bMic.addEventListener("click", () => {
    if (!Riconoscimento) { segnala(msg, "info", "Questo browser non ha il riconoscimento vocale (serve Chrome, Edge o Safari). Il docente usa «Giusto!»."); return; }
    if (stato.mic) { spegni(); return; }
    avviso.hidden = false;
    avviso.replaceChildren(
      el("p", {}, "Il browser trasforma la voce in testo per confrontarla con il numero. A seconda del browser, l'audio può passare dal servizio del produttore (Google, Microsoft, Apple). La pagina non registra e non salva nulla."),
      el("div", { class: "gruppo-bottoni" },
        el("button", { type: "button", onclick: () => { avviso.hidden = true; accendi(); } }, "Ho capito, accendi"),
        el("button", { type: "button", onclick: () => { avviso.hidden = true; bMic.focus(); } }, "Annulla")));
    avviso.querySelector("button").focus();
  });
  bGiusto.addEventListener("click", () => { suona("tocco"); giusto(); });
  bSalta.addEventListener("click", () => { if (!stato.fatto) { stato.n++; mostra(); } });
  bDaCapo.addEventListener("click", daCapo);
  document.addEventListener("keydown", (e) => { if (e.code === "Space" && e.target === document.body) { e.preventDefault(); giusto(); } });
  window.addEventListener("pagehide", spegni);

  aggiornaMic();
  disegnaScelta();
  daCapo();
}

try {
  const m = await caricaMateriale();
  avvia(m);
} catch (e) { mostraErrore(e); }
