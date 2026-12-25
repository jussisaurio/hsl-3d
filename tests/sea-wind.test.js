import assert from "node:assert/strict";
import { test } from "node:test";
import { blowSea, easeWind, seaWind } from "../sea-wind.js";

const way = () => [seaWind.value.x, seaWind.value.y];
let now = 0;
const run = (seconds, each = () => {}) => { let ends = 0; for (let i = 0; i < seconds * 20; i++) { if (easeWind(now += 0.05)) ends++; each(); } return ends; };

test("without an observation the sea keeps the breeze it was tuned in", () => {
  easeWind(now);
  assert.ok(Math.abs(seaWind.value.z - 1) < 0.01 && seaWind.value.w === 1);
  assert.equal(run(5), 0);
});

test("a new direction comes through a calm, never by turning the waves", () => {
  const before = way();
  blowSea({ wd_10min: 270, ws_10min: 8 });
  let calmest = 1;
  assert.equal(run(20, () => {
    calmest = Math.min(calmest, seaWind.value.w);
    const [x, z] = way();
    if (x !== before[0]) assert.ok(Math.abs(x - 1) < 1e-9 && Math.abs(z) < 1e-9);
  }), 1);
  assert.equal(calmest, 0);
  // A west wind blows to the east.
  assert.ok(Math.abs(seaWind.value.x - 1) < 1e-9);
  assert.ok(seaWind.value.w > 1.2 && seaWind.value.z > 1.4);
});

test("a calm day has no direction and small waves", () => {
  const before = way();
  blowSea({ wd_10min: 0, ws_10min: 0 });
  assert.equal(run(20), 1);
  assert.deepEqual(way(), before);
  assert.ok(seaWind.value.w === 0 && seaWind.value.z > 0.05 && seaWind.value.z < 0.15);
});

test("a station that falls silent gives the usual breeze back", () => {
  blowSea();
  assert.equal(run(20), 1);
  assert.equal(seaWind.value.w, 1);
  assert.ok(seaWind.value.x > 0.9);
});
