import test from "node:test";
import assert from "node:assert/strict";
import { roadWidths, strip, stripCode, stripType, stripWidth, tracks, vertexStride } from "../domain/street-strips.js";
import { roadMesh } from "../tile-bounds.js";
import { sampleTile } from "../surface.js";

const band = (kind, half, z) => {
  const code = stripCode(kind, half);
  return [[100, -1], [340, -1], [340, 1], [340, 1], [100, 1], [100, -1]]
    .flatMap(([x, s]) => [x, 0.012, z + s * half, s * half, x - 100, code]);
};
const grid = sampleTile(0, 0, (x) => 4 + x / 200);
const flat = (x, z) => 4 + x / 200;
const kinds = (road, index) => new Set(Array.from(index, (i) => road[i * vertexStride + 5]));

test("views from the air keep tracks and the marks of large roads, and nothing else", () => {
  const strips = new Float32Array([
    ...band(strip.railway, tracks.railway.halfWidth, 200), ...band(strip.terminal, tracks.railway.halfWidth, 210),
    ...band(strip.road, roadWidths.primary / 2, 300), ...band(strip.road, roadWidths.minor / 2, 400),
    ...band(strip.road, roadWidths.service / 2, 500), ...band(strip.pavement, 6, 300), ...band(strip.tram, 1.62, 600),
    ...band(strip.junction, 6, 300), ...band(strip.zebra, 2, 300),
  ]);
  const { road, index, lines } = roadMesh(strips, grid, flat);
  const kept = [...kinds(road, lines)].map((code) => [stripType(code), stripWidth(code)]);
  assert.deepEqual(kept.sort((a, b) => a[0] - b[0] || a[1] - b[1]),
    [[strip.road, 6], [strip.railway, 1.55], [strip.terminal, 1.55]]);
  // Whole triangles of the strips, in their order.
  assert.equal(lines.length % 3, 0);
  const whole = new Set();
  for (let i = 0; i < index.length; i += 3) whole.add(index.slice(i, i + 3).join());
  for (let i = 0; i < lines.length; i += 3) assert(whole.has(lines.slice(i, i + 3).join()));
  assert.equal(lines.constructor, index.constructor);
});

test("a tile without tracks or large roads sends an empty list", () => {
  const { lines } = roadMesh(new Float32Array(band(strip.road, 3.5, 300)), grid, flat);
  assert.equal(lines.length, 0);
});
