import { strip as kind, stripCode, stripType, stripWidth } from "../domain/street-strips.js";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { markCrossings } from "../crossings.js";
import { drape, sampleTile, localHeight } from "../surface.js";

const data = JSON.parse(await readFile("public/crossings.json"));
assert.ok(data["9327-4742"].length > 300);
for (const rows of Object.values(data))
  for (const point of rows)
    assert.ok(
      point.length === 2 &&
        point.every((n) => Number.isFinite(n) && n >= -8 && n <= 1224),
    );
// A street along x with its pavements.
const lying = (type, low, high) => [[15, low], [80, low], [80, high], [80, high], [15, high], [15, low]]
  .flatMap(([x, z]) => [x, 0, z, z - 16, x - 15, stripCode(type, 4)]);
const raw = new Float32Array([...lying(kind.pavement, 10.7, 12), ...lying(kind.pavement, 20, 21.3), ...lying(kind.road, 12, 20)]);
const marked = markCrossings(raw, [
  [32, 16],
  [32.5, 16],
  [12, 16],
  [40, 14],
  [63, 16.3],
]);
// Two crossings, each with a lowered kerb at both ends of its stripes.
assert.equal(marked.length, raw.length + 2 * 3 * 36);
assert.deepEqual(marked.slice(0, raw.length), raw);
const grid = sampleTile(
  0,
  0,
  (x, z) => Math.sin(x * 0.15) + Math.sin(z * 0.03),
);
const kerbs = [];
for (let i = raw.length; i < marked.length; i += 6)
  if (stripType(marked[i + 5]) === kind.tactile) kerbs.push(marked.subarray(i, i + 6));
assert.equal(kerbs.length, 24);
for (const [, , z, side] of kerbs) {
  assert.ok(Math.abs(side) > 3.7 && Math.abs(side) < 5.1);
  assert.ok(Math.abs(z - 16 - side) < 1e-5);
}
const strip = drape(marked.subarray(raw.length, raw.length + 36), grid);
assert.ok(strip.length > 36);
for (let i = 0; i < strip.length; i += 6) {
  assert.equal(stripType(strip[i + 5]), kind.zebra);
  assert.equal(stripWidth(strip[i + 5]), 4);
  assert.ok(
    Math.abs(strip[i + 1] - localHeight(grid, strip[i], strip[i + 2]) - 0.018) <
      1e-5,
  );
}
// Where no pavement is drawn, no lowered kerb lies on the asphalt.
const bare = new Float32Array(lying(kind.road, 12, 20));
assert.equal(markCrossings(bare, [[32, 16]]).length, bare.length + 36);
const railway = bare.slice();
for (let i = 5; i < railway.length; i += 6) railway[i] = stripCode(kind.tram, 0.83);
assert.equal(markCrossings(railway, [[32, 16]]), railway);
console.log("Crossing footprint, rail exclusion and terrain draping passed");
