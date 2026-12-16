import assert from "node:assert/strict";
import { readFileSync as read, readdirSync } from "node:fs";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { extrude } from "../buildings.js";
import { roads } from "../road-strips.js";
import { plantTrees } from "../tree-register.js";
const canopies = JSON.parse(read("public/canopies.json"));
let placed = 0,
  candidates = 0,
  tiles = 0;
for (const file of readdirSync("public/props")) {
  if (!file.endsWith(".json")) continue;
  const props = JSON.parse(read("public/props/" + file));
  if (!props.yards) continue;
  const key = file.slice(0, -5);
  const layers = new VectorTile(
    new PbfReader(read("public/tiles/" + key + ".pbf")),
  ).layers;
  const { heights } = extrude(
    layers.building,
    key,
    null,
    null,
    canopies[key],
    props.finishes,
  );
  const { occupied } = roads(layers.transportation, props.lamps);
  const pts = plantTrees(null, [], heights, undefined, occupied, props.yards);
  tiles++;
  assert.equal(props.yards.length % 4, 0);
  candidates += props.yards.length / 4;
  placed += pts.length / 5;
  for (let i = 0; i < pts.length; i += 5) {
    const [x, z, r, h] = pts.subarray(i, i + 4);
    assert(
      x > 0 &&
        z > 0 &&
        x < 1216 &&
        z < 1216 &&
        r > 1 &&
        r < 5 &&
        h > 2 &&
        h < 11,
    );
    assert(!occupied(x, z, 1.5));
    assert(!heights[Math.floor(x / 2) + 608 * Math.floor(z / 2)]);
    for (let j = 0; j < i; j += 5)
      assert((pts[j] - x) ** 2 + (pts[j + 1] - z) ** 2 >= 64);
  }
}
console.log({ tiles, candidates, placed });
assert(tiles >= 19 && placed > 3200 && placed <= candidates);
