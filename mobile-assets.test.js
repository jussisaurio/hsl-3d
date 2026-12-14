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
assert(first.heights.byteLength < 800000);
assert.equal(new Set(first.regions.values()).size, 5);
for (let z = 0; z < side; z++) {
  const i = origin + z * columns;
  assert.deepEqual(
    first.heights.subarray(z * side, (z + 1) * side),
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

import { replayColumns, readReplay } from "./replay-columns.js";
import { gzipSync } from "node:zlib";
const rows = JSON.parse(readFileSync("public/replay.json"));
const archive = gzipSync(JSON.stringify(replayColumns(rows)), { level: 9 });
assert(archive.length < 275000);
let seen = 0;
const times = readReplay(JSON.parse(gunzipSync(archive)), (...row) => {
  assert.deepEqual(row, rows[seen++]);
});
assert.equal(seen, rows.length);
assert.deepEqual(
  times,
  rows.map((row) => row[0]),
);
console.log("Lossless replay", seen, "reports", archive.length, "bytes");

import { packSurvey, unpackSurvey } from "./survey-codec.js";
import { readdirSync } from "node:fs";
let oldSize = 0,
  newSize = 0,
  sheets = 0;
for (const name of readdirSync("public/city").filter((f) =>
  f.endsWith(".bin"),
)) {
  const raw = readFileSync("public/city/" + name);
  const pack = packSurvey(raw);
  assert(
    raw.equals(Buffer.from(unpackSurvey(Uint8Array.from(pack).buffer))),
    name,
  );
  assert.throws(() =>
    unpackSurvey(Uint8Array.from(pack.subarray(0, -1)).buffer),
  );
  oldSize += gzipSync(raw, { level: 9 }).length;
  newSize += gzipSync(pack, { level: 9 }).length;
  sheets++;
}
assert(sheets >= 39 && newSize < oldSize * 0.84);
console.log("Lossless survey", sheets, "sheets", oldSize, "→", newSize);
