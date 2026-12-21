import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { gunzipSync, gzipSync } from "node:zlib";
import { loadImage } from "@napi-rs/canvas";
import { packReplay, openReplay } from "../replay-codec.js";
import { splitReplay } from "../replay-columns.js";
import { sample } from "../timeline.js";
import { openingPhoto } from "../mobile-assets.js";
import {
  flatRegion,
  flatSteps,
  openingRegions,
  openingPhotos,
  mapRegion,
  regionAxis,
} from "../opening-region.js";
import { terrainMesh } from "../terrain-mesh.js";
import { regionSteps } from "../terrain-grid.js";

const rows = JSON.parse(readFileSync("public/replay.json"));
const [{columns, ...metadata}, remaining] = splitReplay(rows);
const head = gzipSync(packReplay(columns, metadata), { level: 9 });
const tail = gzipSync(packReplay(remaining), { level: 9 });
assert(head.length < 28000 && head.length + tail.length < 150000);
const firstPart = openReplay(Uint8Array.from(gunzipSync(head)).buffer);
const first = firstPart.metadata;
const collected = new Map(),
  expected = new Map();
const insert =
  (map) =>
  (...row) => {
    if (!map.has(row[2])) map.set(row[2], []);
    map.get(row[2]).push(row);
  };
for (const row of rows) insert(expected)(...row);
firstPart.read(insert(collected));
assert.equal(first.start, rows[Math.floor(rows.length * 0.005)][0]);
assert.equal(first.end, rows.at(-1)[0]);
function stream(points) {
  return {
    mode: points[0][1],
    id: points[0][2],
    points: points.map(([time, , , line, to, x, z, angle, speed, delay]) => ({
      time,
      line,
      to,
      x,
      z,
      angle: angle || 0,
      speed,
      delay,
    })),
  };
}
let comparisons = 0;
for (const [id, points] of expected) {
  const original = stream(points);
  const loaded = collected.has(id) && stream(collected.get(id));
  for (let t = first.start + 4; t < first.cutoff - 1; t += 0.25) {
    assert.deepEqual(
      loaded ? sample(loaded, t, false) : null,
      sample(original, t, false),
    );
    comparisons++;
  }
}
openReplay(Uint8Array.from(gunzipSync(tail)).buffer).read(insert(collected));
assert.deepEqual([...collected], [...expected]);
console.log(
  "Replay opening and total bytes",
  head.length,
  head.length + tail.length,
  "exact samples",
  comparisons,
);
assert.deepEqual(openingRegions, {"1165-592":[-2,-3],"1166-592":[1,-3]});
assert.deepEqual(openingPhotos(), [
  "/opening/1165-592.webp", "/opening/1166-592.webp",
  "/region/1165-593.webp", "/region/1166-593.webp",
]);
let bytes = 0;
for (const [key, axes] of Object.entries(openingRegions)) {
  const source = readFileSync("public/region/" + key + ".webp");
  const photo = await openingPhoto(key, source);
  bytes += photo.length;
  const image = await loadImage(photo);
  const [x, z] = axes.map(regionAxis);
  assert.deepEqual([image.width, image.height], [x.size, z.size]);
  const geometry = terrainMesh(9728, regionSteps, true);
  const flat = flatRegion(9728);
  assert.equal(flat.attributes.position.count, 81);
  assert.equal(flat.index.count, 384);
  for (const y of flat.attributes.position.array.filter((_, i) => i % 3 === 1))
    assert.equal(y, -2);
  const flatUV = flat.attributes.uv;
  const flatOriginal = flatUV.array.slice();
  mapRegion(flat, flatSteps, key);
  const original = geometry.attributes.uv.array.slice();
  mapRegion(geometry, regionSteps, key);
  const uv = geometry.attributes.uv;
  for (let i = 0; i < uv.count; i++) {
    for (const [axis, pos, u] of [
      [x, geometry.attributes.position.getX(i), uv.getX(i)],
      [z, geometry.attributes.position.getZ(i), 1 - uv.getY(i)],
    ]) {
      const px = (pos * 1024) / 9728;
      const expected =
        axis.edge === axis.split
          ? Math.min(px, axis.edge) + Math.max(px - axis.split, 0) / 8
          : Math.min(px, axis.split) / 8 + Math.max(px - axis.split, 0);
      assert(Math.abs(u * axis.size - expected) < 0.0001);
    }
  }
  // Interpolation across the smaller mesh must reproduce every survey UV.
  for (let i = 0; i < uv.count; i++) {
    const u = ((i % (regionSteps + 1)) * flatSteps) / regionSteps;
    const v = (Math.floor(i / (regionSteps + 1)) * flatSteps) / regionSteps;
    const col = Math.min(flatSteps - 1, Math.floor(u)),
      row = Math.min(flatSteps - 1, Math.floor(v));
    const j = row * (flatSteps + 1) + col;
    const xValue =
      flatUV.getX(j) + (flatUV.getX(j + 1) - flatUV.getX(j)) * (u - col);
    const yValue =
      flatUV.getY(j) +
      (flatUV.getY(j + flatSteps + 1) - flatUV.getY(j)) * (v - row);
    assert(
      Math.abs(xValue - uv.getX(i)) < 1e-7 &&
        Math.abs(yValue - uv.getY(i)) < 1e-7,
    );
  }
  mapRegion(flat, flatSteps);
  assert.deepEqual(flatUV.array, flatOriginal);
  mapRegion(geometry, regionSteps);
  assert.deepEqual(uv.array, original);
}
assert(bytes < 55000);
console.log("Opening ground bytes", bytes);
