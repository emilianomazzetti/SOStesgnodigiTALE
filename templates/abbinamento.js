// Modello: abbinamento. Trascina oppure "tocca la carta e poi tocca il posto".
// Dati: contenuto.schermate[].coppie[] = { a: stimolo, b: risposta, voce?: testo letto al tocco }
import { el, mescola } from "../assets/js/dom.js";
import { caricaMateriale, preparaPagina, titolo, consegna, noteDocente, figura, intestazioneStampa, sceltaStampa, mostraErrore } from "../assets/js/comune.js";
import { parla } from "../assets/js/voce.js";
import { segnala, suona } from "../assets/js/suoni.js";

const main = document.querySelector("main");


function avvia(m) {
  preparaPagina(m);
  const c = m.contenuto;
  const lingua = c.lingua_voce || "it-IT";
  const stato = { schermata: 0, scelta: null, storia: [], posti: new Map() };

  const zonaGioco = el("div", { class: "solo-schermo" });
  const msg = el("div", { class: "messaggio", role: "status", "aria-live": "polite" });
  const contatore = el("p", { class: "contatore" });
  const stampa = fogliStampa(m);

  main.replaceChildren(
    titolo(m),
    el("div", { id: "avvisi" }),
    consegna(c.consegna, c.lingua_consegna || "it-IT", c.pittogramma || "👉"),
    zonaGioco,
    noteDocente(m),
    sceltaStampa([
      { etichetta: "Scheda per l'alunno", blocco: stampa.scheda },
      { etichetta: "Soluzioni (per il docente)", blocco: stampa.soluzioni }
    ]),
    stampa.scheda, stampa.soluzioni
  );

  function disegna() {
    const sch = c.schermate[stato.schermata];
    stato.scelta = null;
    stato.storia = [];
    stato.posti = new Map();
    contatore.textContent = c.schermate.length > 1 ? `Parte ${stato.schermata + 1} di ${c.schermate.length}` : "";

    const bersagli = el("ul", { class: "bersagli", role: "list" });
    sch.coppie.forEach((cp, i) => {
      const posto = el("button", { type: "button", class: "posto", "data-chiave": i,
        "aria-label": `Posto vuoto accanto a: ${cp.a.alt || cp.a.testo || ""}` }, el("span", { "aria-hidden": "true" }, "?"));
      posto.addEventListener("click", () => metti(i));
      bersagli.append(el("li", { class: "riga" }, el("div", { class: "stimolo" }, figura(cp.a)), posto));
    });

    const mazzo = el("div", { class: "mazzo", role: "group", "aria-label": "Carte da sistemare" });
    for (const i of mescola(sch.coppie.map((_, k) => k))) {
      const cp = sch.coppie[i];
      const carta = el("button", { type: "button", class: "carta-gioco", "data-chiave": i, "aria-pressed": "false",
        "aria-label": cp.b.alt || cp.b.testo || "" }, figura(cp.b));
      carta.addEventListener("click", (ev) => { if (carta.dataset.trascinata) { delete carta.dataset.trascinata; return; } seleziona(i); ev.preventDefault(); });
      abilitaTrascinamento(carta, i);
      mazzo.append(carta);
    }

    const comandi = el("div", { class: "gruppo-bottoni" },
      el("button", { type: "button", onclick: annulla }, el("span", { class: "icona", "aria-hidden": "true" }, "↶"), "Annulla"),
      el("button", { type: "button", onclick: () => { stato.schermata = 0; disegna(); } }, el("span", { class: "icona", "aria-hidden": "true" }, "⟲"), "Ricomincia"),
      stato.schermata > 0 ? el("button", { type: "button", onclick: () => { stato.schermata--; disegna(); } }, "◀ Indietro") : null,
      stato.schermata < c.schermate.length - 1 ? el("button", { type: "button", class: "avanti", onclick: () => { stato.schermata++; disegna(); } }, "Avanti ▶") : null
    );

    zonaGioco.replaceChildren(contatore, el("div", { class: "area-abbinamento" }, bersagli, mazzo), msg, comandi);
    msg.replaceChildren(); msg.className = "messaggio";
  }

  function carta(i) { return zonaGioco.querySelector(`.carta-gioco[data-chiave="${i}"]`); }
  function posto(i) { return zonaGioco.querySelector(`.posto[data-chiave="${i}"]`); }

  function seleziona(i) {
    if (carta(i).hidden) return;
    zonaGioco.querySelectorAll(".carta-gioco").forEach(b => b.setAttribute("aria-pressed", "false"));
    stato.scelta = stato.scelta === i ? null : i;
    if (stato.scelta !== null) {
      carta(i).setAttribute("aria-pressed", "true");
      suona("tocco");
      const cp = c.schermate[stato.schermata].coppie[i];
      if (c.leggi_al_tocco) parla(cp.voce || cp.b.alt || cp.b.testo, lingua);
      segnala(msg, "info", c.aiuto_scelta || "Ora tocca il posto giusto.");
    }
  }

  function metti(chiavePosto, chiaveCarta = stato.scelta) {
    if (chiaveCarta === null || chiaveCarta === undefined) { segnala(msg, "info", "Prima scegli una carta."); return; }
    if (stato.posti.has(chiavePosto)) return;
    const b = carta(chiaveCarta);
    b.setAttribute("aria-pressed", "false");
    stato.scelta = null;
    if (chiaveCarta === chiavePosto) {
      const p = posto(chiavePosto);
      p.replaceChildren(figura(c.schermate[stato.schermata].coppie[chiaveCarta].b), el("span", { class: "spunta", "aria-hidden": "true" }, "✔"));
      p.classList.add("pieno");
      p.setAttribute("aria-label", `Giusto: ${b.getAttribute("aria-label")}`);
      b.hidden = true;
      stato.posti.set(chiavePosto, chiaveCarta);
      stato.storia.push(chiavePosto);
      const tot = c.schermate[stato.schermata].coppie.length;
      if (stato.posti.size === tot) {
        const ultima = stato.schermata === c.schermate.length - 1;
        segnala(msg, "fine", ultima ? (c.messaggio_fine || "Ottimo lavoro! Hai finito.") : "Bravissimo lavoro! Tocca «Avanti».");
        if (!ultima) zonaGioco.querySelector(".avanti")?.focus();
      } else segnala(msg, "giusto", "Giusto!");
    } else {
      segnala(msg, "riprova", c.messaggio_riprova || "Non ancora. Prova un altro posto.");
      b.focus();
    }
  }

  function annulla() {
    const k = stato.storia.pop();
    if (k === undefined) { segnala(msg, "info", "Non c'è niente da annullare."); return; }
    const chiaveCarta = stato.posti.get(k);
    stato.posti.delete(k);
    const p = posto(k);
    p.classList.remove("pieno");
    p.replaceChildren(el("span", { "aria-hidden": "true" }, "?"));
    p.setAttribute("aria-label", "Posto vuoto");
    carta(chiaveCarta).hidden = false;
    segnala(msg, "info", "Mossa annullata.");
  }

  function abilitaTrascinamento(b, i) {
    let inizio = null, fantasma = null;
    b.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      inizio = { x: e.clientX, y: e.clientY, id: e.pointerId };
    });
    b.addEventListener("pointermove", (e) => {
      if (!inizio || e.pointerId !== inizio.id) return;
      if (!fantasma && Math.hypot(e.clientX - inizio.x, e.clientY - inizio.y) > 10) {
        b.setPointerCapture(e.pointerId);
        fantasma = b.cloneNode(true);
        fantasma.classList.add("fantasma");
        fantasma.setAttribute("aria-hidden", "true");
        fantasma.style.width = b.offsetWidth + "px";
        document.body.append(fantasma);
        b.classList.add("in-viaggio");
      }
      if (fantasma) {
        fantasma.style.left = e.clientX - b.offsetWidth / 2 + "px";
        fantasma.style.top = e.clientY - b.offsetHeight / 2 + "px";
        zonaGioco.querySelectorAll(".posto").forEach(p => p.classList.remove("sopra"));
        document.elementFromPoint(e.clientX, e.clientY)?.closest(".posto:not(.pieno)")?.classList.add("sopra");
      }
    });
    const fine = (e) => {
      if (fantasma) {
        fantasma.remove(); fantasma = null;
        b.classList.remove("in-viaggio");
        b.dataset.trascinata = "1";
        setTimeout(() => delete b.dataset.trascinata, 50);
        zonaGioco.querySelectorAll(".posto").forEach(p => p.classList.remove("sopra"));
        const p = e.type === "pointerup" ? document.elementFromPoint(e.clientX, e.clientY)?.closest(".posto") : null;
        if (p) metti(Number(p.dataset.chiave), i);
      }
      inizio = null;
    };
    b.addEventListener("pointerup", fine);
    b.addEventListener("pointercancel", fine);
  }

  disegna();
}

function fogliStampa(m) {
  const c = m.contenuto;
  const scheda = el("section", { class: "solo-stampa" });
  const soluzioni = el("section", { class: "solo-stampa soluzioni" });
  c.schermate.forEach((sch, n) => {
    const destra = mescola(sch.coppie.map((_, k) => k));
    const tab = el("table", { class: "tabella-stampa" }, el("tbody", {}, sch.coppie.map((cp, r) => el("tr", {},
      el("td", {}, el("span", { class: "figura-stampa" }, figura(cp.a))),
      el("td", {}, el("span", { class: "pallino" })),
      el("td", { style: "width:25%" }),
      el("td", {}, el("span", { class: "pallino" })),
      el("td", {}, el("span", { class: "figura-stampa" }, figura(sch.coppie[destra[r]].b)))))));
    scheda.append(el("div", { class: "foglio" },
      intestazioneStampa(m, c.schermate.length > 1 ? `parte ${n + 1}` : ""),
      el("p", {}, el("strong", {}, c.consegna_stampa || "Collega con una linea ogni figura alla sua coppia.")),
      tab));
  });
  soluzioni.append(el("div", { class: "foglio" },
    el("h2", {}, `Soluzioni – ${m.titolo}`),
    c.schermate.map((sch, n) => el("ol", {}, sch.coppie.map(cp =>
      el("li", {}, `${cp.a.alt || cp.a.testo} → ${cp.b.alt || cp.b.testo}`))))));
  return { scheda, soluzioni };
}

try {
  const m = await caricaMateriale();
  avvia(m);
} catch (e) { mostraErrore(e); }
