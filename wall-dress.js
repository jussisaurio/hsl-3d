import { styles } from "./wall-layout.js";
import { facade } from "./building-style.js";
import { uses } from "./building-kind.js";
import { kindPaints } from "./wall-kinds.js";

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

function quarterMix(x, z) {
  let best = 1.6, mix = "csfb";
  for (const [a, b, radius, text] of quarters) {
    const d = Math.hypot(x - a, z - b) / radius;
    if (d < best) { best = d; mix = text; }
  }
  return mix;
}
const deal = (mix, pick) => letters[mix[Math.floor(pick * mix.length) % mix.length]];
export const quarterStyle = (x, z, pick) => styles[deal(quarterMix(x, z), pick)];

// The tradition of one house. The register knows its age, material and use,
// and the quarter which manner was built there at that time. A photograph,
// where there is one, tells red brick from rendered brick, which the register
// calls by the same name, and curtain walls from other offices.
export function houseStyle(finish, x, z, height, pick, look) {
  const mix = quarterMix(x, z), old = /[cejg]/.test(mix), red = look && look.warmth > 0.42 && look.level < 0.6;
  const among = (set, rest) => deal([...mix].filter((c) => set.includes(c)).join("") || rest, pick);
  let name;
  switch (finish.family) {
    case facade.ornate: name = height < 13 ? among("ec", "ec") : among("cejg", "jjc"); break;
    case facade.classic: name = deal(old ? "sscsc" : "ssc", pick); break;
    case facade.plaster: name = !old && mix.includes("m") ? "modern" : deal("fffs", pick); break;
    case facade.brick: name = red || !look ? "brick" : among("cejgsfb", "sf"); break;
    case facade.concrete: name = deal(old ? "prp" : "ppr", pick); break;
    case facade.timber: name = "timber"; break;
    case facade.glazed: name = look?.glazed && height > 9 ? "glass" : deal(height < 9 ? "p" : "rrp", pick); break;
    case facade.factory: name = "factory"; break;
    case facade.modernBrick: name = "modern"; break;
  }
  // Outbuildings carry no street architecture.
  if (height < 7.5 && ["classic", "jugend", "granite"].includes(name)) name = "stucco";
  return styles[name];
}

// Painted render in Helsinki, by tradition: ochre, cream, sand and warm grey,
// with a red or a sage house here and there.
const render = [
  [.85, .67, .40], [.88, .74, .50], [.90, .83, .68], [.92, .87, .74], [.87, .79, .62], [.80, .70, .55],
  [.76, .66, .52], [.73, .69, .62], [.74, .62, .46], [.85, .81, .73], [.78, .55, .42], [.80, .64, .52],
  [.89, .77, .56], [.82, .62, .38], [.69, .67, .55], [.91, .82, .63],
];
const brick = [[.58, .33, .25], [.64, .40, .29], [.52, .29, .23], [.72, .55, .38], [.55, .35, .28]];
export const palettes = {
  empire: [[.92, .79, .51], [.93, .86, .69], [.90, .82, .64], [.88, .84, .74], [.90, .74, .46]],
  jugend: [[.76, .64, .45], [.70, .66, .54], [.79, .69, .55], [.71, .54, .41], [.84, .78, .64], [.69, .65, .57], [.82, .62, .42], [.66, .58, .46]],
  granite: [[.56, .52, .48], [.52, .50, .47], [.62, .53, .47], [.58, .55, .49]],
  funkis: [[.92, .88, .77], [.89, .83, .70], [.85, .80, .70], [.87, .76, .58], [.80, .76, .67], [.91, .83, .66], [.83, .70, .54]],
  brick,
  factory: brick,
  panel: [[.77, .74, .68], [.82, .78, .69], [.71, .69, .64], [.79, .72, .62], [.85, .82, .75]],
  ribbon: [[.80, .77, .71], [.72, .70, .66], [.83, .79, .70], [.62, .60, .56]],
  glass: [[.42, .45, .47], [.38, .40, .42], [.50, .50, .48]],
  timber: [[.60, .26, .19], [.90, .86, .76], [.86, .72, .43], [.60, .63, .53], [.66, .62, .53], [.92, .89, .81], [.74, .60, .42]],
  modern: [[.90, .87, .80], [.42, .40, .38], [.58, .34, .26], [.74, .56, .40], [.80, .76, .69], [.38, .37, .36], [.66, .45, .34], [.86, .76, .58]],
};
const names = Object.keys(styles);
export const paintsOf = (style) => palettes[names[style]] ?? render;

// A building of one kind has one front and one paint, wherever it is drawn. The
// bake has already looked at its photographs.
const kindNames = Object.keys(uses);
export function kindDress(kind) {
  const name = kindNames[kind.use], set = kindPaints(kind);
  return { style: styles[name === "works" ? "factory" : name], color: weathered(set[Math.floor(kind.tone * set.length)], kind.tone) };
}

// A mapped house has a register entry or nothing at all.
export function registered(finish, tone, height, x, z, kind) {
  if (kind?.one) return { ...kindDress(kind), kind };
  const style = houseStyle(finish, x, z, height, frac(tone * 13.7)), set = paintsOf(style);
  return { style, color: weathered(set[Math.floor(tone * 7.31 * set.length) % set.length], tone), kind };
}
const frac = (x) => x - Math.floor(x);
// Two houses of one paint were never painted in the same year.
export const weathered = (color, seed) => color.map((c) => c * (0.94 + 0.1 * frac(seed * 53.7)));
