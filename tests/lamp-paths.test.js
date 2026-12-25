import assert from "node:assert/strict";
import { test } from "node:test";
import { openWater } from "../lamp-paths.js";
import { floods, floodTile, wetSide } from "../water-view.js";
import { roofArea, roofCell } from "../domain/roof-grid.js";
import { tileSize } from "../domain/grid.js";

// A tile whose eastern half is sea, with a wall of houses before one stretch.
const wet = new Uint8Array(wetSide * wetSide / 8), heights = new Float32Array(roofArea);
for (let j = 0; j < wetSide; j++)
  for (let i = wetSide / 2; i < wetSide; i++) wet[(j * wetSide + i) >> 3] |= 1 << ((j * wetSide + i) & 7);
for (let z = 700; z < 1100; z++) for (let x = 570; x < 590; x++) heights[roofCell(x, z)] = 18;

test("a lamp on the quay knows where the water is", () => {
  const before = floods();
  floodTile(0, 0, wet, heights);
  assert.equal(floods(), before + 1);
  const [x, z, near] = openWater(tileSize / 2 - 20, 7, 300);
  assert.ok(x > 0.7 && Math.abs(z) < 0.1);
  assert.ok(near > 0.8);
});

test("a lamp behind houses or far inland lights no water", () => {
  assert.equal(openWater(540, 7, 900), null);
  assert.equal(openWater(100, 7, 300), null);
});

test("a light above the roofs reaches over them", () => {
  assert.ok(openWater(540, 45, 900));
});
