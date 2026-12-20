import test from "node:test";
import assert from "node:assert/strict";
import {
  project,
  unproject,
  keyAt,
  stationTile,
  limits,
  tileSize,
} from "../domain/grid.js";
import { columns, rows } from "../terrain-grid.js";
import { step } from "../surface.js";

test("Central Station and the edges of the mapped region share one projection", () => {
  const [x, z] = project(60.1719, 24.9414);
  assert.ok(Math.abs(x - 134.765) < 0.001 && Math.abs(z - 267.735) < 0.001);
  assert.equal(keyAt(x, z), stationTile);
  const [west, east, north, south] = limits;
  assert.equal(east - west, (columns - 1) * step);
  assert.equal(south - north, (rows - 1) * step);
  for (const a of [west, 0, east])
    for (const b of [north, 0, south]) {
      const [u, v] = project(...unproject(a, b));
      assert.ok(Math.hypot(u - a, v - b) < 1e-6);
    }
});
test("tile addresses floor west and north of the origin", () => {
  assert.equal(keyAt(0, 0), "9327-4742");
  assert.equal(keyAt(-0.01, -0.01), "9326-4741");
  assert.equal(keyAt(-tileSize, tileSize), "9326-4743");
  assert.equal(keyAt(-tileSize - 0.01, tileSize - 0.01), "9325-4742");
});

import {
  bundledTile,
  regionalTileURL,
  overviewSource,
} from "../domain/map-source.js";
import { groundPack } from "../ground-grid.js";
import { readdirSync } from "node:fs";

test("street, packaging and overview agree on tile coverage and URLs", () => {
  const local = new Set(
    readdirSync(new URL("../public/tiles/", import.meta.url)).filter((name) =>
      name.endsWith(".pbf"),
    ),
  );
  for (let x = -5; x <= 4; x++)
    for (let z = -4; z <= 4; z++) {
      const [column, row] = keyAt(x * tileSize, z * tileSize).split("-");
      const bundled = local.delete(column + "-" + row + ".pbf");
      assert.equal(bundledTile(x, z), bundled);
      assert.equal(!!groundPack(x, z), bundled);
      assert.equal(
        regionalTileURL(x, z),
        overviewSource.tiles[0]
          .replace("{z}", overviewSource.maxzoom)
          .replace("{x}", column)
          .replace("{y}", row),
      );
    }
  assert.equal(local.size, 0);
});
