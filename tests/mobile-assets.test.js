import "../tools/in-turn.js";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { centreTerrain, cityStart } from "../mobile-assets.js";
import {
  core,
  surround,
  decodeCentre,
  centreRegions,
  origin,
  side,
} from "../centre-grid.js";
import { columns, unpack, regionSteps } from "../terrain-grid.js";
import { subdivisions } from "../surface.js";
const bytes = readFileSync("public/terrain.bin");
const full = unpack(gunzipSync(bytes));
const [packed, outer] = centreTerrain(bytes);
console.log("Elevation bytes", packed.length, outer.length);
assert(packed.length < 46000);
assert(packed.length + outer.length < 134000);
assert.throws(() => decodeCentre(new Uint8Array(0), core), /Invalid centre/);
const heights = decodeCentre(gunzipSync(packed), core);
const [[x0, z0, x1, z1]] = core;
for (let z = z0; z < z1; z++) {
  const i = origin + z * columns;
  assert.deepEqual(
    heights.subarray(z * side + x0, z * side + x1),
    full.heights.subarray(i + x0, i + x1),
  );
}
assert.equal(decodeCentre(gunzipSync(outer), surround, heights), heights);
const first = { heights, regions: centreRegions(heights) };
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
import { skylineTiles } from "../skyline-lod.js";
const city = cityStart();
assert(city.length < 80000);
const tiles = [...skylineTiles(Uint8Array.from(gunzipSync(city)).buffer)];
assert.equal(tiles.length, 4);
for (const { positions, indices } of tiles) {
  // Houses that are really lower than 5 m stay out.
  // What the next tile holds as well is cut off, about one triangle in twenty.
  assert(indices.length > 17000);
  assert(indices.every((i) => i < positions.length / 3));
  assert(positions.every((v) => Number.isFinite(v)));
}
console.log("Opening skyline", city.length, "bytes");

import { packReplay, openReplay } from "../replay-codec.js";
import { replayColumns } from "../replay-columns.js";
import { gzipSync } from "node:zlib";
const rows = JSON.parse(readFileSync("public/replay.json"));
const packedReplay = packReplay(replayColumns(rows));
const archive = gzipSync(packedReplay, { level: 9 });
assert(archive.length < 141000);
let seen = 0;
openReplay(Uint8Array.from(gunzipSync(archive)).buffer).read((...row) => {
  assert.deepEqual(row, rows[seen++]);
});
assert.equal(seen, rows.length);
for (const length of [0, 35, packedReplay.length - 1])
  assert.throws(() => openReplay(Uint8Array.from(packedReplay.subarray(0, length)).buffer));
const irregular = [
  [0, "bus", "x", "1", "Helsinki", 60, 25, 0, null, null],
  [1, "bus", "y", "2", "Espoo", 60.123456789, 25.00000000001, null, -0, -3],
  [2, "bus", "x", "1", "Helsinki", 60.123456789, 25, null, 2.123, 123],
  [3, "bus", "x", "1", "Helsinki", 59, 24.7, 359, 0, -16384],
];
let checked = 0;
openReplay(Uint8Array.from(packReplay(replayColumns(irregular))).buffer)
  .read((...row) => assert.deepEqual(row, irregular[checked++]));
assert.equal(checked, irregular.length);
console.log("Lossless replay", seen, "reports", archive.length, "bytes");

import { packSurvey, unpackSurvey } from "../survey-codec.js";
import { readdirSync } from "node:fs";
let oldSize = 0,
  newSize = 0,
  stationSize = 0,
  stationInput = 0,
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
  const size = gzipSync(pack, { level: 9 }).length;
  newSize += size;
  if (name.startsWith("9327-4742-")) {
    stationSize += size;
    stationInput += pack.length;
  }
  sheets++;
}
assert(sheets >= 39 && newSize < oldSize * 0.59);
assert(stationSize < 1040000 && stationInput < 1730000);
console.log("Station survey", { stationSize, stationInput });
// Alternate signs, signed zero, subnormals, infinities and NaN payloads.
// The codec operates on words, so even these inputs must survive exactly.
const special = Buffer.from(
  new Uint32Array([
    0, 0x80000000, 0xffffffff, 0x7fffffff, 0x7fc00001, 0x80000000, 0,
    0x00000001, 0x7f800000, 0xff800000, 0, 0x80000000, 0xffffffff, 0x7fffffff,
    0x7fc00001,
  ]).buffer,
);
assert.deepEqual(
  Buffer.from(unpackSurvey(Uint8Array.from(packSurvey(special)).buffer)),
  special,
);
// A single repeated vertex in the previous absolute-word format.
const header = (...words) => Buffer.from(Uint32Array.from(words).buffer);
const legacy = Buffer.concat([
  header(0x314c5348, 3, 1, 3),
  Buffer.from([0, 1, 1]),
  header(1, 2, 3),
  header(1, 3),
  Buffer.from([0, 1, 1]),
  header(4, 5),
]);
assert.deepEqual(
  new Uint32Array(unpackSurvey(Uint8Array.from(legacy).buffer)),
  Uint32Array.from([1, 2, 3, 4, 5, 1, 2, 3, 4, 5, 1, 2, 3, 4, 5]),
);
// HSL2 stores zigzag word deltas in both dictionaries.
const deltaSheet = Buffer.from(legacy);
deltaSheet.writeUInt32LE(0x324c5348);
assert.deepEqual(
  new Uint32Array(unpackSurvey(Uint8Array.from(deltaSheet).buffer)),
  Uint32Array.from(Array(3).fill([-1, 1, -2, 2, -3]).flat()),
);
// A frozen HSL3 packet exercises the previous atlas and reference encoding.
const hsl3 = Buffer.from(
  "SFNMMwMAAAACAAAAAwAAAAABAAAAAAAAAH8CAAAAAABAgAEAAAAAgACAAQIAAAADAAAAAAEAAgIAAAAABAIAAAAAAACAPgAAgD4=",
  "base64",
);
assert.deepEqual(
  new Float32Array(unpackSurvey(Uint8Array.from(hsl3).buffer)),
  Float32Array.of(1, 2, 3, 0.25, 0.5, 1, 2, 3, 0.25, 0.5, 4, 5, 6, 0.5, 0.75),
);
// One triangle of literals, then references to all four recent distances
// and a dictionary reference back to the very first corner.
const repeated = Buffer.from(Float32Array.from(
  [1, 2, 3, 3, 7, 3, 3, 3, 7, 3, 9, 1, 3, 3, 3].flatMap(x => [x, x, x, x, x]),
).buffer);
const tagged = Uint8Array.from(packSurvey(repeated));
assert.deepEqual(Buffer.from(unpackSurvey(tagged.buffer)), repeated);
assert.deepEqual([...tagged.subarray(16, 21)], [
  0, 1 + 36 * 2, 1 + 6 + 36 * 4, 2 + 36 * 5, 3 + 6 + 36,
]);
for (const [offset, value, message] of [
  [16, 216, /Invalid survey tags/],
  [16, 1, /Invalid recent corner/],
  [16, 5, /Invalid survey reference/],
  [21, 0, /Invalid survey reference/],
  [21, 128, /Invalid survey code/],
  [12, 4, /Truncated survey tags/],
]) {
  const damaged = tagged.slice();
  damaged[offset] = value;
  assert.throws(() => unpackSurvey(damaged.buffer), message);
}
// No predictable UV grid. Exercise overflow corrections, partial blocks
// and arbitrary NaN payloads without converting the input to JS numbers.
let state = 0x7fffffff;
const arbitrary = new Uint32Array(5 * 3 * 101);
for (let i=0; i<arbitrary.length; i++) {
  state = (Math.imul(state,1664525) + 1013904223) >>> 0;
  arbitrary[i] = state;
}
const noisy = Uint8Array.from(packSurvey(Buffer.from(arbitrary.buffer)));
assert.deepEqual(new Uint32Array(unpackSurvey(noisy.buffer)), arbitrary);
assert.throws(() => unpackSurvey(noisy.slice(0,-1).buffer), /atlas correction/);
const overflow = noisy.slice();
overflow.fill(255, -5);
assert.throws(() => unpackSurvey(overflow.buffer), /atlas correction/);
console.log("Lossless survey", sheets, "sheets", oldSize, "→", newSize);
