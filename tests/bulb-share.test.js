import test from "node:test";
import assert from "node:assert/strict";
import { bulbsDrawn, spreadBulbs } from "../presentation/bulb-share.js";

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
