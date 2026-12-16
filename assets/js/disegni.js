// Disegni geometrici in SVG, a tratto nero e riempimento chiaro: leggibili anche stampati in bianco e nero.
// Uso nei dati: stimolo { disegno: "cubo", alt: "...", quote?: ["8 m", "4 m"], gradi?: 90 }
import { el } from "./dom.js";

const T = "var(--figura-tratto)", V = "var(--figura-vuoto)", P = "var(--figura-pieno)";
const tratto = (extra = {}) => ({ fill: V, stroke: T, "stroke-width": 3, "stroke-linejoin": "round", ...extra });
const nascosto = { fill: "none", stroke: T, "stroke-width": 2, "stroke-dasharray": "6 5" };
const scritta = (x, y, t, extra = {}) => el("text", { x, y, "text-anchor": "middle", "font-size": 28, "font-weight": 700, fill: T, ...extra }, t);
const poli = (pts, extra) => el("polygon", { points: pts, ...tratto(extra) });

const DISEGNI = {
  quadrato: () => ["0 0 120 120", el("rect", { x: 20, y: 20, width: 80, height: 80, ...tratto() })],
  rettangolo: () => ["0 0 160 110", el("rect", { x: 15, y: 25, width: 130, height: 60, ...tratto() })],
  triangolo: () => ["0 0 120 110", poli("60,12 108,98 12,98")],
  cerchio: () => ["0 0 120 120", el("circle", { cx: 60, cy: 60, r: 44, ...tratto() })],
  casa: () => ["0 0 120 130", poli("60,10 110,55 10,55"), el("rect", { x: 22, y: 55, width: 76, height: 66, ...tratto() }),
    el("rect", { x: 50, y: 85, width: 20, height: 36, ...tratto({ fill: P }) }), el("rect", { x: 30, y: 66, width: 16, height: 16, ...tratto() })],
  cubo: () => ["0 0 130 130", poli("20,40 80,40 80,110 20,110"), poli("20,40 50,15 110,15 80,40"), poli("80,40 110,15 110,85 80,110")],
  parallelepipedo: () => ["0 0 170 120", poli("15,45 115,45 115,105 15,105"), poli("15,45 50,18 150,18 115,45"), poli("115,45 150,18 150,78 115,105")],
  cilindro: () => ["0 0 120 140", el("path", { d: "M20 30 V110 A40 14 0 0 0 100 110 V30", ...tratto() }),
    el("ellipse", { cx: 60, cy: 30, rx: 40, ry: 14, ...tratto() }), el("path", { d: "M20 110 A40 14 0 0 1 100 110", ...nascosto })],
  sfera: () => ["0 0 120 120", el("circle", { cx: 60, cy: 60, r: 46, ...tratto() }), el("ellipse", { cx: 60, cy: 60, rx: 46, ry: 14, ...nascosto })],
  cono: () => ["0 0 120 140", el("path", { d: "M60 12 L100 112 A40 14 0 0 1 20 112 Z", ...tratto() }), el("path", { d: "M20 112 A40 14 0 0 1 100 112", ...nascosto })],
  piramide: () => ["0 0 140 130", poli("70,12 20,100 85,118"), poli("70,12 85,118 122,92"), el("path", { d: "M20 100 L57 76 L122 92 M57 76 L70 12", ...nascosto })],
  "sviluppo-cubo": () => ["0 0 160 210", ...[[55, 5], [5, 55], [55, 55], [105, 55], [55, 105], [55, 155]]
    .map(([x, y]) => el("rect", { x, y, width: 50, height: 50, ...tratto() }))],
  "sviluppo-non-cubo": () => ["0 0 210 160", ...[[5, 55], [55, 55], [105, 55], [155, 55], [55, 5], [105, 5]]
    .map(([x, y]) => el("rect", { x, y, width: 50, height: 50, ...tratto() }))],
  farfalla: () => ["0 0 160 130",
    el("path", { d: "M80 30 C55 0 10 10 20 50 C25 70 55 70 80 62 C55 70 25 85 40 110 C55 125 75 100 80 80 Z", ...tratto({ fill: P }) }),
    el("path", { d: "M80 30 C105 0 150 10 140 50 C135 70 105 70 80 62 C105 70 135 85 120 110 C105 125 85 100 80 80 Z", ...tratto({ fill: P }) }),
    el("line", { x1: 80, y1: 2, x2: 80, y2: 128, stroke: T, "stroke-width": 3, "stroke-dasharray": "8 6" })],
  "rettangolo-quote": (q = ["", ""]) => ["0 0 200 130", el("rect", { x: 34, y: 15, width: 140, height: 70, ...tratto() }),
    scritta(100, 116, q[0]), scritta(14, 50, q[1], { "text-anchor": "middle", transform: "rotate(-90 14 50)" })],
  "quadrato-quote": (q = [""]) => ["0 0 150 150", el("rect", { x: 30, y: 10, width: 100, height: 100, ...tratto() }), scritta(80, 140, q[0])],
  angolo: (q, gradi = 90) => {
    const r = (gradi * Math.PI) / 180, x = 30 + 100 * Math.cos(r), y = 110 - 100 * Math.sin(r);
    const ax = 30 + 28 * Math.cos(r), ay = 110 - 28 * Math.sin(r);
    return ["-80 0 230 130", el("path", { d: `M130 110 L30 110 L${x.toFixed(1)} ${y.toFixed(1)}`, fill: "none", stroke: T, "stroke-width": 4, "stroke-linecap": "round" }),
      gradi === 90 ? el("path", { d: "M50 110 V90 H30", fill: "none", stroke: T, "stroke-width": 2 })
        : el("path", { d: `M58 110 A28 28 0 0 0 ${ax.toFixed(1)} ${ay.toFixed(1)}`, fill: "none", stroke: T, "stroke-width": 2 })];
  },
  "pianta-aula": () => ["0 0 200 150", el("rect", { x: 10, y: 10, width: 180, height: 130, ...tratto() }),
    el("rect", { x: 10, y: 100, width: 6, height: 30, fill: P }), el("rect", { x: 84, y: 10, width: 40, height: 6, fill: P }),
    el("rect", { x: 80, y: 24, width: 44, height: 18, ...tratto() }),
    ...[0, 1, 2].flatMap(c => [0, 1].map(r => el("rect", { x: 40 + c * 50, y: 60 + r * 38, width: 34, height: 20, ...tratto() })))]
};

/** Restituisce l'SVG del disegno richiesto, o null se il nome non esiste. */
export function disegno(nome, quote, gradi) {
  const f = DISEGNI[nome];
  if (!f) return null;
  const [vb, ...figli] = f(quote, gradi);
  return el("svg", { viewBox: vb, class: "disegno", role: "presentation", "aria-hidden": "true", focusable: "false" }, ...figli);
}

export const NOMI_DISEGNI = Object.keys(DISEGNI);
