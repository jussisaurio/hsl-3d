import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { buildingFootprints, fittingHeights, heightLetters } from "../building-footprints.js";
import { registerRecords, tileKeys, tileLayers } from "../building-survey.js";
import { bounds, localTile, roofStep, tileSize } from "../domain/grid.js";
import { roofCells } from "../domain/roof-grid.js";
import { bundledTile, regionalTileURL } from "../domain/map-source.js";
import { groundGrid, modelHeight } from "../fit-heights.js";
import { localHeight } from "../surface.js";
import { readTopic } from "../tile-props.js";
import { heightSources } from "../tools/building-heights.js";

const median = (list) => list.toSorted((a, b) => a - b)[list.length >> 1];

test("two letters hold a height, and measuring moves no id", () => {
  const square = [{ x: 0, y: 0 }, { x: 9, y: 0 }, { x: 9, y: 9 }, { x: 0, y: 9 }, { x: 0, y: 0 }];
  const layer = { length: 4, feature: (i) => ({ extent: tileSize, properties: [{ render_height: 5 }, { render_height: 5 }, { render_height: 20, render_min_height: 20 }, {}][i], loadGeometry: () => [square] }) };
  const of = (heights) => [...buildingFootprints(layer, { heights })].map(({ id, height }) => [id, height]);
  assert.deepEqual(of(), [[0, 5], [1, 5], [2, 9]]);
  // Lower than the lowest storey, nothing known, higher than one letter holds.
  assert.deepEqual(of(heightLetters(2.6) + heightLetters(0) + heightLetters(131.4)), [[0, 2.6], [1, 5], [2, 131.4]]);
  assert.throws(() => of(heightLetters(3)), /Mismatched/);
  assert.throws(() => heightLetters(-1));
  assert.throws(() => heightLetters(NaN));
});

test("a shed that sinks into the slope gets a door's height back", () => {
  assert.equal(modelHeight({ samples: [9, 10, 11], foot: 0 }, 0.5), 10);
  assert.equal(modelHeight({ samples: [0.9, 1, 1.1], foot: -2 }, 0.5), 2.2);
  assert.equal(modelHeight({ samples: [0.9, 1, 1.1], foot: 0 }, 0.5), 1);
});

test("most houses at the default of the map have a measured height now", () => {
  const houses = heightSources(), known = (list, what) => list.filter((h) => h.known === what);
  const suburb = houses.filter((h) => !h.surveyed), wasFive = suburb.filter((h) => h.mapped === 5);
  assert(known(wasFive, "measured").length > 0.7 * wasFive.length);
  assert(known(suburb, "none").length < 1400);
  // Wrong in both directions: blocks were too low and sheds too high.
  const now = known(wasFive, "measured").map((h) => h.height);
  assert(now.filter((h) => h > 8).length > 600 && now.filter((h) => h < 4).length > 1900);
  assert(now.every((h) => h >= 0.5 && h < 150));
});

test("they agree with the roof mask of the surveyed tiles and with the storeys of the register", async () => {
  const tops = readTopic("heights"), recorded = await registerRecords(), apart = [], storey = [];
  for (const key of tileKeys()) {
    const [column, row] = localTile(key), grid = groundGrid(column, row);
    let mask;
    try { mask = readFileSync("public/city/" + key + ".mask"); } catch { /* no survey */ }
    if (mask?.[0] === 31 && mask[1] === 139) mask = gunzipSync(mask);
    for (const house of buildingFootprints(tileLayers(key).building, { heights: tops[key] })) {
      if (tops[key].slice(house.id * 2, house.id * 2 + 2) === "AA") continue;
      const { record, area } = recorded(key, house, column, row), k = tileSize / house.feature.extent;
      if (record?.i_kerrlkm >= 3 && record.i_kerrlkm < 8 && area > 200) storey.push(house.height / record.i_kerrlkm);
      if (!mask || area < 100) continue;
      const ring = house.rings[0].slice(0, -1), x = ring.reduce((s, p) => s + p.x * k, 0) / ring.length, z = ring.reduce((s, p) => s + p.y * k, 0) / ring.length;
      const roof = mask[Math.floor(z / roofStep) * roofCells + Math.floor(x / roofStep)];
      if (roof) apart.push(roof - house.height - localHeight(grid, x, z));
    }
  }
  assert(apart.length > 3000);
  // The mask rounds up to whole metres.
  assert(Math.abs(median(apart) - 0.5) < 1, String(median(apart)));
  assert(median(apart.map((d) => Math.abs(d - 0.5))) < 1.5);
  assert(median(storey) > 3.2 && median(storey) < 4.2, String(median(storey)));
});

test("streamed tiles get their heights only for the map they were measured on", () => {
  // The numbers of the footprints follow this snapshot. After a change of it run
  // bake-ridges.py --streamed, or the houses lose their heights.
  assert.match(regionalTileURL(5, 5), /20261122_124456_pt/);
  const suburbs = JSON.parse(readFileSync("public/suburbs.json")), all = [];
  for (const [key, letters] of Object.entries(suburbs)) {
    const [column, row] = localTile(key);
    assert(!bundledTile(column, row) && column >= bounds.west && column < bounds.east && row >= bounds.north && row < bounds.south, key);
    assert.match(letters, /^(?:[\w-]{2})+$/);
    for (let i = 0; i < letters.length; i += 2) all.push(letters.slice(i, i + 2));
  }
  assert(Object.keys(suburbs).length > 150);
  assert(all.filter((pair) => pair !== "AA").length > 45000);
  const layer = { length: 1, feature: () => ({ extent: tileSize, properties: { render_height: 5 }, loadGeometry: () => [[{ x: 0, y: 0 }, { x: 9, y: 0 }, { x: 9, y: 9 }, { x: 0, y: 0 }]] }) };
  assert.equal(fittingHeights(layer, heightLetters(7)), heightLetters(7));
  assert.equal(fittingHeights(layer, heightLetters(7) + heightLetters(7)), undefined);
  assert.equal(fittingHeights(layer, undefined), undefined);
  assert.equal(fittingHeights(undefined, undefined), undefined);
});
