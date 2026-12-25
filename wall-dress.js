import { styles } from "./wall-layout.js";
import { facade } from "./building-style.js";
import { paintOf, paints, rendered } from "./house-paint.js";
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
// and the quarter which manner was built there at that time. Its paint tells
// stone from render and bare brick from rendered brick.
export function houseStyle({ family, variation }, x, z, height, pick, look) {
  const mix = quarterMix(x, z), old = /[cejg]/.test(mix);
  const among = (set, rest) => deal([...mix].filter((c) => set.includes(c)).join("") || rest, pick);
  let name;
  switch (family) {
    case facade.ornate: name = height < 13 ? among("ec", "ec") : variation === 0 ? "granite" : among("cej", "jjc"); break;
    case facade.classic: name = deal(old ? "sscsc" : "ssc", pick); break;
    case facade.plaster: name = !old && mix.includes("m") ? "modern" : deal("fffs", pick); break;
    case facade.brick: name = variation >= rendered ? among("cejsf", "sf") : "brick"; break;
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

// Paints for a wall without a mapped house, by its style.
const like = { classic: facade.classic, empire: facade.ornate, jugend: facade.ornate, granite: facade.ornate, stucco: facade.classic, funkis: facade.plaster,
  brick: facade.brick, factory: facade.factory, panel: facade.concrete, ribbon: facade.glazed, glass: facade.glazed, timber: facade.timber, modern: facade.modernBrick };
const names = Object.keys(styles);
export const paintsOf = (style) => paints[like[names[style]] ?? facade.classic];
export const houseColor = (finish, seed) => weathered(paintOf(finish), seed);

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
  const coat = { family: finish.family, variation: finish.variation ?? Math.floor(tone * paints[finish.family].length) };
  return { style: houseStyle(coat, x, z, height, frac(tone * 13.7)), color: houseColor(coat, tone), kind };
}
const frac = (x) => x - Math.floor(x);
// Two houses of one paint were never painted in the same year.
export const weathered = (color, seed) => color.map((c) => c * (0.94 + 0.1 * frac(seed * 53.7)));
