import { tileSize } from "./grid.js";

// What the aerial photographs show on ground that the map does not name.
// Cells of four metres, row by row, as runs of one kind: a letter for each
// stretch of up to 16 cells. Deep shade stays unseen.
export const soil = Object.freeze({ hard: 0, lawn: 1, sand: 2, unseen: 3 });
export const soilSide = tileSize / 4;
const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_", longest = 16;

export function packSoil(cells) {
  let text = "";
  for (let i = 0; i < cells.length;) {
    let run = 1;
    while (run < longest && cells[i + run] === cells[i]) run++;
    text += letters[cells[i] * longest + run - 1];
    i += run;
  }
  return text;
}

export function unpackSoil(text) {
  const cells = new Uint8Array(soilSide * soilSide);
  let at = 0;
  for (const letter of text) {
    const code = letters.indexOf(letter), run = (code % longest) + 1;
    cells.fill(Math.floor(code / longest), at, (at += run));
  }
  if (at !== cells.length) throw Error("Mismatched soil");
  return cells;
}
