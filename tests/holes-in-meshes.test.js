import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { clipCorners, clipHouses, clipIndexed } from "../domain/tile-clip.js";
import { spanHalf } from "../bridge-model.js";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { markedStrips, roads } from "../road-strips.js";
import { holedStrips, strip, stripCode, stripType, vertexStride, wholeStrips } from "../domain/street-strips.js";
import { sampleTile } from "../surface.js";
import { roadMesh } from "../tile-bounds.js";
import { gate } from "../domain/passage.js";
import { islandTile } from "../domain/survey-landmarks.js";
import { faces, openGate } from "../gate-opening.js";
import { readSheet } from "../survey-sheet.js";

const area = (list) => { let sum = 0; for (let k = 2; k < list.length; k++) { const [a, b, c] = [list[0], list[k - 1], list[k]], u = b.map((n, i) => n - a[i]), v = c.map((n, i) => n - a[i]); sum += Math.hypot(u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]) / 2; } return sum; };

test("a triangle ends at the edge of its tile, and neighbours share the cut", () => {
  const inside = [[1, 0, 1], [5, 0, 1], [1, 0, 5]];
  assert.equal(clipCorners(inside, 10), inside);
  assert.deepEqual(clipCorners([[11, 0, 1], [15, 0, 1], [11, 0, 5]], 10), []);
  const wall = [[8.13, 0.2, 3.3], [8.13, 9.7, 3.3], [13.41, 9.7, 4.1]];
  const here = clipCorners(wall, 10), there = clipCorners(wall.map(([x, y, z]) => [x - 10, y, z]), 10);
  assert.ok(Math.abs(area(here) + area(there) - area(wall)) < 1e-9);
  const cut = (list, x) => list.filter((p) => p[0] === x).map(([, y, z]) => [y, z].map((n) => n.toFixed(9)).join()).sort();
  assert.equal(cut(here, 10).length, 2);
  assert.deepEqual(cut(here, 10), cut(there, 0));
  // Around a corner of the tile: what is left of x + z < 5 is half a square.
  assert.ok(Math.abs(area(clipCorners([[-10, 1, -10], [15, 1, -10], [-10, 1, 15]], 10)) - 12.5) < 1e-9);
});

test("houses keep their walls and lose what lies outside", () => {
  const houses = { xyz: new Float32Array([1, 0, 1, 5, 0, 1, 1, 0, 5, 8, 0, 1, 14, 0, 1, 8, 0, 5, 12, 0, 1, 15, 0, 1, 12, 0, 5]), normals: new Int8Array([...Array(9).fill([0, 127, 0]).flat()]), wall: new Float32Array([1, 1, 1, 2, 2, 2, 3, 3, 3]), vents: 7 };
  const cut = clipHouses(houses, 10);
  assert.equal(cut.vents, 7);
  assert.deepEqual([...new Set(cut.wall)], [1, 2]);
  assert.equal(cut.xyz.length, cut.wall.length * 3);
  assert.equal(cut.normals.length, cut.wall.length * 3);
  assert.ok(cut.xyz.every((n) => n >= 0 && n <= 10));
  const same = clipHouses({ ...houses, xyz: houses.xyz.slice(0, 9), normals: houses.normals.slice(0, 9), wall: houses.wall.slice(0, 3) }, 10);
  assert.equal(same.xyz.length, 9);
  const { positions, indices } = clipIndexed(houses.xyz, new Uint16Array([0, 1, 2, 3, 4, 5, 6, 7, 8]), 10);
  assert.deepEqual([...indices.slice(0, 3)], [0, 1, 2]);
  assert.ok(indices.every((i) => positions[3 * i] <= 10));
});

test("the walls of the King's Gate are open where the passage is, and only there", () => {
  const folder = new URL("../public/city/", import.meta.url), name = readdirSync(folder).find((f) => f.startsWith(islandTile + "-0") && f.endsWith(".bin"));
  const bytes = readFileSync(new URL(name, folder)), sheet = readSheet(Uint8Array.from(bytes[0] === 31 ? gunzipSync(bytes) : bytes).buffer, islandTile, islandTile + "-0");
  const part = { ...sheet, wall: Float32Array.from({ length: sheet.vertices.length / 5 }, () => 7) }, before = part.indices.slice();
  assert.equal(openGate(part, "elsewhere"), part);
  const open = openGate(part, islandTile);
  assert.deepEqual(part.indices, before, "the sheet itself is left alone");
  assert.ok(open.indices.length - before.length < 240);
  let changed = 0;
  for (let i = 0; i < before.length; i += 3) if ([0, 1, 2].some((k) => open.indices[i + k] !== before[i + k])) changed++;
  assert.equal(changed, 4);
  assert.equal(open.vertices.length / 5, open.wall.length);
  const hits = ({ vertices: v, indices }, x, y, face) => {
    let n = 0;
    for (let i = 0; i < indices.length; i += 3) {
      const p = [0, 1, 2].map((k) => { const j = indices[i + k] * 5, dx = v[j] - gate.x, dz = v[j + 2] - gate.z; return [gate.east * dx + gate.south * dz, v[j + 1], gate.east * dz - gate.south * dx]; });
      if (p.some((q) => Math.abs(q[2] - face) > 0.06)) continue;
      const side = (a, b) => (b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0]), s = [side(p[0], p[1]), side(p[1], p[2]), side(p[2], p[0])];
      if (Math.abs((p[1][0] - p[0][0]) * (p[2][1] - p[0][1]) - (p[1][1] - p[0][1]) * (p[2][0] - p[0][0])) > 1e-6 && (s.every((n) => n > 0) || s.every((n) => n < 0))) n++;
    }
    return n;
  };
  for (const face of faces) for (let x = -3.713; x < 3.7; x += 0.217) for (let y = 1.711; y < 9.8; y += 0.193) {
    const away = Math.hypot(x, Math.max(0, y - 6.04)) - 2.45;
    if (Math.abs(away) < 0.01) continue;
    assert.equal(hits(part, x, y, face), 1);
    assert.equal(hits(open, x, y, face), away < 0 ? 0 : 1, `${x} ${y} at ${face}`);
  }
  // Seen from the same side as before.
  const turn = ({ vertices: v, indices }, i) => { const [a, b, c] = [0, 1, 2].map((k) => indices[i + k] * 5); return (v[b + 1] - v[a + 1]) * (v[c] - v[a]) - (v[b] - v[a]) * (v[c + 1] - v[a + 1]); };
  const fresh = Array.from({ length: (open.indices.length - before.length) / 3 }, (_, i) => Math.sign(turn(open, before.length + 3 * i)));
  assert.equal(new Set(fresh.slice(0, fresh.length / 2)).size, 1);
});

test("strips end at the edge of the tile and where a bridge takes the road", () => {
  const code = stripCode(strip.road, 6), size = 1216;
  const quad = (x0, x1, z) => [[x0, -6], [x1, -6], [x1, 6], [x1, 6], [x0, 6], [x0, -6]].flatMap(([x, s]) => [x, 0.012, z + s, s, x - x0, code]);
  const grid = sampleTile(0, 0, (x, z) => 4 + ((x * 3 + z * 7) % 53) / 20), whole = new Float32Array([...quad(-40, 90, 300), ...quad(1100, 1300, 600), ...quad(-90, -20, 700)]);
  const areas = ({ road, index }, keep = () => true) => {
    let sum = 0;
    for (let i = 0; i < index.length; i += 3) {
      const [a, b, c] = [0, 1, 2].map((k) => index[i + k] * vertexStride), x = (road[a] + road[b] + road[c]) / 3, z = (road[a + 2] + road[b + 2] + road[c + 2]) / 3;
      if (keep(x, z)) sum += Math.abs((road[b] - road[a]) * (road[c + 2] - road[a + 2]) - (road[c] - road[a]) * (road[b + 2] - road[a + 2])) / 2;
    }
    return sum;
  };
  // Kerbs, streets and marks are drawn one after the other.
  const { parts, index: triangles, road: corners } = roadMesh(whole, grid, undefined, { size, marks: [36, 72] });
  assert.deepEqual(parts.map(({ start, count }) => [start, start + count]).flat(), [0, parts[1].start, parts[1].start, triangles.length, triangles.length, triangles.length]);
  for (const [i, { start, count, boxes }] of parts.entries()) {
    assert.equal(boxes.length, Math.ceil(count / 96) * 6);
    for (const k of triangles.subarray(start, start + count)) assert.equal(corners[k * vertexStride] > 600, i === 1);
  }
  const cut = roadMesh(whole, grid, undefined, { size }), all = roadMesh(whole, grid);
  assert.ok(Math.abs(areas(cut) - (90 + 116) * 12) < 0.1, `${areas(cut)}`);
  for (let i = 0; i < cut.road.length; i += vertexStride) assert.ok(cut.road[i] >= -1e-3 && cut.road[i] <= size + 1e-3);
  assert.ok(cut.index.length < all.index.length);
  // A gap askew to the road: 20 m long, 9 m wide.
  const u = 0.8, v = 0.6, gap = { x: 30, z: 294, u, v, d: 20, half: spanHalf };
  const inGap = (x, z) => { const t = (x - gap.x) * u + (z - gap.z) * v, s = (z - gap.z) * u - (x - gap.x) * v; return t > 0.01 && t < gap.d - 0.01 && Math.abs(s) < spanHalf - 0.01; };
  const open = roadMesh(whole, grid, undefined, { size, gaps: [gap] });
  assert.equal(areas(open, inGap), 0);
  let covered = 0;
  for (let x = 0.05; x < 90; x += 0.1) for (let z = 294.05; z < 306; z += 0.1) if (inGap(x, z)) covered += 0.01;
  assert.ok(covered > 50);
  assert.ok(Math.abs(areas(cut) - areas(open) - covered) < 2, `${areas(cut) - areas(open)} ${covered}`);
  // Side and distance along the strip still say where a point of it is.
  for (let i = 0; i < open.road.length; i += vertexStride) if (Math.abs(open.road[i + 2] - 300) < 7) {
    assert.ok(Math.abs(open.road[i + 2] - 300 - open.road[i + 3]) < 1e-3);
    assert.ok(Math.abs(open.road[i] + 40 - open.road[i + 4]) < 1e-3);
  }
});

test("each part of the streets holds only what its shader can draw", () => {
  const crossings = JSON.parse(readFileSync(new URL("../public/crossings.json", import.meta.url))), folder = new URL("../public/tiles/", import.meta.url);
  const grid = sampleTile(0, 0, () => 5), seen = new Set();
  for (const name of readdirSync(folder)) {
    if (!name.endsWith(".pbf")) continue;
    const key = name.slice(0, -4), { layers } = new VectorTile(new PbfReader(readFileSync(new URL(name, folder))));
    const { road, rims } = roads(layers.transportation, [], key);
    const { parts, index, road: corners } = roadMesh(markedStrips(road, key, crossings[key]), grid, undefined, { size: 1216, marks: [rims, road.length] });
    for (const [i, { start, count }] of parts.entries()) for (const k of index.subarray(start, start + count)) seen.add(i * 100 + stripType(corners[k * vertexStride + 5]));
  }
  assert.ok(seen.size > 8);
  for (const found of seen) assert.ok((found >= 100 && found < 200 ? wholeStrips : holedStrips).includes(found % 100), `${found % 100} in part ${Math.floor(found / 100)}`);
});
