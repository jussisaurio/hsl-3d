import { stopCard } from "./presentation/stop-card.js";
const { width: stride, displayStart } = stopCard;
const inset = 5;
// Five columns per character, low bit at the top. Leave three rows
// above the capitals for the dots, ring and acute accent.
const glyphs = {
  A: [126, 9, 9, 9, 126],
  B: [127, 73, 73, 73, 54],
  C: [62, 65, 65, 65, 34],
  D: [127, 65, 65, 34, 28],
  E: [127, 73, 73, 73, 65],
  F: [127, 9, 9, 9, 1],
  G: [62, 65, 73, 73, 122],
  H: [127, 8, 8, 8, 127],
  I: [65, 127, 65],
  J: [32, 64, 65, 63, 1],
  K: [127, 8, 20, 34, 65],
  L: [127, 64, 64, 64, 64],
  M: [127, 2, 12, 2, 127],
  N: [127, 4, 8, 16, 127],
  O: [62, 65, 65, 65, 62],
  P: [127, 9, 9, 9, 6],
  Q: [62, 65, 81, 33, 94],
  R: [127, 9, 25, 41, 70],
  S: [38, 73, 73, 73, 50],
  T: [1, 1, 127, 1, 1],
  U: [63, 64, 64, 64, 63],
  V: [31, 32, 64, 32, 31],
  W: [63, 64, 56, 64, 63],
  X: [99, 20, 8, 20, 99],
  Y: [3, 4, 120, 4, 3],
  Z: [97, 81, 73, 69, 67],
  0: [62, 81, 73, 69, 62],
  1: [0, 66, 127, 64, 0],
  2: [98, 81, 73, 73, 70],
  3: [34, 65, 73, 73, 54],
  4: [24, 20, 18, 127, 16],
  5: [39, 69, 69, 69, 57],
  6: [60, 74, 73, 73, 48],
  7: [1, 113, 9, 5, 3],
  8: [54, 73, 73, 73, 54],
  9: [6, 73, 73, 41, 30],
  " ": [0, 0, 0],
  "-": [8, 8, 8, 8],
  "(": [28, 34, 65],
  ")": [65, 34, 28],
  "/": [32, 16, 8, 4, 2],
  ".": [96, 96],
  ",": [64, 32],
  "´": [2, 1],
  ":": [36, 36],
  "?": [2, 1, 81, 9, 6],
};
const accentRows = 3;
for (const columns of Object.values(glyphs))
  for (let i = 0; i < columns.length; i++) columns[i] <<= accentRows;
for (const [letter, base, marks] of [
  ["Ä", "A", [0, 2, 0, 2, 0]],
  ["Ö", "O", [0, 2, 0, 2, 0]],
  ["Å", "A", [0, 2, 5, 2, 0]],
  ["É", "E", [0, 0, 2, 1, 0]],
])
  glyphs[letter] = glyphs[base].map((bits, i) => bits | marks[i]);

export function panelWidth(text) {
  let width = -1;
  for (let i = 0; i < text.length; i++)
    width += (glyphs[text[i]] ?? glyphs["?"]).length + 1;
  return width;
}

export function supported(text) {
  return [...text.toUpperCase()].every((c) => glyphs[c]);
}

// Raster straight into the lower half of the label. The shader supplies
// amber light and the regular texture mip chain filters distant lettering.
function panel(words, text, top, scale) {
  text = text.toUpperCase();
  const pitch = Math.min(scale, (stride - 2 * inset) / panelWidth(text));
  let u = 0;
  for (let i = 0; i < text.length; i++) {
    const cols = glyphs[text[i]] ?? glyphs["?"];
    for (let j = 0; j < cols.length; j++, u++) {
      const x = Math.round(u * pitch);
      const n = Math.max(1, Math.round((u + 1) * pitch) - x);
      for (
        let bits = cols[j], p = (displayStart + top) * stride + inset + x;
        bits;
        bits >>= 1, p += stride * scale
      ) {
        if (!(bits & 1)) continue;
        for (let y = 0; y < scale; y++) {
          const k = p + stride * y;
          words[k] = 0xffffffff;
          if (n > 1) words[k + 1] = 0xffededed;
          if (n > 2) words[k + 2] = 0xffbdbdbd;
        }
      }
    }
    u++;
  }
}

export function splitRoutes(routes) {
  if (routes.length <= 17) return -1;
  const mid = routes.length / 2;
  const a = routes.lastIndexOf(" ", mid);
  const b = routes.indexOf(" ", mid);
  return a < 0 || (b >= 0 && b - mid < mid - a) ? b : a;
}

export function paintPanel(words, name, routes) {
  panel(words, name, 6, 2);
  const split = splitRoutes(routes);
  if (split < 0) panel(words, routes, 24, 3);
  else {
    panel(words, routes.slice(0, split), 21, 2);
    panel(words, routes.slice(split + 1), 36, 2);
  }
}

// Keep the full seven-row glyph body on screen. Only reserve extra rows
// when the actual line contains diacritics above the normal baseline.
export function paintDepartures(words, lines) {
  words.fill(0xff000000, displayStart * stride);
  const { firstRow, endRow } = stopCard.display;
  const rows = 2;
  const pitch = (endRow - firstRow) / rows;
  for (let i = 0; i < Math.min(rows, lines.length); i++) {
    const text = lines[i].toUpperCase();
    let marks = false;
    for (const char of text) {
      if (glyphs[char]?.some((bits) => bits & ((1 << accentRows) - 1))) {
        marks = true;
        break;
      }
    }
    const height = 7 + (marks ? accentRows : 0);
    const scale = Math.min(3, Math.floor((pitch - 2) / height));
    const top = firstRow + Math.floor(i * pitch + (pitch - height * scale) / 2);
    panel(
      words,
      text,
      top - displayStart - (marks ? 0 : accentRows * scale),
      scale,
    );
  }
}
