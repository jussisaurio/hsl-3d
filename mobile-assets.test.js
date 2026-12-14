import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { centreTerrain, cityStart } from "./mobile-assets.js";
import { centreGrid, origin, side } from "./centre-grid.js";
import { columns, unpack, regionSteps } from "./terrain-grid.js";
import { subdivisions } from "./surface.js";
const bytes = readFileSync("public/terrain.bin");
const full = unpack(gunzipSync(bytes));
const packed = centreTerrain(bytes);
assert(packed.length < 155000);
const first = centreGrid(gunzipSync(packed));
for (let z = 0; z < side; z++) {
  const i = origin + z * columns;
  assert.deepEqual(
    first.heights.subarray(i, i + side),
    full.heights.subarray(i, i + side),
  );
}
for (const [key, grid] of first.regions) {
  const [dx, dz] = key.split(",").map(Number);
  const reference = full.regions.get(key);
  for (let i = 0; i < grid.length; i++) {
    const x = dx * subdivisions + (i % (regionSteps + 1)) * 4;
    const z = dz * subdivisions + Math.floor(i / (regionSteps + 1)) * 4;
    if (Math.max(Math.abs(x), Math.abs(z)) <= 4 * subdivisions)
      assert.equal(grid[i], reference[i]);
  }
}
console.log("Central heights and photo backdrop match", packed.length, "bytes");
import { skylineTiles } from "./skyline-lod.js";
const city = cityStart();
assert(city.length < 80000);
const tiles = [...skylineTiles(Uint8Array.from(gunzipSync(city)).buffer)];
assert.equal(tiles.length, 4);
for (const { positions, indices } of tiles) {
  assert(indices.length > 19000);
  assert(indices.every((i) => i < positions.length / 3));
  assert(positions.every((v) => Number.isFinite(v)));
}
console.log("Opening skyline", city.length, "bytes");
