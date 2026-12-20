import { tileSize, tileKey } from "./domain/grid.js";
// Derive plausible right-hand traffic from mapped carriageways. These paths
// are decorative simulation data and are independent of the HSL live feed.
import { readFile, writeFile } from "node:fs/promises";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
const grades = { trunk: 5, primary: 4, secondary: 3, tertiary: 2, minor: 1 };
const nodes = new Map(),
  edges = new Map(),
  masks = [];
const key = (x, z) => Math.round(x * 32) + "," + Math.round(z * 32);
function link(a, b, grade, one) {
  const id = key(...a) + "/" + key(...b);
  if (edges.has(id)) return;
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
  if (d < 0.1) return;
  const dx = (b[0] - a[0]) / d,
    dz = (b[1] - a[1]) / d;
  const e = { id, a, b, d, dx, dz, grade, offset: one ? 0.25 : 1.75 };
  edges.set(id, e);
  for (const [p, side] of [
    [a, "out"],
    [b, "in"],
  ]) {
    const k = key(...p);
    if (!nodes.has(k)) nodes.set(k, { in: [], out: [] });
    nodes.get(k)[side].push(e);
  }
}
for (let tx = -2; tx < 2; tx++)
  for (let tz = -2; tz < 2; tz++) {
    const id = tileKey(tx, tz);
    const map = new VectorTile(
      new PbfReader(await readFile("public/tiles/" + id + ".pbf")),
    );
    const layer = map.layers.transportation;
    if (tx >= -1 && tx <= 0 && tz >= -1 && tz <= 0) {
      const data = await readFile("public/city/" + id + ".mask");
      const side = Math.sqrt(data.length);
      if (!side || !Number.isInteger(side)) throw Error("Invalid traffic mask " + id);
      masks.push({
        x: tx * tileSize,
        z: tz * tileSize,
        data, side, scale: side / tileSize,
      });
    }
    for (let i = 0; i < layer?.length; i++) {
      const f = layer.feature(i),
        p = f.properties;
      if (
        !grades[p.class] ||
        f.type !== 2 ||
        p.brunnel ||
        p.access ||
        p.layer ||
        p.ramp ||
        p.service ||
        p.surface === "unpaved"
      )
        continue;
      const k = tileSize / f.extent;
      for (const ring of f.loadGeometry()) {
        for (let j = 1; j < ring.length; j++) {
          const a = ring[j - 1],
            b = ring[j];
          const u = [tx * tileSize + a.x * k, tz * tileSize + a.y * k],
            v = [tx * tileSize + b.x * k, tz * tileSize + b.y * k];
          if (
            a.x + b.x < 0 ||
            a.y + b.y < 0 ||
            a.x + b.x >= 2 * f.extent ||
            a.y + b.y >= 2 * f.extent
          )
            continue;
          if (p.oneway !== -1) link(u, v, grades[p.class], p.oneway);
          if (!p.oneway || p.oneway === -1)
            link(v, u, grades[p.class], p.oneway);
        }
      }
    }
  }
// Match continuing streets at intersections. Avoid U-turns, sudden changes
// in road class and turns across oncoming lanes.
for (const node of nodes.values()) {
  const pairs = [];
  for (const a of node.in)
    for (const b of node.out) {
      const turn = a.dx * b.dx + a.dz * b.dz;
      const diff = Math.abs(a.grade - b.grade);
      if (turn > 0.77 && diff < 3)
        pairs.push({
          a,
          b,
          score: turn - 0.07 * diff - 0.1 * Math.abs(a.offset - b.offset),
        });
    }
  for (const { a, b } of pairs.sort((a, b) => b.score - a.score)) {
    if (a.next || b.prev) continue;
    a.next = b;
    b.prev = a;
  }
}
function blocked(x, z) {
  for (const m of masks) {
    const u = x - m.x,
      v = z - m.z;
    if (u >= 0 && u < tileSize && v >= 0 && v < tileSize)
      return m.data[Math.floor(u * m.scale) + m.side * Math.floor(v * m.scale)] > 0;
  }
  return false;
}
const routes = [];
function accept(chain) {
  if (!chain.length) return;
  const length = chain.reduce((s, e) => s + e.d, 0);
  const grade = chain.reduce((s, e) => s + e.d * e.grade, 0) / length;
  if (length < 580 || grade < 1.6) return;
  const coords = [];
  for (let i = 0; i <= chain.length; i++) {
    const a = chain[Math.max(0, i - 1)],
      b = chain[Math.min(i, chain.length - 1)];
    const [x, z] = i ? a.b : b.a;
    const den = Math.max(1.7, 1 + a.dx * b.dx + a.dz * b.dz);
    coords.push([
      x - (a.dz * a.offset + b.dz * b.offset) / den,
      z + (a.dx * a.offset + b.dx * b.offset) / den,
    ]);
  }
  const points = [];
  for (let i = 0; i < coords.length - 1; i++) {
    const a = coords[i],
      b = coords[i + 1],
      n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 4);
    for (let j = 0; j < n; j++) {
      const x = a[0] + ((b[0] - a[0]) * j) / n,
        z = a[1] + ((b[1] - a[1]) * j) / n;
      if (
        blocked(x, z) ||
        blocked(x + 0.8, z) ||
        blocked(x - 0.8, z) ||
        blocked(x, z + 0.8) ||
        blocked(x, z - 0.8)
      )
        return;
    }
    points.push(...a.map((v) => Math.round(v * 10)));
  }
  points.push(...coords.at(-1).map((v) => Math.round(v * 10)));
  routes.push([Math.round(grade), points]);
}
for (const edge of edges.values()) {
  if (edge.prev) continue;
  const path = [];
  for (let s = edge; s && !s.used; s = s.next) {
    s.used = true;
    path.push(s);
  }
  accept(path);
}
console.log(
  "Routes",
  routes.length,
  "inner paths",
  routes.filter(([, a]) =>
    a.some(
      (x, i) => i % 2 === 0 && Math.hypot(x - 1600, a[i + 1] - 3600) < 8500,
    ),
  ).length,
);
await writeFile("public/traffic.json", JSON.stringify(routes));
