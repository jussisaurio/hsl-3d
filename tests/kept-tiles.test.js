// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { cardBytes, farthestBeyond } from "../domain/kept-tiles.js";

const row = [0, 1, 2, 3].map((x) => ({ x, y: 0, bytes: 10 }));
const next = (entries, room, x = 5) => farthestBeyond(entries, { x, z: 5 }, room, 10, ({ bytes }) => bytes);

test("the farthest block goes first, until the rest has room", () => {
  assert.equal(next(row, 25), row[3]);
  assert.equal(next(row.slice(0, 3), 25), row[2]);
  assert.equal(next(row.slice(0, 2), 25), undefined);
});
test("which one is far depends on where the map looks now", () => {
  assert.equal(next(row, 25, 35), row[0]);
});
test("the block below stays, however heavy it is", () => {
  assert.equal(next([{ x: 0, y: 0, bytes: 99 }], 25), undefined);
  assert.equal(next([], 25), undefined);
});
test("a packet weighs what goes to the card, twice, with the smaller sizes of its pictures", () => {
  const picture = { width: 3, height: 1, data: new Uint8ClampedArray(12) };
  assert.equal(cardBytes({ bitmap: picture, sun: picture, cover: new Uint8Array(999), road: new Float32Array(2),
    parts: [{ kit: new Uint8Array(5), planes: 7 }] }), 2 * (16 + 16 + 8 + 5));
  assert.equal(cardBytes({ lacking: [] }), 0);
});
