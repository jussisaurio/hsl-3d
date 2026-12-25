// What the aerial photographs show on ground that the map does not name.
// Cells of five metres, row by row, as runs of one kind: a letter for each
// stretch of up to 21 cells. Unseen stands for no photograph and is not stored.
export const soil = Object.freeze({ hard: 0, lawn: 1, sand: 2, setts: 3, unseen: 4 });
export const soilSide = 224;
const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_" + "!#$%&()*+,./:;<=>?@~", longest = 21;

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
