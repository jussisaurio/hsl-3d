import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import {
  streetTrees,
  plantTrees,
  crownLight,
  lampCells,
} from "../tree-register.js";
const original = globalThis.fetch;
try {
  globalThis.fetch = async (path) =>
    new Response(await readFile("public" + path));
  const index = JSON.parse(await readFile("public/trees/index.json", "utf8"));
  let total = 0;
  for (const [key, count] of Object.entries(index)) {
    const data = await streetTrees(key);
    const trees = plantTrees(data, []);
    assert.equal(trees.length, count * 5);
    for (let i = 0; i < trees.length; i += 5) {
      const [x, z, r, h, g] = trees.subarray(i, i + 5);
      assert.ok(
        x >= 0 &&
          x <= 1216 &&
          z >= 0 &&
          z <= 1216 &&
          r > 0 &&
          h > r &&
          g >= 0 &&
          g <= 18,
      );
    }
    total += count;
  }
  const center = await streetTrees("9327-4742");
  const grove = plantTrees(center, []);
  let lindens = 0;
  for (let i = 0; i < grove.length; i += 5)
    if (
      grove[i] > 290 &&
      grove[i] < 345 &&
      grove[i + 1] > 290 &&
      grove[i + 1] < 395 &&
      grove[i + 4] === 1
    )
      lindens++;
  assert.ok(lindens >= 20);
  const first = new DataView(center.buffer, 0, 6);
  const x = grove[0],
    z = grove[1];
  assert.equal(plantTrees(first, [x + 1, z]).length, 5);
  assert.equal(plantTrees(first, [x + 20, z]).length, 10);
  const heights = new Uint8Array(608 * 608);
  heights[Math.floor(z / 2) * 608 + Math.floor(x / 2)] = 25;
  assert.equal(plantTrees(first, [x, z], heights).length, 0);
  console.log(
    "Verified",
    total,
    "tree records,",
    lindens,
    "lindens by Railway Square, spacing and building exclusions",
  );
} finally {
  globalThis.fetch = original;
}

// Collision filtering compacts the input. Preserve street classification
// on the surviving tree even when its predecessor would be inside a wall.
const records = new DataView(new ArrayBuffer(12));
for (let i = 0; i < 2; i++) {
  records.setUint16(6 * i, 500 + i * 1000, true);
  records.setUint16(6 * i + 2, 500, true);
  records.setUint8(6 * i + 4, 1);
  records.setUint8(6 * i + 5, i ? 10 : 2);
}
const street = new Uint8Array(2);
const mask = new Uint8Array(608 * 608);
mask[5 * 608 + 5] = 3;
const surviving = plantTrees(records, [88, 54], mask, street);
assert.equal(surviving.length, 10);
assert.deepEqual([...street], [1, 0]);
import { roadClearance } from "../road-clearance.js";
const occupied = roadClearance(
  [[0, 10, 1, 0, 20, 3.5]],
  [90, 30, 90, 120],
  [100, 130, 100, 60],
);
assert(occupied(10, 10));
assert(!occupied(10, 14));
assert(occupied(91, 60));
assert(occupied(99, 83));
assert(!occupied(95, 83));
const clear = plantTrees(
  records,
  [10, 13, 51, 60, 90, 40, 100, 80],
  null,
  street,
  occupied,
);
assert.equal(clear.length, 10);
assert.deepEqual([...clear.filter((_, i) => i % 5 === 0)], [30, 51]);
assert.equal(street[0], 1);

const small = [15, 15, 2, 3, 1],
  tall = [19, 18, 4, 8, 2];
const exposure = crownLight([...small, ...tall]);
assert(exposure[0] < 170);
assert.equal(exposure[1], 255);
assert.deepEqual(crownLight([...tall, ...small]), exposure.slice().reverse());
assert.equal(crownLight(small)[0], 255);
const code = lampCells(small, [18.58, 15, 0, 24, 17, 0])[0];
assert.equal(code % 64, 38);
assert.equal(Math.floor(code / 64), 32);
assert.equal(lampCells(small, [45, 60, 0])[0], 0);
assert.equal(lampCells(small, [])[0], 0);
