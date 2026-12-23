import { styles } from "./wall-layout.js";

// Which building traditions meet in each quarter, as an illustrative mix.
// Letters repeat to weight a style. Centres and radii in scene metres.
const letters = { c: "classic", e: "empire", j: "jugend", g: "granite", s: "stucco", f: "funkis", b: "brick", p: "panel", r: "ribbon", m: "modern", t: "timber" };
const quarters = [
  [749, 535, 300, "eeeeec"],       // Senate Square and the government quarter
  [1607, 835, 560, "jjjjgggjc"],   // Katajanokka
  [935, 190, 330, "jjgccejs"],     // Kruununhaka
  [-20, 1960, 420, "jjjjgjc"],     // Eira
  [555, 1700, 420, "jcjjgcs"],     // Ullanlinna
  [-164, 1480, 420, "jcsjcb"],     // Punavuori
  [330, 800, 480, "cccgjcs"],      // Esplanadi and the commercial centre
  [-441, 702, 420, "sfrscjb"],     // Kamppi
  [-773, -77, 640, "fsfsfjs"],     // Lower Töölö
  [-1160, -1079, 700, "fffsffs"],  // Upper Töölö
  [700, -1079, 620, "sjscsbf"],    // Kallio
  [1441, -1413, 380, "bsmrb"],     // Sörnäinen
  [-1326, 2100, 640, "mmmmp"],     // Jätkäsaari
  [2205, -1413, 560, "mmmmr"],     // Kalasatama
  [-1492, 1258, 480, "brmbm"],     // Ruoholahti
  [-773, 2704, 500, "mb"],         // Hernesaari
  [-496, -2637, 700, "prprm"],     // Pasila
  [998, -2192, 420, "ssbsf"],      // Vallila
  [2105, -3640, 480, "mbmp"],      // Arabianranta
  [-3263, 1814, 900, "fpfsbp"],    // Lauttasaari
];

export function quarterStyle(x, z, pick) {
  let best = 1.6, mix = "csfb";
  for (const [a, b, radius, text] of quarters) {
    const d = Math.hypot(x - a, z - b) / radius;
    if (d < best) { best = d; mix = text; }
  }
  return styles[letters[mix[Math.floor(pick * mix.length) % mix.length]]];
}

// Painted render in Helsinki, by tradition.
const render = [
  [.86, .74, .50], [.88, .80, .63], [.83, .66, .47], [.80, .60, .48], [.78, .71, .60], [.86, .82, .74],
  [.84, .82, .77], [.79, .80, .72], [.76, .79, .81], [.82, .53, .42], [.92, .89, .82], [.80, .68, .60],
  [.90, .77, .58], [.84, .62, .40], [.88, .72, .66], [.93, .85, .68],
];
const brick = [[.56, .29, .22], [.62, .36, .26], [.50, .27, .22], [.70, .52, .36]];
export const palettes = {
  empire: [[.93, .82, .55], [.94, .89, .76], [.90, .84, .70], [.87, .88, .84], [.92, .80, .62]],
  jugend: [[.78, .66, .46], [.63, .66, .53], [.80, .70, .57], [.72, .55, .43], [.85, .80, .68], [.70, .69, .63], [.83, .60, .44], [.58, .62, .60]],
  granite: [[.55, .50, .47], [.50, .49, .48], [.61, .53, .49], [.57, .55, .50]],
  funkis: [[.93, .91, .85], [.90, .86, .76], [.84, .85, .82], [.88, .79, .66], [.80, .82, .84], [.92, .85, .72], [.86, .74, .62]],
  brick,
  factory: brick,
  panel: [[.76, .75, .72], [.82, .80, .75], [.70, .71, .71], [.80, .74, .66], [.86, .85, .82]],
  ribbon: [[.80, .80, .78], [.72, .73, .74], [.84, .81, .75]],
  glass: [[.42, .45, .47], [.36, .40, .43], [.50, .50, .48]],
  timber: [[.60, .24, .18], [.90, .87, .78], [.86, .73, .44], [.56, .63, .55], [.52, .60, .68], [.93, .91, .86], [.74, .60, .42]],
  modern: [[.90, .89, .86], [.42, .40, .39], [.58, .32, .25], [.74, .56, .40], [.80, .78, .73], [.34, .36, .38], [.66, .44, .33], [.86, .76, .58]],
};
const names = Object.keys(styles);
export const paintsOf = (style) => palettes[names[style]] ?? render;

// Building register families, in the order of building-style.js.
const built = [
  () => styles.stucco,
  (s) => s < .62 ? styles.funkis : styles.modern,
  () => styles.brick,
  () => styles.panel,
  () => styles.timber,
  (s, h) => h > 14 && s > .6 ? styles.glass : styles.ribbon,
  (s) => s < .6 ? styles.jugend : styles.classic,
  () => styles.factory,
  () => styles.modern,
];
// A mapped footprint has a register entry or nothing at all.
export function registered(family, tone, height) {
  const style = built[family](tone, height), set = paintsOf(style);
  return { style, color: set[Math.floor(tone * 7.31 * set.length) % set.length] };
}
