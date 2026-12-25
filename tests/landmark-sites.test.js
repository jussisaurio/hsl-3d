// One of the quick checks: npm run test:contracts
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { stationTile, tileSize } from "../domain/grid.js";
import { roofArea, roofCell } from "../domain/roof-grid.js";
import {
  stationSites,
  landmarkCoverage,
  landmarkHeight,
  replacesBuilding,
} from "../domain/landmarks.js";

test("each surveyed site independently controls its fallback", () => {
  const mask = readFileSync(
    new URL("../public/city/" + stationTile + ".mask", import.meta.url),
  );
  assert.equal(mask.length, roofArea);
  assert.equal(
    new Set(stationSites.map((site) => site.id)).size,
    stationSites.length,
  );
  for (const site of stationSites) {
    const { x, z } = site.survey;
    assert.ok(landmarkHeight(x, z) > 0);
    const partial = Buffer.from(mask);
    partial[roofCell(x, z)] = site.minimumHeight;
    const coverage = landmarkCoverage(partial);
    for (const other of stationSites)
      assert.equal(coverage[other.id], other !== site, other.id);
  }
  assert.equal(landmarkHeight(0, 0), 0);
});

test("replaced footprints belong to the named site in the source tile", () => {
  const tile = readFileSync(
    new URL("../public/tiles/" + stationTile + ".pbf", import.meta.url),
  );
  const layer = new VectorTile(new PbfReader(tile)).layers.building;
  const features = new Map();
  for (let i = 0; i < layer.length; i++) {
    const feature = layer.feature(i);
    features.set(feature.id, feature);
  }
  const seen = new Set();
  for (const site of stationSites) {
    const { x, z } = site.survey;
    const radius = site.clearance.at(-1)[0];
    for (const id of site.buildings) {
      assert.ok(!seen.has(id));
      seen.add(id);
      assert.ok(replacesBuilding(stationTile, id));
      assert.ok(!replacesBuilding("other", id));
      const feature = features.get(id);
      assert.ok(feature, String(id));
      const [left, top, right, bottom] = feature
        .bbox()
        .map((n) => (n * tileSize) / feature.extent);
      assert.ok(
        left <= x + radius &&
          right >= x - radius &&
          top <= z + radius &&
          bottom >= z - radius,
        String(id),
      );
    }
  }
  assert.ok(!replacesBuilding(stationTile, 15428509999));
});
