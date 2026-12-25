// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import {
  project,
  unproject,
  keyAt,
  localTile,
  tileKey,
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
  bundledBounds,
  bundledKeys,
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
  assert.deepEqual(new Set(bundledKeys().map((key) => key + ".pbf")), local);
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

import {
  mercatorBounds,
  mercatorTile,
  projectMercator,
} from "../domain/mercator.js";

test("municipal imagery and building polygons use the same tile edges", () => {
  // Published register query in EPSG:3857, independent of the XYZ conversion.
  assert.deepEqual(
    mercatorBounds(bundledBounds).map(Math.round),
    [2766409, 8428864, 2785977, 8445986],
  );
  for (const key of bundledKeys()) {
    const [x, z] = localTile(key);
    assert.equal(tileKey(x, z), key);
    const [left, bottom, right, top] = mercatorTile(key);
    assert.equal(right, mercatorTile(tileKey(x + 1, z))[0]);
    assert.equal(bottom, mercatorTile(tileKey(x, z + 1))[3]);
    const [west, north] = projectMercator(left, top);
    const [east, south] = projectMercator(right, bottom);
    assert.ok(Math.hypot(west - x * tileSize, north - z * tileSize) < 1e-6);
    assert.ok(
      Math.hypot(east - west - tileSize, south - north - tileSize) < 1e-6,
    );
  }
  for (const key of ["", "1-2.bin", "-4-3", "999999-2", "12-3-4"])
    assert.throws(() => localTile(key), RangeError);
});

import {
  regionZoom,
  regionSheets,
  regionTiles,
  bundledVector,
} from "../domain/region-grid.js";

test("the 3D terrain and both overview levels agree with every shipped regional tile", () => {
  const sheets = regionSheets();
  assert.deepEqual(
    new Set(sheets.map((s) => s.key + ".webp")),
    new Set(readdirSync("public/region").filter((f) => f.endsWith(".webp"))),
  );
  for (const { key, dx, dz } of sheets) {
    const [x, y] = key.split("-").map(Number);
    assert.deepEqual(localTile(x * regionTiles + "-" + y * regionTiles), [
      dx,
      dz,
    ]);
  }
  for (const level of [regionZoom, regionZoom - 1]) {
    const files = new Set(
      readdirSync("public/vector/" + level).filter((f) => f.endsWith(".pbf")),
    );
    const box = rasterTiles(regionalMap, level);
    for (let x = box.west - 1; x <= box.east; x++)
      for (let y = box.north - 1; y <= box.south; y++)
        assert.equal(
          bundledVector(level, x, y),
          files.delete(x + "-" + y + ".pbf"),
        );
    assert.equal(files.size, 0);
  }
  assert(!bundledVector(regionZoom + 1, 0, 0));
});

import { execFileSync } from "node:child_process";
import { roofCells, roofStep } from "../domain/roof-grid.js";

test("offline map compilers agree with the viewer on tiles, seams and rasters", () => {
  const script = `
import json
import scene_grid as g
w, n, e, s = g.metre_bounds(g.bundled_bounds)
keys = [g.tile_key(i,j) for i,j in g.tiles_touching(w,n,e-1,s-1)]
assert all(g.in_bounds(*g.local_tile(key)) for key in keys)
assert g.tile_origin(keys[0]) == (w,n)
assert g.tile_origin(keys[-1]) == (e-g.tile_size,s-g.tile_size)
assert not g.inside_scene(*g.metre_bounds(g.bounds)[:2])
for i, j in [(-3,4), (0,0), (1.5,-2.5)]:
    x, z = g.mercator_tile(*g.mercator_corner(i,j))
    assert abs(x-i)<1e-9 and abs(z-j)<1e-9
print(json.dumps([keys, g.project(60.1719,24.9414),
                  g.terrain_shape, g.roof_cells, list(g.tiles_touching(-1,-1,0,0))]))
`;
  const [keys, point, shape, cells, seam] = JSON.parse(
    execFileSync("python3", ["-B", "-c", script], {
      cwd: new URL("../", import.meta.url),
    }),
  );
  assert.deepEqual(keys, bundledKeys());
  const station = project(60.1719, 24.9414);
  point.forEach((v, i) => assert.ok(Math.abs(v - station[i]) < 1e-7));
  assert.deepEqual(shape, [rows, columns]);
  assert.equal(cells, roofCells);
  assert.equal(tileSize % step, 0);
  assert.equal(tileSize % (2 * roofStep), 0);
  assert.deepEqual(seam, [
    [-1, -1],
    [-1, 0],
    [0, -1],
    [0, 0],
  ]);
});
