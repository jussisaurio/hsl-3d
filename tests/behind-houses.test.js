import assert from "node:assert/strict";
import test from "node:test";
import { hides, look, reach, shrink } from "../domain/behind-houses.js";
import { openUp, solidStep } from "../domain/solid-grid.js";

const random = (() => { let s = 11; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
const side = 160, extent = side * solidStep;
// A town of blocks, some with a yard, without anything at the edge.
function town() {
  const cells = new Uint8Array(side * side);
  for (let n = 0; n < 130; n++) {
    const i = 2 + Math.floor(random() * (side - 24)), j = 2 + Math.floor(random() * (side - 24)), w = 2 + Math.floor(random() * 20), d = 2 + Math.floor(random() * 20), h = 5 + Math.floor(random() * 30);
    for (let v = j; v < j + d; v++) for (let u = i; u < i + w; u++) cells[v * side + u] = w > 10 && d > 10 && u > i + 3 && u < i + w - 4 && v > j + 3 && v < j + d - 4 ? 0 : h;
  }
  return cells;
}
// Whether a line of sight meets a solid square of the whole, unshrunk town.
function blocked(cells, [ax, ay, az], [bx, by, bz]) {
  const n = Math.ceil(Math.hypot(bx - ax, bz - az) / 0.25);
  for (let k = 0; k <= n; k++) {
    const t = k / n, i = Math.floor((ax + t * (bx - ax)) / solidStep), j = Math.floor((az + t * (bz - az)) / solidStep);
    if (i >= 0 && j >= 0 && i < side && j < side && cells[j * side + i] > ay + t * (by - ay)) return true;
  }
  return false;
}

test("whatever is called hidden is hidden from every eye around the point", () => {
  let hidden = 0, asked = 0;
  for (let n = 0; n < 12; n++) {
    const cells = town(), solid = { cells: shrink(cells, side, side), width: side, height: side, west: 0, north: 0 };
    let x, z;
    do { x = extent * random(); z = extent * random(); } while (cells[Math.floor(z / solidStep) * side + Math.floor(x / solidStep)]);
    const top = 1.5 + 25 * random() ** 3, slopes = look(solid, x, top, z);
    for (let k = 0; k < 400; k++) {
      const size = 1 + 60 * random() ** 3, u = extent * random(), w = extent * random(), y = 30 * random() ** 2, box = [u, 0, w, u + size * random(), y, w + size * random()];
      asked++;
      if (!hides(slopes, x, top, z, box)) continue;
      hidden++;
      for (let t = 0; t < 60; t++) {
        const a = 2 * Math.PI * random(), r = reach * Math.sqrt(random()), eye = [x + r * Math.sin(a), top - 1.4 * random(), z + r * Math.cos(a)];
        const p = t < 8 ? [box[t & 1 ? 0 : 3], t & 2 ? y : 0, box[t & 4 ? 2 : 5]] : [u + random() * (box[3] - u), y * random(), w + random() * (box[5] - w)];
        assert(blocked(cells, eye, p), `town ${n}, box ${box}, eye ${eye}, point ${p}`);
      }
    }
  }
  assert(hidden > 0.3 * asked, `${hidden} of ${asked}`);
});

test("nothing is hidden for an eye in a house or outside the map, nor around the eye", () => {
  const cells = town(), solid = { cells: shrink(cells, side, side), width: side, height: side, west: 0, north: 0 };
  const at = solid.cells.findIndex((h) => h > 0), box = [extent - 20, 0, extent - 20, extent - 10, 3, extent - 10];
  assert(!hides(look(solid, (at % side + 0.5) * solidStep, 2, (Math.floor(at / side) + 0.5) * solidStep), 0, 2, 0, box));
  assert(!hides(look(solid, -50, 2, -50), -50, 2, -50, box));
  const x = 2, z = 2, slopes = look(solid, x, 2, z);
  assert(!hides(slopes, x, 2, z, [-5, 0, -5, 5, 3, 5]));
  assert(!hides(slopes, x, 2, z, [-900, 0, -900, 900, 0, 900]));
});

test("a hall that one looks into is open with every square it touches", () => {
  const cells = openUp(new Uint8Array(36).fill(20), 6, 100, 200, [[105, 111, 208, 209]]);
  assert.deepEqual([...cells].flatMap((h, i) => h ? [] : [i]), [13, 14]);
});
