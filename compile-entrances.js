// Offline pavement topology for the two surveyed metro stairwells, the well of the
// escalators in the great hall and the open stairs of exits O, Q and R.
// Retain each original grid diagonal and split edges only at actual crossings.
import earcut from "earcut";
import { portals } from "./domain/station-entrances.js";
import { toWorld, well } from "./domain/great-hall.js";
import { holeAt, openStairs } from "./domain/open-stairs.js";
import { localTerrain } from "./terrain-blocks.js";
import { writeFileSync, readFileSync } from "node:fs";
import assert from "node:assert/strict";

const mesh = localTerrain(),
  index = mesh.index.array;
const positions = mesh.attributes.position;
const points = Array.from({ length: positions.count }, (_, i) => [
  positions.getX(i),
  positions.getZ(i),
]);
const changes = [],
  extra = [];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
const cross = (a, b) => a[0] * b[1] - a[1] * b[0];
function id(p) {
  const match = points.findIndex(
    (q) => Math.abs(q[0] - p[0]) + Math.abs(q[1] - p[1]) < 1e-7,
  );
  return match < 0 ? points.push(p) - 1 : match;
}
function edges(loop) {
  return loop.map((a, i) => [a, loop[(i + 1) % loop.length]]);
}
// Both loops run in the same direction. Keep the outside portions of
// the triangle and the reversed inside portions of the stairwell rim.
function difference(tri, rim) {
  const next = new Map();
  function cut(path, boundary, reverse) {
    for (const [a, b] of edges(path)) {
      const d = sub(b, a);
      const at = (t) => [a[0] + t * d[0], a[1] + t * d[1]];
      const stops = [0, 1];
      for (const [p, q] of edges(boundary)) {
        const e = sub(q, p),
          det = cross(d, e);
        if (!det) continue;
        const t = cross(sub(p, a), e) / det,
          u = cross(sub(p, a), d) / det;
        if (t > 0 && t < 1 && u > 0 && u < 1) stops.push(t);
      }
      stops.sort((a, b) => a - b);
      for (let j = 1; j < stops.length; j++) {
        const mid = at((stops[j - 1] + stops[j]) / 2);
        const inside = edges(boundary).every(
          ([p, q]) => cross(sub(q, p), sub(mid, p)) <= 0,
        );
        if (inside !== reverse) continue;
        const start = id(at(stops[j - 1])),
          end = id(at(stops[j]));
        next.set(reverse ? end : start, reverse ? start : end);
      }
    }
  }
  cut(tri, rim, false);
  cut(rim, tri, true);
  const out = [];
  while (next.size) {
    const ring = [];
    let i = next.keys().next().value;
    do {
      assert(next.has(i));
      ring.push(i);
      const j = next.get(i);
      next.delete(i);
      i = j;
    } while (i !== ring[0]);
    const indices = earcut(ring.flatMap((i) => points[i]));
    for (let k = 0; k < indices.length; k += 3)
      out.push(ring[indices[k]], ring[indices[k + 2]], ring[indices[k + 1]]);
  }
  return out;
}
const rims = portals.map(({ x, z, yaw, width }) => {
  const c = Math.cos(yaw),
    s = Math.sin(yaw),
    h = width / 2 - 0.37;
  return { x, z, rim: [
    [1.46, -h],
    [1.46, h],
    [9.19, h],
    [9.19, -h],
  ].map(([t, u]) => [x - t * s + u * c, z - t * c - u * s]) };
});
for (const [west, east, north, south] of [[well.west, well.east, well.north, well.south], ...openStairs.map(holeAt)]) {
  const [x, z] = toWorld((west + east) / 2, (south + north) / 2);
  rims.push({ x, z, rim: [[west, south], [east, south], [east, north], [west, north]].map((p) => toWorld(...p)) });
}
const cut = new Set();
for (const { x, z, rim } of rims) {
  for (let k = 0; k < index.length; k += 3) {
    const tri = Array.from(index.subarray(k, k + 3), (i) => points[i]);
    if (tri.some((p) => Math.abs(p[0] - x) > 26 || Math.abs(p[1] - z) > 26))
      continue;
    const out = difference(tri, rim);
    if (
      out.length === 3 &&
      out.every((i) => index.subarray(k, k + 3).includes(i))
    )
      continue;
    assert(out.length >= 3 && !cut.has(k));
    cut.add(k);
    changes.push([k, ...out.slice(0, 3)]);
    extra.push(...out.slice(3));
  }
}
const added = points.slice(positions.count).map((p) => p.map(Math.fround));
const file = new URL("./entrance-patch.json", import.meta.url);
const result = { added, changes, extra };
if (process.argv.includes("--write"))
  writeFileSync(file, JSON.stringify(result) + "\n");
else assert.deepEqual(result, JSON.parse(readFileSync(file)));
console.log({
  vertices: added.length,
  replaced: changes.length,
  additional: extra.length / 3,
});
