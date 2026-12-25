import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { extrude } from "../buildings.js";
import { shared } from "../wall-twins.js";

const wall = (ax, ay, bx, by, lo, hi) => {
  const d = Math.hypot(bx - ax, by - ay);
  return { a: { x: ax, y: ay }, b: { x: bx, y: by }, d, nx: (by - ay) / d, nz: (ax - bx) / d, lo, hi };
};
const round = (parts) => parts?.map((part) => part.map((v) => +v.toFixed(3)));

test("the shorter of two walls in one plane gives up what they share", () => {
  const long = wall(100, 50, 120, 50, 0, 6), short = wall(115, 50, 125, 50, 0, 9);
  assert.deepEqual(shared([short, long]).map(round), [[[5, 10, 0, 9], [0, 5, 6, 9]], undefined]);
  // Inside the longer one nothing is left of it.
  assert.deepEqual(shared([long, wall(104, 50.01, 108, 50.01, 1, 5)]).map(round), [undefined, []]);
});
test("walls that only stand near each other stay whole", () => {
  const long = wall(100, 50, 120, 50, 0, 6);
  for (const other of [
    wall(105, 50.05, 110, 50.05, 0, 6), // before it
    wall(110, 50, 105, 50, 0, 6), // facing the other way
    wall(120, 50, 125, 50, 0, 6), // beside it
    wall(105, 50, 110, 50, 6, 9), // above it
    wall(105, 50, 105, 55, 0, 6), // across it
  ]) assert.deepEqual(shared([long, other]), [undefined, undefined]);
});
test("no slant loses a wall or keeps it twice", () => {
  for (let k = 0; k < 40; k++) {
    const turn = k * 0.157, c = Math.cos(turn), s = Math.sin(turn), at = (t) => [470 + c * t, 30 + s * t];
    const parts = shared([wall(...at(0), ...at(30), 0, 5), wall(...at(12), ...at(17), 0, 8)]);
    assert.deepEqual(parts.map(round), [undefined, [[0, 5, 5, 8]]], "turn " + k);
  }
});
test("a tile of the city keeps hardly any wall twice", () => {
  const key = "9327-4739", layer = new VectorTile(new PbfReader(readFileSync(`public/tiles/${key}.pbf`))).layers.building;
  const { xyz, normals } = extrude(layer, key), spans = [];
  for (let v = 0; v < xyz.length / 3; v += 3) {
    if (normals[3 * v + 1]) continue;
    // Two triangles are one span, unless they belong to a gable.
    const p = (i) => xyz.subarray(3 * (v + i), 3 * (v + i) + 3), [a, b, c, , e] = [0, 1, 2, 3, 4].map(p);
    if (!e.length || a[0] !== b[0] || a[2] !== b[2] || c[0] !== e[0] || c[2] !== e[2] || a[1] !== e[1] || b[1] !== c[1]) continue;
    spans.push(wall(a[0], a[2], c[0], c[2], a[1], b[1]));
    v += 3;
  }
  assert(spans.length > 1000, spans.length + " spans");
  const twice = shared(spans).reduce((sum, parts, i) => {
    const { d, lo, hi } = spans[i];
    return parts ? sum + d * (hi - lo) - parts.reduce((left, [from, to, low, high]) => left + (to - from) * (high - low), 0) : sum;
  }, 0);
  // Rounding leaves strips of a few millimetres. It was 1450 before.
  assert(twice < 5, twice + " square metres");
});
