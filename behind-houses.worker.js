// Works out what houses hide from a place, away from the main thread.
import { tileSize } from "./domain/grid.js";
import { hides, look, shrink, tableSize } from "./domain/behind-houses.js";
import { solidStep } from "./domain/solid-grid.js";

const side = tileSize / solidStep;
// Tables that the page has done with.
const spare = [];
let tiles, standing = [], solid, wholes = [], boxes = new Float32Array(0), size = 0, epoch = -1;

// Only houses that are in the picture can hide anything.
function build() {
  const at = standing.filter((key) => tiles.has(key)).map((key) => tiles.get(key));
  if (!at.length) return (solid = null);
  const column = Math.min(...at.map((t) => t.column)), row = Math.min(...at.map((t) => t.row));
  const width = (Math.max(...at.map((t) => t.column)) - column + 1) * side, height = (Math.max(...at.map((t) => t.row)) - row + 1) * side;
  const cells = new Uint8Array(width * height);
  for (const t of at) for (let j = 0; j < side; j++)
    cells.set(t.cells.subarray(j * side, (j + 1) * side), ((t.row - row) * side + j) * width + (t.column - column) * side);
  solid = { cells: shrink(cells, width, height), width, height, west: column * tileSize, north: row * tileSize };
}

self.onmessage = ({ data }) => {
  if (data.solids) {
    const cells = new Uint8Array(data.solids);
    tiles = new Map(data.tiles.map(({ key, column, row }, i) => [key, { column, row, cells: cells.subarray(i * side * side, (i + 1) * side * side) }]));
    return;
  }
  if (data.back) spare.push(data.back);
  if (data.epoch !== epoch) {
    epoch = data.epoch;
    wholes = [];
    size = 0;
  }
  if (data.standing) {
    standing = data.standing;
    build();
  }
  for (const thing of data.things) {
    const end = thing.first + thing.boxes.length / 6;
    if (end * 6 > boxes.length) {
      const more = new Float32Array(Math.max(end * 6, boxes.length * 2));
      more.set(boxes);
      boxes = more;
    }
    boxes.set(thing.boxes, thing.first * 6);
    wholes.push({ first: thing.first, end });
    size = Math.max(size, end);
  }
  const { x, top, z } = data, hidden = new Uint8Array(size), slopes = spare.pop() ?? new Float32Array(tableSize);
  if (solid) {
    look(solid, x, top, z, slopes);
    // The first box holds the whole thing, the others are its pieces.
    for (const { first, end } of wholes) {
      if (hides(slopes, x, top, z, boxes, first * 6)) hidden.fill(1, first, end);
      else {
        let left = end - first - 1 || 1;
        for (let i = first + 1; i < end; i++) if (hides(slopes, x, top, z, boxes, i * 6)) hidden[i] = 1, left--;
        hidden[first] = left ? 0 : 1;
      }
    }
  }
  else slopes.fill(-Infinity);
  self.postMessage({ epoch, turn: data.turn, x, top, z, hidden, slopes }, [hidden.buffer, slopes.buffer]);
};
