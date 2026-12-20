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

import {
  mapFrame,
  mapTiles,
  archiveMap,
  puzzleMap,
  rasterTiles,
  regionalMap,
} from "../domain/map-frame.js";

test("the overview raster covers the complete zoom-11 tile set without padding", () => {
  const tiles = rasterTiles(regionalMap, 11);
  assert.deepEqual(
    [tiles.west, tiles.north, tiles.east, tiles.south],
    [1163, 590, 1168, 594],
  );
  assert.equal(regionalMap.width, (tiles.east - tiles.west) * tiles.size);
  assert.equal(regionalMap.height, (tiles.south - tiles.north) * tiles.size);
  assert.ok(Math.abs(regionalMap.u(0) * 1600 - 920) < 1e-10);
  assert.ok(Math.abs(regionalMap.v(0) * 1280 - 880) < 1e-10);
});

test("guess and archive coordinates round trip even for a shifted rectangular frame", () => {
  for (const frame of [
    archiveMap,
    puzzleMap,
    mapFrame(-tileSize, 0, tileSize * 2, tileSize),
  ]) {
    for (const n of [0, 0.5, 1]) {
      assert.equal(frame.u(frame.x(n)), n);
      assert.equal(frame.v(frame.z(n)), n);
    }
    const tiles = mapTiles(frame);
    for (const tile of tiles) {
      assert.equal(
        keyAt(
          frame.x(tile.u + tile.width / 2),
          frame.z(tile.v + tile.height / 2),
        ),
        tile.key,
      );
    }
  }
  assert.equal(mapTiles(puzzleMap).length, 25);
  assert.deepEqual(
    mapTiles(mapFrame(-tileSize, 0, tileSize * 2, tileSize)).map((t) => t.key),
    ["9326-4742", "9327-4742"],
  );
});
