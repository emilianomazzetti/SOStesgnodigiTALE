// Area IDEE: il contenuto è cifrato (AES-GCM); la password serve a decifrarlo nel browser.
// La password non è nel sito: se è sbagliata, il contenuto resta illeggibile.
import { el } from "../assets/js/dom.js";
import { barra } from "../assets/js/comune.js";

document.body.prepend(barra(false));
const main = document.querySelector("main");
const da64 = (s) => Uint8Array.from(atob(s), c => c.charCodeAt(0));

const pw = el("input", { type: "password", id: "pw", autocomplete: "current-password", required: true });
const esito = el("p", { role: "status", "aria-live": "polite" });
const bottone = el("button", { type: "submit", class: "principale" }, el("span", { "aria-hidden": "true" }, "🔓"), "Apri");

main.replaceChildren(
  el("h1", {}, "Idee (area riservata)"),
  el("p", {}, "Questa pagina raccoglie le idee di lavoro del progetto. Inserisci la password per leggerla."),
  el("form", { onsubmit: apri },
    el("label", { for: "pw" }, el("strong", {}, "Password")), el("br"), pw, " ", bottone),
  esito);

async function apri(e) {
  e.preventDefault();
  if (!window.crypto?.subtle) { esito.textContent = "Questo browser non permette di aprire l'area riservata (serve una connessione sicura https)."; return; }
  bottone.disabled = true;
  esito.textContent = "Apertura in corso…";
  try {
    const d = await (await fetch("idee.dati.json", { cache: "no-store" })).json();
    const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(pw.value), "PBKDF2", false, ["deriveKey"]);
    const k = await crypto.subtle.deriveKey({ name: "PBKDF2", salt: da64(d.sale), iterations: d.iterazioni, hash: "SHA-256" },
      base, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
    const chiaro = await crypto.subtle.decrypt({ name: "AES-GCM", iv: da64(d.iv) }, k, da64(d.dati));
    const sezione = el("article", { class: "idee" });
    sezione.innerHTML = new TextDecoder().decode(chiaro); // contenuto autenticato da AES-GCM: solo chi ha la password può averlo prodotto
    main.replaceChildren(sezione);
    main.focus();
  } catch {
    esito.textContent = "Password non corretta. Riprova.";
    bottone.disabled = false;
    pw.select();
  }
}
