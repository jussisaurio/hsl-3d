import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { gunzipSync, gzipSync } from "node:zlib";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { bakeOutlines } from "../bake-outlines.js";
import { cityStart } from "../mobile-assets.js";
import { localTile, tileSize } from "../domain/grid.js";
import { modelled, outlined } from "../domain/monuments.js";
import { readOutlines } from "../monument-outlines.js";
import { skylineTiles } from "../skyline-lod.js";

const bytes = readFileSync("public/monuments.bin");
const { part, sites, finishes } = readOutlines(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length));

test("the committed outlines match the models", () => {
  assert(bakeOutlines().equals(bytes), "Run node bake-outlines.js again");
});

test("outlines stay light and stand on their sites", () => {
  assert(gzipSync(bytes, { level: 9 }).length < 100e3);
  assert(part.index.length / 3 < 15000);
  assert(finishes.used / 4 < 160);
  assert.deepEqual(sites, outlined);
  const { array } = part.attributes.position;
  for (const [k, { range: _, near: [start, size], centre, radius }] of part.parts.entries()) {
    const { survey } = sites[k];
    assert(Math.hypot(centre[0] - survey.x, centre[2] - survey.z) < 60, sites[k].id);
    for (let i = start; i < start + size; i++) {
      const o = part.index[i] * 3;
      assert(Math.hypot(array[o] - centre[0], array[o + 1] - centre[1], array[o + 2] - centre[2]) < radius + 0.5, sites[k].id);
    }
  }
});

test("no ordinary building opens the city where a landmark stands", () => {
  // Oodi, Kiasma and the Ateneum are on the map tiles of the opening view.
  let left = 0;
  for (const tile of new Set(outlined.map(({ tile }) => tile))) {
    const layer = new VectorTile(new PbfReader(readFileSync("public/tiles/" + tile + ".pbf"))).layers.building;
    for (let i = 0; i < layer.length; i++) {
      const f = layer.feature(i);
      for (const ring of f.loadGeometry()) left += modelled(tile, ring.map(({ x, y }) => ({ x: x * tileSize / f.extent, y: y * tileSize / f.extent })));
    }
  }
  assert(left > 12, left + " map parts belong to models");
  const blocks = [...skylineTiles(Uint8Array.from(gunzipSync(cityStart())).buffer)];
  for (const { x, z, positions, indices } of blocks) for (let i = 0; i < indices.length; i += 3) {
    const corners = [0, 1, 2].map((k) => ({ x: positions[indices[i + k] * 3], y: positions[indices[i + k] * 3 + 2] }));
    const tile = outlined.find((s) => { const [a, b] = localTile(s.tile); return a === x && b === z; })?.tile;
    assert(!tile || !modelled(tile, corners), tile);
  }
});
