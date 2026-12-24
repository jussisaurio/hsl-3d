// The mesh writer stores face depth in the fractional part of the skin
// finish. Keep the integer tags stable for packed cabin geometry.
export const headFinish = { skin: 22, fallback: 23, hair: 24, ear: 25 };
export const faceDepthOrigin = headFinish.skin + 0.25;

// Street joints control motion and pigmentation. The same geometry in a
// cabin uses baked colours and swaps only facial detail for a loaded photo.
// The hairline by its angle from the middle of the forehead, in degrees and
// millimetres: a high forehead with temples, sideburns ahead of the ears and a
// nape. Both sides are alike.
export const meridians = [0, 5, 10, 15, 23, 32, 44, 58, 74, 90, 116, 146, 180];
const hairline = [1728, 1729, 1731, 1733, 1734, 1732, 1723, 1698, 1645, 1634, 1609, 1590, 1584];
export function hairlineAt(angle) {
  const off = Math.min(angle, 360 - angle), k = Math.max(1, meridians.findIndex((m) => m >= off));
  return hairline[k - 1] + ((hairline[k] - hairline[k - 1]) * (off - meridians[k - 1])) / (meridians[k] - meridians[k - 1]);
}
// A step up from the line leads this much away from it: all of the step where
// the line runs level, a small part of it where it climbs at the temple.
export function hairLean(angle) {
  const climb = (hairlineAt((angle + 7) % 360) - hairlineAt((angle + 353) % 360)) / ((14 * Math.PI) / 180) / 85;
  return 1 / Math.hypot(1, climb);
}

// Long hair hangs as a curtain of so many columns. Its rows are given as shares
// of the way from the hairline to the crown, for the layers of strands that the
// same grid forms on short hair, and as height, half-width, depth behind the
// ear and unevenness of the curtain, in metres.
export const curtainColumns = 21;
export const curtainRows = [0, 0.08, 0.2, 0.38, 0.6, 0.84, 1];
export const curtainShape = [
  [1.466, 0.086, 0.119, 1], [1.503, 0.092, 0.119, 1], [1.552, 0.092, 0.109, 0.8], [1.61, 0.09, 0.102, 0.5],
  [1.668, 0.09, 0.098, 0.25], [1.722, 0.085, 0.091, 0.06], [1.752, 0.07, 0.074, 0],
];
export const curtainLean = Array.from({ length: curtainColumns }, (_, c) => hairLean((c * 18) % 360));
// Sheets: 0 outside, 1 inside, 2 and 3 their copies where the ends are closed.
export const curtainCode = (sheet, row, column) => 1 + column + curtainColumns * (row + curtainRows.length * sheet);

// Where the shader (curtainAt in pedestrian-shader.js) hangs such a point.
export function curtainPoint(code) {
  const size = curtainColumns * curtainRows.length, sheet = Math.floor((code - 1) / size), cell = (code - 1) % size;
  const [y, wide, deep, uneven] = curtainShape[Math.floor(cell / curtainColumns)], column = cell % curtainColumns;
  const i = sheet === 1 ? curtainColumns - 1 - column : column, a = 1.02 + 0.21215 * i, r = 1 + uneven * 0.05 * Math.sin(i * 2.4);
  const inner = sheet % 2 ? [0.89, 0.87] : [1, 1];
  return [r * wide * Math.sin(a) * inner[0], y + uneven * (0.009 * Math.cos(i * 1.75) + 0.005 * Math.sin(i)),
    (0.006 + r * (deep + 0.006) * Math.cos(a)) * inner[1]];
}

export const headParts = {
  scalp: { joint: 1, finish: headFinish.skin, cap: true },
  ear: { joint: 1, finish: headFinish.ear, cap: true },
  hair: { joint: 2, finish: headFinish.hair, colour: "#523e34", cap: true },
  shadow: { joint: 11, finish: headFinish.fallback, colour: "#21191a" },
  brow: { joint: 12, finish: headFinish.fallback, colour: "#3a2a27" },
  lip: { joint: 13, finish: headFinish.fallback, colour: "#985b51" },
  eye: { joint: 14, finish: headFinish.fallback, colour: "#dbcbaf" },
  locks: { joint: 15 },
  cuff: { joint: 16 },
  glasses: { joint: 17 },
  tail: { joint: 19 },
};
