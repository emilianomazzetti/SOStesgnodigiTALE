#!/usr/bin/env node
// Cifra (o decifra) il contenuto della pagina IDEE. Nessuna dipendenza: usa Web Crypto di Node.
// La password NON va mai scritta nel repository: si passa con la variabile IDEE_PASSWORD.
//   IDEE_PASSWORD='...' node scripts/idee-cifra.mjs sorgente.html      → scrive site/idee.dati.json
//   IDEE_PASSWORD='...' node scripts/idee-cifra.mjs --decifra > sorgente.html
// Il file sorgente in chiaro va tenuto FUORI dal repository.
import { readFileSync, writeFileSync } from "node:fs";
import { webcrypto as crypto } from "node:crypto";
import { fileURLToPath } from "node:url";

const DATI = fileURLToPath(new URL("../site/idee.dati.json", import.meta.url));
const ITERAZIONI = 600000;
const pw = process.env.IDEE_PASSWORD;
if (!pw) { console.error("Imposta la variabile IDEE_PASSWORD."); process.exit(1); }

const b64 = (u8) => Buffer.from(u8).toString("base64");
const da64 = (s) => new Uint8Array(Buffer.from(s, "base64"));

async function chiave(sale, iter) {
  const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(pw), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({ name: "PBKDF2", salt: sale, iterations: iter, hash: "SHA-256" }, base,
    { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
}

if (process.argv[2] === "--decifra") {
  const d = JSON.parse(readFileSync(DATI, "utf8"));
  const k = await chiave(da64(d.sale), d.iterazioni);
  const chiaro = await crypto.subtle.decrypt({ name: "AES-GCM", iv: da64(d.iv) }, k, da64(d.dati));
  process.stdout.write(new TextDecoder().decode(chiaro));
} else {
  const sorgente = process.argv[2];
  if (!sorgente) { console.error("Indica il file sorgente da cifrare."); process.exit(1); }
  const sale = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const k = await chiave(sale, ITERAZIONI);
  const cifrato = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, k, new TextEncoder().encode(readFileSync(sorgente, "utf8")));
  writeFileSync(DATI, JSON.stringify({ versione: 1, iterazioni: ITERAZIONI, sale: b64(sale), iv: b64(iv), dati: b64(new Uint8Array(cifrato)) }) + "\n");
  console.log("Scritto site/idee.dati.json");
}
