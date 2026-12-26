// One of the quick checks: npm run test:contracts
import assert from "node:assert/strict";
import test from "node:test";
import { groundAt, packGround } from "../domain/ground-runs.js";
import { mapPixels } from "../map-pixels.js";
import { coverOf, keepCover } from "../presentation/tile-cover.js";

const side = 64, cover = Uint16Array.from({ length: side * side }, (_, i) => ((Math.floor(i / 7) * 7919) % 65536) | 1);
const decode = async (source, options) => (await mapPixels({ source, options })).image;

test("the runs of a tile give the class of every point", () => {
  const runs = packGround(cover);
  for (let y = 0; y < side; y++) for (let x = 0; x < side; x++) {
    const p = cover[y * side + x];
    assert.equal(groundAt(runs, (x + 0.5) / side, (y + 0.5) / side), (p >> 15) | ((p >> 9) & 2) | ((p >> 3) & 4));
  }
});

test("a ground map is packed once and comes back as it was", async () => {
  const tile = { cover };
  keepCover(tile, { decode, wait: 0 });
  keepCover(tile, { decode: () => assert.fail("twice"), wait: 0 });
  while (tile.cover) await new Promise((resolve) => setTimeout(resolve, 5));
  assert(tile.packedCover.byteLength > 0);
  assert.deepEqual(await coverOf(tile, decode), cover);
});

test("a map that cannot be packed stays as it is", async (t) => {
  const warn = t.mock.method(console, "warn", () => {}), tile = { cover };
  keepCover(tile, { decode: async () => { throw Error("no"); }, wait: 0 });
  while (!warn.mock.callCount()) await new Promise((resolve) => setTimeout(resolve, 5));
  assert.equal(tile.cover, cover);
});
