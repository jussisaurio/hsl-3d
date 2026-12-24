import { test } from "node:test";
import assert from "node:assert/strict";
import { houseLevels, spansOn } from "../bake-levels.js";
import { extrude, floorLevel } from "../buildings.js";
import { buildingFootprints } from "../building-footprints.js";
import { tileKeys, tileLayers } from "../building-survey.js";
import { readTopic } from "../tile-props.js";
import { sampleTile } from "../surface.js";

test("each house on the edge of a tile has the floor that its ground asks for", async () => {
  // If this fails after a change to terrain.bin or public/tiles: node bake-levels.js
  const { levels, pairs, alone } = await houseLevels();
  assert.deepEqual(readTopic("levels"), Object.fromEntries(Object.entries(levels).sort(([a], [b]) => (a < b ? -1 : 1))));
  assert(pairs > 500);
  assert(alone < 10);
});

test("a courtyard on the edge gives two spans", () => {
  const square = (r) => [[-r, -r], [r, -r], [r, r], [-r, r]].map(([x, y]) => ({ x, y }));
  assert.deepEqual(spansOn([square(9), square(4)], "x", 0), [[-9, -4], [4, 9]]);
  assert.deepEqual(spansOn([square(9)], "x", 20), []);
});

test("the stored floor lifts the whole house and keeps its height", () => {
  const ring = [[10, 10], [40, 10], [40, 30], [10, 30], [10, 10]].map(([x, y]) => ({ x, y }));
  const layer = { length: 1, feature: () => ({ id: 1, extent: 1216, properties: { render_height: 12 }, loadGeometry: () => [ring.map((p) => ({ ...p }))] }) };
  const grid = sampleTile(0, 0, () => 3), top = (town) => Math.max(...extrude(layer, "test", grid, undefined, undefined, undefined, undefined, undefined, town).xyz.filter((_, i) => i % 3 === 1));
  assert.equal(floorLevel(ring, grid), 3);
  const plain = top({ x: 0, z: 0 });
  assert.equal(top({ x: 0, z: 0, levels: { 0: 5.5 } }), plain + 2.5);
  assert.equal(top({ x: 0, z: 0, levels: { 7: 5.5 } }), plain);
});

test("the pieces of a house on the edge are equally high", async () => {
  // If this fails: node fit-ridges.js <triangles.bin>, then npm run bake:kinds
  const tops = readTopic("heights"), { joined } = await houseLevels(), real = new Map();
  for (const key of tileKeys()) for (const { id, height } of buildingFootprints(tileLayers(key).building, { heights: tops[key] })) real.set(key + "/" + id, height);
  const uneven = joined.filter((parts) => new Set(parts.map(({ key, id }) => real.get(key + "/" + id))).size > 1);
  assert.deepEqual(uneven.map((parts) => parts.map(({ key, id }) => key + "/" + id)), []);
});
