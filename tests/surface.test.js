import { strip, stripCode } from "../domain/street-strips.js";
import {
  sampleTile,
  localHeight,
  surfaceHeight,
  drape,
  span,
} from "../surface.js";
import assert from "node:assert/strict";
const height = (x, z) => 8 + 5 * Math.sin(x / 16) * Math.cos(z / 17);
const grid = sampleTile(0, 0, height),
  west = sampleTile(-1, 0, height);
for (let z = 0; z <= span; z += 0.75) {
  assert.equal(localHeight(grid, 0, z), localHeight(west, span, z));
  assert.ok(
    Math.abs(
      localHeight(grid, z, z * 0.8) - surfaceHeight(height, z, z * 0.8),
    ) < 0.00001,
  );
}
const lane = (x, z) => [x, 0, z, z, x, stripCode(strip.road, 4)];
const a = lane(5, 10),
  b = lane(321, 10),
  c = lane(321, 22),
  d = lane(5, 22);
const result = drape(
  new Float32Array([...a, ...b, ...c, ...c, ...d, ...a]),
  grid,
);
let area = 0;
for (let i = 0; i < result.length; i += 18) {
  const x = (result[i] + result[i + 6] + result[i + 12]) / 3;
  const z = (result[i + 2] + result[i + 8] + result[i + 14]) / 3;
  const y = (result[i + 1] + result[i + 7] + result[i + 13]) / 3;
  assert.ok(Math.abs(y - localHeight(grid, x, z) - 0.018) < 0.0001);
  area +=
    Math.abs(
      (result[i + 6] - result[i]) * (result[i + 14] - result[i + 2]) -
        (result[i + 12] - result[i]) * (result[i + 8] - result[i + 2]),
    ) / 2;
}
assert.ok(Math.abs(area - 316 * 12) < 0.001);

// Tile workers send the same backing store back after each job. Fill the
// whole grid even when the previous tile was on the other side of the city.
let reusable;
for (let x = -4; x < 4; x++) {
  for (let z = -3; z < 4; z++) {
    const next = sampleTile(x, z, height, reusable);
    if (reusable) assert.equal(next, reusable);
    const sent = structuredClone(next, { transfer: [next.buffer] });
    assert.equal(next.byteLength, 0);
    reusable = structuredClone(sent, { transfer: [sent.buffer] });
    assert.equal(sent.byteLength, 0);
    assert.deepEqual(reusable, sampleTile(x, z, height));
  }
}
