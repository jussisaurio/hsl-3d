import { strip, stripCode, stripType, stripWidth } from "../domain/street-strips.js";
import { makeCars } from "../simulation/traffic-routes.js";
import { createHash } from "node:crypto";
import { signalVertices } from "../signal-geometry.js";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { signalGeometry } from "../signals.js";
import { sites } from "../signal-sites.js";
import { createTrafficSolver } from "../simulation/traffic-motion.js";
const advanceTraffic = createTrafficSolver();
import { phase, stopLines } from "../simulation/signal-cycle.js";
import {
  stationPaint,
  crossingRails,
  tracedCrossing,
} from "../station-paint.js";
import { sampleTile, drape, localHeight } from "../surface.js";

const exported = JSON.parse(readFileSync("public/signal-sites.json"));
assert.deepEqual(
  exported,
  sites.map(([node, x, z, , motor, walk, tram]) => ({
    node,
    x,
    z,
    motor_vehicle: motor != null,
    foot: walk != null,
    tram: tram != null,
  })),
);
const transfer = [];
const source = signalVertices((x, z) => 0.02 * x + 0.001 * z, transfer);
const poles = signalGeometry(structuredClone(source, { transfer }));
assert.equal(source.vertices.byteLength + source.index.byteLength, 0);
const { array: indices } = poles.index;
const { array: data, stride } = poles.attributes.position.data;
assert(indices instanceof Uint16Array);
assert.equal(indices.length, 38436);
assert.equal(stride, 10);
const bytes = indices.byteLength + data.byteLength;
assert(bytes <= 755000);
// Expand in original draw order. Hash all ten Float32 values per corner,
// including hard edges, cycle offsets and local coordinates for lamp icons.
const expanded = new Float32Array(indices.length * stride);
indices.forEach((v, i) => {
  assert(v < data.length / stride);
  expanded.set(data.subarray(v * stride, (v + 1) * stride), i * stride);
});
assert.equal(
  createHash("sha256").update(expanded).digest("hex"),
  "bfe8f7f365ae8830358679de44f963be6be4915351915f6ec81f05e7ecaa28ba",
);
console.log("Signal mesh bytes", bytes, "vertices", data.length / stride);
assert.equal(new Set(sites.map((p) => p[0])).size, 40);
const f = poles.attributes.fixture;
assert(f.data.array.every(Number.isFinite));
assert(f.count <= 17000);
for (const [id, x, z, , motor, walk, tram] of sites) {
  const kinds = new Set();
  for (let i = 0; i < f.count; i++) {
    const p = poles.attributes.position;
    if (Math.hypot(p.getX(i) - x, p.getZ(i) - z) < 0.7) kinds.add(f.getX(i));
  }
  for (const [angle, k] of [
    [motor, 3],
    [walk, 6],
    [tram, 8],
  ])
    if (angle != null) assert(kinds.has(k), id);
}
const cars = makeCars(JSON.parse(readFileSync("public/traffic.json")), true);
const paths = new Set(cars.map((c) => c.path));
for (const path of paths) {
  for (const p of path) {
    if (p.x < 10 || p.x > 370 || p.z < 280 || p.z > 485) continue;
    for (const [, x, z] of sites) assert(Math.hypot(x - p.x, z - p.z) > 1.5);
  }
}
for (const [x, z, yaw, offset] of stopLines) {
  // Start one car 24 m upstream at the beginning of amber.
  let sample,
    error = Infinity;
  for (const path of paths)
    for (const [i, p] of path.entries()) {
      if (p.dx * Math.cos(yaw) + p.dz * Math.sin(yaw) < 0.86) continue;
      const d = Math.hypot(p.x - x, p.z - z);
      if (d < error) {
        sample = { path, i };
        error = d;
      }
    }
  assert(error < 3, JSON.stringify({ x, z, error }));
  const c = {
    ...cars.find((c) => c.path === sample.path),
    t: 2 * sample.i - 24,
    speed: 8,
    alpha: 1,
  };
  const start = 26 + offset;
  for (let j = 0; j < 440; j++) {
    const now = start + j * 0.05;
    assert(phase(now, offset) >= 26);
    assert.equal(
      advanceTraffic([c], { x, z, radius: 200, dt: 0.05, vehicles: [], now })
        .length,
      1,
    );
  }
  const gap = (x - c.x) * Math.cos(yaw) + (z - c.z) * Math.sin(yaw) - c.half;
  assert(gap > 0.6 && gap < 1.3, JSON.stringify({ x, z, gap }));
  assert(c.speed < 0.01 && c.braking);
  const stop = c.t;
  for (let j = 0; j < 60; j++)
    advanceTraffic([c], {
      x,
      z,
      radius: 200,
      dt: 0.05,
      vehicles: [],
      now: start + 22 + j * 0.05,
    });
  assert(c.t - stop > 6);
}
const paint = stationPaint();
assert(paint.every(Number.isFinite));
assert.equal(paint.length % 36, 0);
const grid = sampleTile(0, 0, (x, z) => Math.sin(x * 0.04) + z * 0.005);
const bands = drape(paint, grid);
for (let i = 0; i < bands.length; i += 6)
  assert(
    Math.abs(bands[i + 1] - localHeight(grid, bands[i], bands[i + 2]) - 0.018) <
      1e-5,
  );
assert(tracedCrossing([223.42, 419.57]));
assert(!tracedCrossing([16.79, 337.51]));
const rail = new Float32Array(36);
for (let i = 0; i < 36; i += 6) rail.set([224, 0, 430, 0, 0, stripCode(strip.tram, 0.83)], i);
const result = crossingRails(rail);
assert.equal(result.length, rail.length);
assert.equal(stripType(result[5]), strip.exposedTram);
assert.equal(stripWidth(result[5]), 0.83);
assert.equal(crossingRails(paint).length, 0);
console.log(
  "Verified mapped signals, braking, release, terrain and lane clearance",
);

import { carModel } from "../traffic.js";
for (const close of [false, true]) {
  const car = carModel(close);
  const { position, normal, finish } = car.attributes;
  assert(position.count <= 3 * (close ? 1800 : 380));
  assert.equal(position.count, normal.count);
  assert.equal(position.count, finish.count);
  assert(position.array.every(Number.isFinite));
  assert(normal.array.every(Number.isFinite));
  car.computeBoundingBox();
  assert(car.boundingBox.min.y >= 0 && car.boundingBox.min.y < 0.03);
  assert(car.boundingBox.max.y > 1.45 && car.boundingBox.max.y < 1.53);
  assert(car.boundingBox.min.z >= -2.25 && car.boundingBox.max.z < 2.25);
  for (const side of [-1, 1]) {
    const kind = side < 0 ? 4 : 3;
    assert(
      finish.array.some((k, i) => k === kind && side * position.getZ(i) > 2.1),
    );
  }
}
