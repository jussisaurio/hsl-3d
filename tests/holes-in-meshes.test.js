import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { clipCorners, clipHouses, clipIndexed } from "../domain/tile-clip.js";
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
