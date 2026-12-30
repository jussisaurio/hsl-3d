// One of the quick checks: npm run test:contracts
import { trafficRoutes } from "../tools/traffic-files.js";
import {
  strip,
  stripType,
} from "../domain/street-strips.js";
import { makeCars } from "../simulation/traffic-routes.js";
import { createHash } from "node:crypto";
import { test } from "node:test";
import { Group } from "three";
import { fixture } from "../domain/signal-plan.js";
import { stationTile, tileSize, tileKey } from "../domain/grid.js";
import { signalVertices } from "../signal-geometry.js";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { signalGeometry, signals } from "../signals.js";
import { sites, groupSignals } from "../signal-sites.js";
import { createTrafficSolver } from "../simulation/traffic-motion.js";
const advanceTraffic = createTrafficSolver();
import {
  phase,
  stopLines,
  compileStopLines,
} from "../simulation/signal-cycle.js";
import {
  stationPaint,
  tracedCrossing,
} from "../station-paint.js";
import { openRails } from "../road-strips.js";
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
const source = signalVertices(
  stationTile,
  (x, z) => 0.02 * x + 0.001 * z,
  transfer,
);
const packet = structuredClone(source, { transfer });
const poles = signalGeometry(packet);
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
  "bd9b4fda0e03d5deddd7aa4e76b8dbecef8c4e2e46da92d2a7376f2fdde6bf75",
);
console.log("Signal mesh bytes", bytes, "vertices", data.length / stride);
test("the transferred signal sphere matches Three's first draw of an older packet", () => {
  const { vertices, index } = packet;
  const legacy = signalGeometry({ vertices, index });
  assert.equal(legacy.boundingSphere, null);
  legacy.computeBoundingSphere();
  assert.deepEqual(poles.boundingSphere, legacy.boundingSphere);
});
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
const cars = makeCars(trafficRoutes(), true);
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
  // A driver takes a moment to notice the green and then sets off softly.
  for (let j = 0; j < 90; j++)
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
// Points on and beside the arrows of the photograph the paint was traced from.
const painted = (x, z) => {
  for (let i = 0; i < paint.length; i += 18) {
    if (stripType(paint[i + 5]) === strip.junction) continue;
    const side = (a, b) => (paint[i + b] - paint[i + a]) * (z - paint[i + a + 2]) - (paint[i + b + 2] - paint[i + a + 2]) * (x - paint[i + a]);
    const s = [side(0, 6), side(6, 12), side(12, 0)];
    if (s.every((v) => v > 0) || s.every((v) => v < 0)) return true;
  }
  return false;
};
for (const [x, z] of [[240.4, 422.65], [237.87, 423.17], [237.4, 423.75], [238.4, 423.5], [236.35, 423.65], // left
  [71.5, 425.45], [69, 424.75], [68.7, 424.55], [69.3, 424.9], [67.6, 425], // right
  [294.05, 432.46], [294.1, 432.09], [294.3, 431.45], [296.52, 432.05]]) assert(painted(x, z), `paint at ${x} ${z}`);
for (const [x, z] of [[237, 422.6], [236, 422.9], [239.6, 423.5], [238.4, 422.2], [68, 425.4], [70.6, 424.9], [295.25, 431.71], [295.39, 432.6]])
  assert(!painted(x, z), `no paint at ${x} ${z}`);
assert(tracedCrossing([223.42, 419.57]));
assert(!tracedCrossing([16.79, 337.51]));
assert.equal(openRails(paint).length, 0);
console.log(
  "Verified mapped signals, braking, release, terrain and lane clearance",
);

test("lights follow their survey tile, including zero bearings and a new generation", () => {
  const x = 2 * tileSize + 8,
    z = -tileSize + 19;
  const tiles = groupSignals([
    [11, x, z, -6, null, 0, 0],
    [12, 3, 5, 6, 0],
  ]);
  assert.equal(signalVertices(tileKey(1, -1), null, [], tiles), null);
  const height = (u, v) => {
    assert.deepEqual([u, v], [8, 19]);
    return 17;
  };
  const entry = { key: tileKey(2, -1) };
  const packet = signalVertices(entry.key, height, [], tiles);
  const central = signalVertices(stationTile, () => 0, [], tiles);
  const layer = new Group();
  const lights = signals(layer);
  lights.register(entry, packet);
  lights.register({ key: stationTile }, central);
  lights.warm(x, z, (mesh) => assert(!mesh.visible));
  assert.equal(layer.children.length, 1);
  const [mesh] = layer.children;
  const { position, fixture: tags } = mesh.geometry.attributes;
  const kinds = new Set();
  for (let i = 0; i < tags.count; i++) {
    kinds.add(tags.getX(i));
    assert(Math.abs(position.getX(i) - x) < 1);
    assert(Math.abs(position.getZ(i) - z) < 1);
    assert(position.getY(i) >= 17);
  }
  assert(kinds.has(fixture.walk) && kinds.has(fixture.tramGo));
  assert(!kinds.has(fixture.green));
  lights.update(x, z, 90, 48 * 100000 + 12.25);
  assert.equal(mesh.material.uniforms.junctionTime.value, 12.25);
  assert(mesh.visible);
  lights.update(x, z, 510, 48 * 100000 + 12.25);
  assert(mesh.visible);
  lights.update(x, z, 600, 48 * 100000 + 12.25);
  assert(!mesh.visible);
  let releases = 0;
  mesh.geometry.addEventListener("dispose", () => releases++);
  lights.register(entry);
  assert.equal(layer.children.length, 0);
  assert.equal(releases, 1);
  lights.register({ ...entry }, signalVertices(entry.key, height, [], tiles));
  lights.register(entry);
  lights.update(x, z, 90, 48 * 100000 + 12.25);
  assert.equal(layer.children.length, 1);
  assert.notEqual(layer.children[0], mesh);
  assert.equal(releases, 1);
  lights.update(3, 5, 90, 48 * 100000 + 12.25);
  assert(!layer.children[0].visible && layer.children[1].visible);
});

test("translated approaches follow the main and side phases across cycle boundaries", () => {
  const x = -2 * tileSize,
    z = 3 * tileSize;
  const car = { x: x - 6, z, dx: 1, dz: 0, speed: 2, half: 2, desired: 10 };
  const main = compileStopLines([[x, z, 0, 12]]);
  const side = compileStopLines([[x, z, 0, -12]]);
  for (const base of [-36, 12, 60]) {
    assert.equal(main({ ...car }, base), false);
    assert.equal(main({ ...car }, base + 26), true);
    assert.equal(side({ ...car }, base + 30.99), true);
    assert.equal(side({ ...car }, base + 31), false);
    assert.equal(side({ ...car }, base + 42), true);
    assert.equal(main({ ...car }, base + 47.99), true);
  }
});

test("an idle turn prepares signal geometry without publishing it or consuming a warm request", () => {
  const layer = new Group(), lights = signals(layer), entry = {};
  let reads = 0;
  const near = { ...packet, get vertices() { reads++; return packet.vertices; } };
  lights.register(entry, near);
  const { minX: x, minZ: z } = near.bounds;
  lights.update(x, z, 605, 0);
  lights.update(x, z, 590, 1);
  assert.equal(reads, 0);
  let sent;
  lights.prepare(x, z, mesh => { sent = mesh; });
  assert(sent?.isMesh);
  assert.equal(sent.parent, null);
  assert(reads > 0);
  const first = reads;
  lights.prepare(x, z, assert.fail);
  lights.update(x, z, 580, 2);
  assert.equal(reads, first);
  assert.equal(layer.children.length, 0);
  lights.register(entry);
  lights.update(x, z, 470, 3);
  assert.equal(layer.children.length, 0);
  lights.register(entry, near);
  lights.prepare(x, z);
  lights.update(x, z, 477, 3);
  assert(layer.children[0].visible);
  lights.register(entry);
  lights.register(entry, near);
  lights.prepare(x, z);
  const prepared = reads;
  let primed;
  lights.warm(x, z, (mesh) => { primed = mesh; });
  assert(primed && !primed.visible);
  lights.update(x, z, 477, 5);
  assert.equal(layer.children[0], primed);
  assert(primed.visible);
  assert.equal(reads, prepared);
  assert.equal(primed.material.uniforms.junctionTime.value, 5);
  lights.register(entry);
});
