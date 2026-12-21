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
const raw = new Float32Array(
  [
    [15, 12],
    [80, 12],
    [80, 20],
    [80, 20],
    [15, 20],
    [15, 12],
  ].flatMap(([x, z]) => [x, 0, z, z - 16, x - 15, stripCode(kind.road, 4)]),
);
const marked = markCrossings(raw, [
  [32, 16],
  [32.5, 16],
  [12, 16],
  [40, 14],
  [63, 16.3],
]);
assert.equal(marked.length, raw.length + 72);
assert.deepEqual(marked.slice(0, raw.length), raw);
const grid = sampleTile(
  0,
  0,
  (x, z) => Math.sin(x * 0.15) + Math.sin(z * 0.03),
);
const strip = drape(marked.subarray(raw.length), grid);
assert.ok(strip.length > 72);
for (let i = 0; i < strip.length; i += 6) {
  assert.equal(stripType(strip[i + 5]), kind.zebra);
  assert.equal(stripWidth(strip[i + 5]), 4);
  assert.ok(
    Math.abs(strip[i + 1] - localHeight(grid, strip[i], strip[i + 2]) - 0.018) <
      1e-5,
  );
}
const railway = raw.slice();
for (let i = 5; i < railway.length; i += 6) railway[i] = stripCode(kind.tram, 0.83);
assert.equal(markCrossings(railway, [[32, 16]]), railway);
console.log("Crossing footprint, rail exclusion and terrain draping passed");
