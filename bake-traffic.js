import { project, tileSize, tileKey } from "./domain/grid.js";
// Derive plausible right-hand traffic from mapped carriageways. These paths
// are decorative simulation data and are independent of the HSL live feed.
import { readdir, readFile, writeFile } from "node:fs/promises";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { parseRouteFile } from "./domain/route-assets.js";
import { roadWidths } from "./domain/street-strips.js";
import { addDecks, deckHeight } from "./deck-height.js";
import { filletCorner, laneOffset, turnable } from "./domain/lane-layout.js";
// Cars cross the bridges that stand above the water, see bake-decks.py.
addDecks(JSON.parse(await readFile("public/decks.json")));
const grades = { trunk: 5, primary: 4, secondary: 3, tertiary: 2, minor: 1 };
const nodes = new Map(),
  edges = new Map(),
  masks = [];
const key = (x, z) => Math.round(x * 32) + "," + Math.round(z * 32);
// Tram lines by 20 m cell. A lane never shares their part of the street.
const tramCells = new Map();
for (const name of await readdir("public/routes")) {
  if (parseRouteFile(name)?.mode !== "tram") continue;
  for (const { line } of JSON.parse(await readFile("public/routes/" + name))) {
    const path = line.map(([a, b]) => project(a, b));
    for (let i = 1; i < path.length; i++) {
      const [x, z] = path[i - 1], [u, v] = path[i], d = Math.hypot(u - x, v - z);
      if (d < 0.1) continue;
      const s = { x, z, dx: (u - x) / d, dz: (v - z) / d, d };
      const from = [Math.min(x, u), Math.min(z, v)], to = [Math.max(x, u), Math.max(z, v)];
      for (let a = Math.floor(from[0] / 20) - 1; a <= Math.floor(to[0] / 20) + 1; a++)
        for (let b = Math.floor(from[1] / 20) - 1; b <= Math.floor(to[1] / 20) + 1; b++) {
          const k = a + "," + b;
          if (!tramCells.has(k)) tramCells.set(k, []);
          tramCells.get(k).push(s);
        }
    }
  }
}
const tramsNear = (x, z) => tramCells.get(Math.floor(x / 20) + "," + Math.floor(z / 20)) ?? [];
let moved = 0, given = 0;
function link(a, b, grade, one, half) {
  const id = key(...a) + "/" + key(...b);
  if (edges.has(id)) return;
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
  if (d < 0.1) return;
  const dx = (b[0] - a[0]) / d,
    dz = (b[1] - a[1]) / d;
  const offset = laneOffset({ a, b, d, dx, dz }, one ? 0.25 : 1.75, half, tramsNear);
  // The tracks leave no room for a car on this side of the street.
  if (offset === undefined) return void given++;
  if (offset !== (one ? 0.25 : 1.75)) moved++;
  const e = { id, a, b, d, dx, dz, grade, offset };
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
        (p.brunnel && p.brunnel !== "bridge") ||
        p.access ||
        (p.layer && !p.brunnel) ||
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
          if (p.brunnel && !deckHeight((u[0] + v[0]) / 2, (u[1] + v[1]) / 2, 0, undefined, undefined, 0)) continue;
          if (p.oneway !== -1) link(u, v, grades[p.class], p.oneway, roadWidths[p.class] / 2);
          if (!p.oneway || p.oneway === -1)
            link(v, u, grades[p.class], p.oneway, roadWidths[p.class] / 2);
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
// Whoever finds no road ahead turns at the junction, as at the foot of a
// side street. The corner needs room for a rounded path on both streets.
let turns = 0;
for (const node of nodes.values())
  for (const a of node.in) {
    if (a.next) continue;
    const b = node.out
      .filter((b) => !b.prev && turnable(a, b))
      .sort((p, q) => Math.abs(a.grade - p.grade) - Math.abs(a.grade - q.grade) || (p.id < q.id ? -1 : 1))[0];
    if (!b) continue;
    a.next = b;
    b.prev = a;
    turns++;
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
const routes = [], sides = new Set();
function accept(chain) {
  if (!chain.length) return;
  const length = chain.reduce((s, e) => s + e.d, 0);
  const grade = chain.reduce((s, e) => s + e.d * e.grade, 0) / length;
  // Side streets carry the drivers who turn. Cars park along them, so these
  // drivers keep to the middle and all go one way.
  const side = grade < 1.6;
  if (length < (side ? 300 : 360)) return;
  if (side) {
    if (!chain.some((e, i) => i && chain[i - 1].dx * e.dx + chain[i - 1].dz * e.dz < 0.77)) return;
    const reverse = ({ id }) => id.split("/").reverse().join("/");
    if (chain.some((e) => sides.has(reverse(e)))) return;
    for (const e of chain) {
      sides.add(e.id);
      if (e.offset <= 1.75) e.offset = Math.min(e.offset, 0.2);
    }
  }
  let coords = [];
  for (let i = 0; i <= chain.length; i++) {
    const a = chain[Math.max(0, i - 1)],
      b = chain[Math.min(i, chain.length - 1)];
    const [x, z] = i ? a.b : b.a;
    const dot = a.dx * b.dx + a.dz * b.dz, turn = dot < 0.77;
    if (turn) {
      // Where the two lanes cross, whatever the offset of either.
      const sin = a.dx * b.dz - a.dz * b.dx;
      const t = (a.offset * dot - b.offset) / sin;
      coords.push([x - a.dz * a.offset + a.dx * t, z + a.dx * a.offset + a.dz * t, true]);
    } else {
      const den = Math.max(1.7, 1 + dot);
      coords.push([
        x - (a.dz * a.offset + b.dz * b.offset) / den,
        z + (a.dx * a.offset + b.dx * b.offset) / den,
      ]);
    }
  }
  // Lanes of different offset can cross behind a corner. Nobody turns there.
  const back = chain.findIndex((e, i) =>
    (coords[i + 1][0] - coords[i][0]) * e.dx + (coords[i + 1][1] - coords[i][1]) * e.dz < (coords[i][2] || coords[i + 1][2] ? 7 : 0));
  if (back >= 0) {
    accept(chain.slice(0, back));
    accept(chain.slice(back + 1));
    return;
  }
  coords = coords.flatMap((p, i) => (p[2] ? filletCorner(coords[i - 1], p, coords[i + 1]) : [p]));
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
console.log("Lanes moved off tram tracks", moved, "given up", given, "turns", turns);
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
await writeFile(process.argv[2] ?? "public/traffic.json", JSON.stringify(routes));
