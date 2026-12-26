import test from "node:test";
import assert from "node:assert/strict";
import { bulbsDrawn, joinBulbs, plots, spreadBulbs } from "../presentation/bulb-share.js";

// A street 400 m long with a bulb every half metre, and three points of haze.
const count = 803, places = new Float32Array(count * 3), looks = new Uint8Array(count * 8);
for (let i = 0; i < count; i++) {
  places[i * 3] = i / 2;
  looks.set([i & 255, i >> 8, 0, 0, 40, 0, 0, i % 400 === 1 ? 90 : 0], i * 8);
}
const spread = spreadBulbs(places, looks), all = { ...spread, count };

test("no bulb gets lost, and each keeps its own look", () => {
  assert.deepEqual([...spread.bulbs].filter((_, i) => i % 3 === 0).sort((a, b) => a - b), Array.from({ length: count }, (_, i) => i / 2));
  for (let i = 0; i < count; i++) assert.equal(spread.glass[i * 8] + 256 * spread.glass[i * 8 + 1], spread.bulbs[i * 3] * 2);
  assert.equal(spread.haze, 3);
  for (let i = 0; i < 3; i++) assert.equal(spread.glass[i * 8 + 7], 90);
});

test("from the air some bulbs stand for all with the same light, along the whole street", () => {
  const { count: few, light } = bulbsDrawn(all, 1500, 750);
  assert.ok(few - 3 <= Math.ceil(800 / 10) && few > 40, few + " bulbs");
  assert.ok(Math.abs((few - 3) * light - 800) < 1e-9);
  const quarters = [0, 0, 0, 0];
  for (let i = 3; i < few; i++) quarters[Math.floor(spread.bulbs[i * 3] / 401 * 4)]++;
  assert.ok(Math.min(...quarters) > .1 * (few - 3), quarters.join());
});

test("near by every bulb is there, with its own light", () => {
  assert.deepEqual(bulbsDrawn(all, 60, 750), { count, light: 1 });
  let last = 0;
  for (let range = 3000; range > 1; range *= .9) { const { count } = bulbsDrawn(all, range, 750); assert.ok(count >= last); last = count; }
});

test("streets joined for a view from above light the same bulbs as one by one", () => {
  const street = (n, at) => { const places = new Float32Array(n * 3), looks = new Uint8Array(n * 8);
    for (let i = 0; i < n; i++) { places[i * 3] = at + i; looks.set([0, 0, 0, 0, 40, 0, 0, i % 200 === 1 ? 90 : 0], i * 8); } return spreadBulbs(places, looks); };
  const streets = [street(400, 0), street(1000, 1000), street(50, 5000)], joined = joinBulbs(streets), count = joined.bulbs.length / 3;
  assert.equal(count, 1450);
  assert.equal(joined.haze, streets.reduce((sum, { haze }) => sum + haze, 0));
  for (let i = 0; i < count; i++) assert.equal(joined.glass[i * 8 + 7] > 0, i < joined.haze);
  for (const range of [400, 1500, 4000]) {
    const one = new Set(streets.flatMap((s) => { const { count: n } = bulbsDrawn({ ...s, count: s.bulbs.length / 3 }, range, 757); return Array.from({ length: n }, (_, i) => s.bulbs[i * 3]); }));
    const { count: n, light } = bulbsDrawn({ ...joined, count }, range, 757), all = Array.from({ length: n }, (_, i) => joined.bulbs[i * 3]);
    assert.ok(all.filter((x) => !one.has(x)).length <= streets.length && Math.abs(n - one.size) <= streets.length);
    assert.ok(light >= 1);
  }
});

test("plots keep every row and its number", () => {
  const rows = [[10, 10], [500, 10], [20, 30], [-5, 10]], cells = plots(rows, (row) => row, 160);
  assert.equal(cells.length, 3);
  assert.deepEqual(cells.flat().sort((a, b) => a[1] - b[1]).map(([row]) => row), rows);
});
