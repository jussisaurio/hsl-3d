// Lay out where simulated cyclists ride and where shared scooters stand.
// The tracks and quiet streets are the mapped ones. Who rides there and which
// scooters were left behind are illustrative.
import "./tools/in-turn.js";
import { trafficRoutes } from "./tools/traffic-files.js";
import { readFile, writeFile } from "node:fs/promises";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { localTile, tileKey, tileSize } from "./domain/grid.js";
import { roadWidths } from "./domain/street-strips.js";
import { makeCars } from "./simulation/traffic-routes.js";
import { clearances } from "./domain/parking.js";
import { footprints, unpackKit } from "./domain/street-kit.js";

const json = async (path) => JSON.parse(await readFile(path));
const cell = 20;
const index = () => {
  const map = new Map();
  return {
    add(item, x0, z0, x1 = x0, z1 = z0) {
      for (let a = Math.floor(Math.min(x0, x1) / cell); a <= Math.floor(Math.max(x0, x1) / cell); a++)
        for (let b = Math.floor(Math.min(z0, z1) / cell); b <= Math.floor(Math.max(z0, z1) / cell); b++) {
          const k = a + "," + b;
          if (map.has(k)) map.get(k).push(item);
          else map.set(k, [item]);
        }
    },
    *near(x, z) {
      const a = Math.floor(x / cell), b = Math.floor(z / cell);
      for (let i = a - 1; i <= a + 1; i++) for (let j = b - 1; j <= b + 1; j++) yield* map.get(i + "," + j) ?? [];
    },
  };
};
const segment = ([x, z], [u, v], extra) => {
  const d = Math.hypot(u - x, v - z);
  return { x, z, dx: (u - x) / d, dz: (v - z) / d, d, ...extra };
};
const distance = (s, x, z) => {
  const t = Math.max(0, Math.min(s.d, (x - s.x) * s.dx + (z - s.z) * s.dz));
  return Math.hypot(x - s.x - t * s.dx, z - s.z - t * s.dz);
};
const lanes = index(), roads = index(), houses = index(), crossings = index(), stands = [];
const seenLane = new Set();
for (const { samples } of makeCars(trafficRoutes())) {
  if (seenLane.has(samples)) continue;
  seenLane.add(samples);
  for (let i = 5; i < samples.length; i += 5) {
    const a = [samples[i - 5], samples[i - 4]], b = [samples[i], samples[i + 1]];
    lanes.add(segment(a, b), ...a, ...b);
  }
}
for (const [key, points] of Object.entries(await json("public/crossings.json"))) {
  const [tx, tz] = localTile(key);
  for (const [a, b] of points) crossings.add([tx * tileSize + a, tz * tileSize + b], tx * tileSize + a, tz * tileSize + b);
}
// Benches, planters and racks that already stand on the pavement.
const pieces = index(), bytes = await readFile("public/street-kit.bin");
for (const [key, rows] of unpackKit(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length)).pieces) {
  const [tx, tz] = localTile(key);
  for (const { x, z, yaw, kind } of rows) {
    const at = [tx * tileSize + x, tz * tileSize + z];
    pieces.add([...at, Math.cos(yaw), Math.sin(yaw), ...footprints[kind]], ...at);
  }
}
const furnished = (x, z, room) => [...pieces.near(x, z)].some(([a, b, c, s, long, deep]) =>
  Math.abs((x - a) * c + (z - b) * s) < long + room && Math.abs((z - b) * c - (x - a) * s) < deep + room);
const edges = new Map(), nodes = new Map();
const key = ([x, z]) => Math.round(x * 16) + "," + Math.round(z * 16);
let blocked = 0;
function link(a, b, offset, street) {
  const id = key(a) + "/" + key(b);
  if (edges.has(id)) return;
  const e = segment(a, b, { id, a, b, offset, street });
  if (!(e.d > 0.1)) return;
  // Leave out whatever runs along a simulated lane. Crossing one is fine.
  for (let t = 0; t <= e.d; t += Math.max(1, Math.min(4, e.d / 2))) {
    const x = a[0] + e.dx * t, z = a[1] + e.dz * t;
    for (const s of lanes.near(x, z))
      if (Math.abs(s.dx * e.dx + s.dz * e.dz) > 0.8 && distance(s, x, z) < (street ? 4.5 : 3)) return;
  }
  // Steer past a bollard or a planter while there is room on the track.
  e.offset = [offset, 0.3, 0.9, 0, 1.2, -0.3].find((o) => {
    for (let t = 0; t <= e.d; t += 1)
      if (furnished(a[0] + e.dx * t - e.dz * o, a[1] + e.dz * t + e.dx * o, 0.35)) return false;
    return true;
  });
  if (e.offset === undefined) return void blocked++;
  edges.set(id, e);
  for (const [p, side] of [[a, "out"], [b, "in"]]) {
    const k = key(p);
    if (!nodes.has(k)) nodes.set(k, { in: [], out: [] });
    nodes.get(k)[side].push(e);
  }
}
// The same part of town that has simulated cars.
for (let tx = -2; tx < 2; tx++)
  for (let tz = -2; tz < 2; tz++) {
    const { layers } = new VectorTile(new PbfReader(await readFile(`public/tiles/${tileKey(tx, tz)}.pbf`)));
    const left = tx * tileSize, top = tz * tileSize;
    const read = (f) => f.loadGeometry().map((ring) => ring.map((p) => [left + (p.x * tileSize) / f.extent, top + (p.y * tileSize) / f.extent]));
    for (let i = 0; i < layers.building?.length; i++)
      for (const ring of read(layers.building.feature(i))) {
        const xs = ring.map(([x]) => x), zs = ring.map(([, z]) => z);
        houses.add(ring, Math.min(...xs), Math.min(...zs), Math.max(...xs), Math.max(...zs));
      }
    for (let i = 0; i < layers.poi?.length; i++) {
      const f = layers.poi.feature(i);
      if (f.properties.subclass !== "bicycle_parking") continue;
      const [[[x, z]]] = read(f);
      if (x >= left && z >= top && x < left + tileSize && z < top + tileSize) stands.push([x, z]);
    }
    for (let i = 0; i < layers.transportation?.length; i++) {
      const f = layers.transportation.feature(i), p = f.properties;
      if (f.type !== 2 || p.brunnel || p.layer || p.ramp) continue;
      const half = roadWidths[p.class] / 2, track = p.subclass === "cycleway";
      const quiet = p.class === "minor" && !p.access && p.surface !== "unpaved" && !["no", "use_sidepath"].includes(p.bicycle);
      for (const path of read(f))
        for (let j = 1; j < path.length; j++) {
          const a = path[j - 1], b = path[j];
          if (half) roads.add(segment(a, b, { half }), ...a, ...b);
          if (!track && !quiet) continue;
          const mx = (a[0] + b[0]) / 2 - left, mz = (a[1] + b[1]) / 2 - top;
          if (mx < 0 || mz < 0 || mx >= tileSize || mz >= tileSize) continue;
          // Keep right of the middle. Parked cars leave 1.5 m of a quiet street.
          if (p.oneway !== -1) link(a, b, 0.6, !track);
          if (!p.oneway || p.oneway === -1) link(b, a, 0.6, !track);
        }
    }
  }
for (const node of nodes.values()) {
  const pairs = [];
  for (const a of node.in) for (const b of node.out) {
    const turn = a.dx * b.dx + a.dz * b.dz;
    if (turn > 0.2) pairs.push({ a, b, score: turn - (a.street === b.street ? 0 : 0.3) });
  }
  for (const { a, b } of pairs.sort((p, q) => q.score - p.score || (p.a.id + p.b.id < q.a.id + q.b.id ? -1 : 1))) {
    if (a.next || b.prev) continue;
    a.next = b;
    b.prev = a;
  }
}
// Drop points that a rider would not notice.
function simplify(points, tolerance) {
  const keep = new Set([0, points.length - 1]), stack = [[0, points.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop(), s = segment(points[a], points[b]);
    let far = tolerance, at;
    for (let i = a + 1; i < b; i++) {
      const d = s.d > 0.1 ? distance(s, ...points[i]) : Math.hypot(points[i][0] - s.x, points[i][1] - s.z);
      if (d > far) [far, at] = [d, i];
    }
    if (at) keep.add(at), stack.push([a, at], [at, b]);
  }
  return points.filter((_, i) => keep.has(i));
}
const paths = [];
let metres = 0;
for (const edge of edges.values()) {
  if (edge.prev) continue;
  const chain = [];
  for (let e = edge; e && !e.used; e = e.next) (e.used = true), chain.push(e);
  const length = chain.reduce((sum, e) => sum + e.d, 0);
  // Quiet streets carry fewer riders, so a long one is needed to matter.
  if (length < (chain.some((e) => !e.street) ? 140 : 260)) continue;
  const points = [];
  for (let i = 0; i <= chain.length; i++) {
    const a = chain[Math.max(0, i - 1)], b = chain[Math.min(i, chain.length - 1)], [x, z] = i ? a.b : b.a;
    const den = Math.max(1.2, 1 + a.dx * b.dx + a.dz * b.dz);
    points.push([x - ((a.dz + b.dz) * a.offset) / den, z + ((a.dx + b.dx) * a.offset) / den]);
  }
  metres += length;
  const kept = simplify(points, 0.25).map((p) => p.map((v) => Math.round(v * 10)));
  // The first point in decimetres, then steps from point to point.
  paths.push(kept.flatMap(([x, z], i) => (i ? [x - kept[i - 1][0], z - kept[i - 1][1]] : [x, z])));
}
paths.sort((a, b) => a[0] - b[0] || a[1] - b[1]);

function within(ring, x, z) {
  let odd = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [a, b] = ring[i], [c, d] = ring[j];
    if (b > z !== d > z && x < ((c - a) * (z - b)) / (d - b) + a) odd = !odd;
  }
  return odd;
}
// Scooters stand on the pavement at the kerb, square to the street, close to
// a mapped bicycle stand but not on it.
const scooters = [];
const riders = index();
for (const e of edges.values()) if (e.used) riders.add(e, ...e.a, ...e.b);
const spot = (x, z) => Math.abs(Math.sin(x * 12.9898 + z * 78.233) * 43758.5453) % 1;
for (const [sx, sz] of stands.sort((a, b) => a[0] - b[0] || a[1] - b[1])) {
  if (spot(sx, sz) > 0.42) continue;
  let best;
  for (const s of roads.near(sx, sz)) {
    if (s.half < 3.5 || s.half > 6) continue;
    const d = distance(s, sx, sz) - s.half;
    if (d < 9 && (!best || d < best.d)) best = { s, d };
  }
  if (!best) continue;
  const { s } = best, side = Math.sign((sz - s.z) * s.dx - (sx - s.x) * s.dz) || 1;
  const count = 3 + Math.floor(spot(sz, sx) * 4), pitch = 0.62;
  const along = (sx - s.x) * s.dx + (sz - s.z) * s.dz;
  for (const shift of [2.5, -2.5, 4.5, -4.5]) {
    const t = along + shift + Math.sign(shift) * (count * pitch) / 2, out = side * (s.half + 0.85);
    const x = s.x + s.dx * t - s.dz * out, z = s.z + s.dz * t + s.dx * out;
    const ends = [-1, -0.5, 0, 0.5, 1].map((k) => [x + (s.dx * k * (count + 1) * pitch) / 2, z + (s.dz * k * (count + 1) * pitch) / 2]);
    const free = ends.every(([a, b]) => !furnished(a, b, 0.7) &&
      [...roads.near(a, b)].every((r) => distance(r, a, b) > r.half + 0.7) &&
      [...riders.near(a, b)].every((r) => distance(r, a, b) > 1.9) &&
      [...houses.near(a, b)].every((ring) => !within(ring, a, b)) &&
      [...crossings.near(a, b)].every((c) => Math.hypot(c[0] - a, c[1] - b) > clearances.crossing));
    if (!free || scooters.some((o) => Math.hypot(o[0] / 10 - x, o[1] / 10 - z) < 12)) continue;
    scooters.push([Math.round(x * 10), Math.round(z * 10), Math.round(Math.atan2(s.dz, s.dx) * 1000), count * side]);
    break;
  }
}
await writeFile(process.argv[2] ?? "public/cycling.json", JSON.stringify({ paths, scooters }));
console.log("Cycle paths", paths.length, "km", (metres / 1000).toFixed(1), "behind furniture", blocked, "scooter groups", scooters.length);
