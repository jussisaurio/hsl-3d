import { decodeStops } from "../street-stop-codec.js";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { benchSeed } from "../domain/street.js";
import { seaField } from "../sea-spectrum.js";
import { stopPages, readStops, stopGrid } from "../stop-grid.js";

const rows = JSON.parse(readFileSync("public/stops.json"));
const ids = JSON.parse(readFileSync("public/stop-ids.json"));
const decoded = decodeStops(JSON.parse(JSON.stringify(rows)));
const pages = stopPages(rows, ids);
const bytes = (data) => gzipSync(JSON.stringify(data), { level: 9 }).length;
let total = 0;
const restored = [];
for (const data of pages.values()) {
  total += bytes(data);
  for (const stop of readStops(JSON.parse(JSON.stringify(data)))) {
    const occupied = stop.shelter?.bench && benchSeed(stop.code);
    assert.equal(stop.poleId, occupied ? ids[stop.code] || undefined : undefined);
    assert(!restored[stop.rank]);
    restored[stop.rank] = {...stop,poleId:undefined};
  }
}
// Match the deployed JSON serialization, which canonicalizes signed zero.
assert.deepEqual(restored, decoded);
assert(total < 155000);
const requests = new Set();
let loaded = 0;
const grid = stopGrid(
  async (path) => {
    assert(!requests.has(path));
    requests.add(path);
    return pages.get(path) || [];
  },
  (n) => (loaded += n),
);
grid.prepare(195, 413);
await new Promise(setImmediate);
assert.deepEqual([...requests], ["/stops/0_0.pack"]);
assert(bytes(pages.get("/stops/0_0.pack")) < 10000);
for (const [x, z] of [
  [195, 413],
  [2760, 3010],
  [-2360, -2110],
  ...rows.filter((_, i) => i % 29 === 0),
]) {
  grid.prepare(x, z);
  await new Promise(setImmediate);
  const d = ({x:u,z:v}) => (u - x) ** 2 + (v - z) ** 2;
  const nearest = (stops) =>
    stops
      .filter((s) => d(s) < 540 ** 2)
      .sort((a, b) => d(a) - d(b) || (a.rank ?? 0) - (b.rank ?? 0))
      .slice(0, 64)
      .map((s) => s.code);
  assert.deepEqual(nearest(grid.nearby(x, z)), nearest(decoded));
}
assert(loaded <= rows.length);
console.log(
  "Restored stops",
  rows.length,
  "pages",
  pages.size,
  "gzip bytes",
  total,
);

// Compare RMS amplitude, periodic differences along each axis and the
// elevation/curvature relation against the original NumPy bake.
const reference = readFileSync("public/waves.bin");
const sea = seaField();
assert.deepEqual(sea, seaField());
assert.equal(sea.length, reference.length);
function measure(a, k) {
  let square = 0,
    dx = 0,
    dz = 0,
    cross = 0;
  for (let i = k; i < a.length; i += 4) {
    square += (a[i] - 127.5) ** 2;
    dx += (a[i] - a[(i & ~1023) | ((i + 4) & 1023)]) ** 2;
    dz += (a[i] - a[(i + 1024) % a.length]) ** 2;
    cross += (a[i] - 127.5) * (a[(i & ~3) + 2] - 127.5);
  }
  return [
    ...[square, dx, dz].map((x) => Math.sqrt(x / 65536)),
    cross / 65536 / 1369,
  ];
}
for (let k = 0; k < 4; k++) {
  const original = measure(reference, k),
    generated = measure(sea, k);
  for (let i = 0; i < 3; i++)
    assert(Math.abs(generated[i] / original[i] - 1) < 0.04);
  assert(Math.abs(generated[3] - original[3]) < 0.015);
}
console.log(
  "Sea slopes, height, curvature and spatial variation match reference tolerances",
);
