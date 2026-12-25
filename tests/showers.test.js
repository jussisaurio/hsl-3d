import test from "node:test";
import assert from "node:assert/strict";
import { cameraCell, worldX, worldZ } from "../radar-cell.mjs";
import { findShowers, previewShower, rateIn } from "../showers.mjs";

const grid = (squares) => {
  const values = new Uint16Array(128 * 128);
  for (const [cell, code] of squares) values[cell] = code;
  return { time: 0, values };
};
const home = cameraCell(1000, 1000);
const block = (cell, wide, tall, code) => Array.from({ length: wide * tall }, (_, i) => [cell + (i % wide) + 128 * Math.floor(i / wide), code]);

test("a shower on the radar keeps its place, size and strength", () => {
  const [shower, ...others] = findShowers(grid(block(home + 4 * 128, 3, 3, 240)), 1000, 1000);
  assert.equal(others.length, 0);
  const cell = home + 5 * 128 + 1;
  assert.ok(Math.abs(shower.x - worldX((cell % 128) + .5)) < 1 && Math.abs(shower.z - worldZ(Math.floor(cell / 128) + .5)) < 1);
  assert.ok(shower.radius > 1200 && shower.radius < 1700, String(shower.radius));
  assert.ok(Math.abs(shower.rate - 2.4) < 1e-9);
});
test("a long band becomes two, wide rain and missing data none", () => {
  const band = findShowers(grid(block(home, 9, 2, 100)), 1000, 1000);
  assert.equal(band.length, 2);
  assert.ok(Math.abs(band[0].x - band[1].x) > 2000);
  assert.deepEqual(findShowers(grid(block(home - 6 * 128 - 6, 12, 12, 100)), 1000, 1000), []);
  assert.deepEqual(findShowers(grid([[home, 65535], [home + 9, 12]]), 1000, 1000), []);
  assert.deepEqual(findShowers(null, 0, 0), []);
});
test("a shower beyond sight is left out, and the nearer of two alike comes first", () => {
  assert.deepEqual(findShowers(grid(block(home - 40 * 128, 2, 2, 300)), 1000, 1000), []);
  const [first] = findShowers(grid([...block(home + 12, 2, 2, 300), ...block(home + 3, 2, 2, 300)]), 1000, 1000);
  assert.ok(first.x < worldX((home % 128) + 6));
});
test("the preview passes over the bay without a jump in strength", () => {
  for (let t = 0; t < 1200; t += 5) {
    const [a, b] = [t, t + 5].map((s) => previewShower(s * 1000, 5, -4));
    if (Math.hypot(a.x - b.x, a.z - b.z) > 100) assert.ok(a.rate < .5 && b.rate < .5);
    else assert.ok(Math.abs(a.rate - b.rate) < .5);
  }
  const s = previewShower(0, 5, -4);
  assert.equal(rateIn([s], s.x, s.z), s.rate);
  assert.equal(rateIn([s], s.x + 1300, s.z), 0);
});
