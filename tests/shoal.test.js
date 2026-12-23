import { test } from "node:test";
import assert from "node:assert/strict";
import { shoreDistance } from "../shoal.js";

const n = 288;
function chart(wet) {
  const pixels = new Uint8ClampedArray(n * n * 4);
  for (let j = 0; j < n; j++)
    for (let i = 0; i < n; i++) pixels[4 * (j * n + i) + 3] = 255 * wet(i, j);
  return shoreDistance(pixels);
}
test("distance grows evenly away from a straight coast", () => {
  const far = chart((i) => (i > 140 ? 1 : 0));
  for (let i = 141; i < 200; i++) assert(Math.abs(far[100 * n + i] - (i - 140 - 0.5)) < 0.01);
  assert(far[100 * n + 120] <= 0);
});
test("diagonal distance stays close to Euclidean", () => {
  const far = chart((i, j) => (i === 140 && j === 140 ? 0 : 1));
  for (const [x, y] of [[30, 0], [30, 12], [30, 30], [-20, 41]]) {
    const d = far[(140 + y) * n + 140 + x] + 0.5;
    assert(Math.abs(d / Math.hypot(x, y) - 1) < 0.1, `${x},${y}: ${d}`);
  }
});
test("the unknown margin around a tile is not land", () => {
  // Nothing is drawn past the tile's buffer, but the sea carries on there.
  const far = chart((i, j) => (i > 11 && j > 11 && i < 276 && j < 276 ? 1 : 0));
  assert(far[150 * n + 16] > 100);
});
