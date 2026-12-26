import assert from "node:assert/strict";
import test from "node:test";
import { toLocal, toWorld } from "../domain/great-hall.js";
import { addRoom, deepFloor, indoorCeiling } from "../domain/indoors.js";
import { levels, wayDown } from "../domain/metro-way.js";
import { climb, covered, holeAt, onOpenStairs, openRoom, openStairs, railings, streetGaps } from "../domain/open-stairs.js";
import { entrances, openAt } from "../domain/station-entrances.js";
import { ring } from "../domain/station-tunnel.js";
import { tracer, tree } from "../light-rays.js";
import { openStairGeometry } from "../presentation/open-stair-geometry.js";
import { tunnelMeshes } from "../presentation/station-tunnel-meshes.js";
import { westMeshes } from "../presentation/west-passage-meshes.js";
import { routes } from "./station-routes.js";

const eye = 1.7, by = (code) => openStairs.find((stair) => stair.code === code);
const near = (x, z) => { const [u] = toLocal(x, z); return u < -40 ? by("O") : u < 0 ? by("R") : by("Q"); };
const inRooms = (run) => { const away = [wayDown, ring, openRoom].map(addRoom); try { run(); } finally { for (const leave of away) leave(); } };

test("the stairs lie on the mapped lines and are no steeper than stairs are", () => {
  // OpenStreetMap, ways 18379055, 480375119, 655097868 and 28684053, in metres of the hall.
  for (const [code, a, b, most] of [["R", [-6.2, 55.6], [-15.5, 55.4], 0.3], ["Q", [14, 55.4], [20, 55.4], 0.8], ["O", [-81.8, 42.5], [-76.5, 42.6], 0.3]]) {
    const { foot, top, north, south } = by(code);
    for (const [u, w] of [a, b]) assert(w > north && w < south && Math.abs(w - (north + south) / 2) <= most + 0.01, code);
    assert(Math.abs(foot - a[0]) < 0.1 && Math.abs(top - b[0]) < 1.25, code);
  }
  assert.equal(by("R").steps, 28);
  assert.deepEqual([covered.foot, covered.top], [-87.9, -83.7]);
  for (const { foot, top, low, high, steps } of [...openStairs, covered]) {
    const rise = (high - low) / steps, tread = Math.abs(top - foot) / (steps - 1);
    assert(rise > 0.17 && rise < 0.195 && tread > 0.27 && tread < 0.36, `${rise.toFixed(3)} ${tread.toFixed(3)}`);
  }
});

test("the footprints in the opening script are the holes with their walls", () => {
  for (const stair of openStairs) {
    const [a, b, n, s] = holeAt(stair);
    for (const [u, w, on] of [[a, n, 1], [b, s, 1], [a - 0.1, n - 0.15, 1], [b + 0.1, s + 0.15, 1], [a - 0.3, n, 0], [b + 0.3, s, 0], [a, n - 0.35, 0], [b, s + 0.35, 0]]) assert.equal(openAt(...toWorld(u, w)), !!on, `${stair.code} ${u} ${w}`);
  }
});

test("one walks down from the pavement into the passages and up again", () => inRooms(() => {
  for (const code of ["R", "Q", "O"]) for (const back of [false, true]) {
    const line = back ? [...routes["exit" + code]].reverse() : routes["exit" + code], { high } = by(code);
    let y = (back ? levels.deck : high) + eye, steepest = 0;
    for (let i = 1; i < line.length; i++) {
      const [a, b] = [line[i - 1], line[i]], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.1);
      for (let k = 1; k <= n; k++) {
        const u = a[0] + (b[0] - a[0]) * k / n, w = a[1] + (b[1] - a[1]) * k / n, [x, z] = toWorld(u, w), deep = deepFloor(x, z, y), now = (deep > -Infinity ? deep : high) + eye;
        if (now < high + 1) assert(indoorCeiling(x, z, y) >= now - 0.01, `${code}: stopped at ${u.toFixed(2)}, ${w.toFixed(2)}, ${(y - eye).toFixed(2)}`);
        steepest = Math.max(steepest, Math.abs(now - y)); y = now;
      }
    }
    assert(Math.abs(y - eye - (back ? high : levels.deck)) < 0.02 && steepest < 0.13, `${code} ends at ${(y - eye).toFixed(2)}, step ${steepest.toFixed(2)}`);
  }
}));

// Both meshes in the metres of the hall.
const { solid } = tunnelMeshes(), frame = entrances.K, shell = openStairGeometry((x, z) => near(x, z).high, { ...frame, y: 0 }).attributes.position.array, triangles = [];
for (let i = 0; i < solid.index.length; i++) triangles.push(...solid.position.subarray(3 * solid.index[i], 3 * solid.index[i] + 3));
const below = triangles.length / 9;
// The passage goes on to the west from beside exit O.
const { solid: west } = westMeshes();
for (const i of west.index) triangles.push(...west.position.subarray(3 * i, 3 * i + 3));
for (let i = 0; i < shell.length; i += 3) { const c = Math.cos(frame.yaw), s = Math.sin(frame.yaw), [a, y, b] = shell.subarray(i, i + 3), [u, w] = toLocal(a * c + b * s + frame.x, b * c - a * s + frame.z); triangles.push(u, y, w); }
const world = { position: new Float32Array(triangles), index: Uint32Array.from({ length: triangles.length / 3 }, (_, i) => i) }, trace = tracer(world, tree(world));

test("the drawn steps lie underfoot, and the way to them is closed all round", () => inRooms(() => {
  let asked = 0;
  const look = (u, w, floor, open) => {
    const under = trace(u, floor + eye, w, 0, -1, 0);
    assert(Math.abs(under.t - eye) < 0.21, `floor ${(under.t - eye).toFixed(2)} off at ${u.toFixed(2)}, ${w.toFixed(2)}`);
    if (!open) assert(trace(u, floor + eye, w, 0, 1, 0).t + eye > 2.1, `low at ${u.toFixed(2)}, ${w.toFixed(2)}`);
    for (let q = 0; q < 90; q++) {
      const v = 1 - 2 * (q + 0.5) / 90, t = q * 2.39996, r = Math.sqrt(1 - v * v), rise = floor + eye;
      if (open && v > -0.2) continue;
      // Over the kerb one sees the pavement, which is not part of this.
      if (open && rise > open.high) { const l = (rise - open.high) / -v, [a, b, n, s] = holeAt(open), x = u + l * r * Math.cos(t), z = w + l * r * Math.sin(t); if (x < a || x > b || z < n || z > s) continue; }
      assert(trace(u, rise, w, r * Math.cos(t), v, r * Math.sin(t)).tri >= 0, `one looks out at ${u.toFixed(2)}, ${w.toFixed(2)} by ${v.toFixed(2)}`);
    }
    asked++;
  };
  for (const stair of openStairs) for (let u = stair.door + 0.1 * Math.sign(stair.foot - stair.door); Math.abs(u - stair.top) > 0.4; u += 0.31 * Math.sign(stair.top - stair.door)) for (const w of [stair.north + 0.4, stair.south - 0.4]) look(u, w, climb(stair, u), stair);
  for (const [u, w] of [[-90, 35.4], [-80, 35.4], [-73, 35.4], [-89.5, 39], [-89.4, 42.4], [-5.1, 55.4], [13.38, 56.1]]) look(u, w, levels.deck);
  for (let u = covered.foot + 0.1; u < covered.door - 0.1; u += 0.3) look(u, 42.5, climb(covered, u));
  assert(asked > 60 && below > 1000, String(asked));
}));

test("the shader of entrance K tells the stairs in the open from what is under its roof", () => {
  for (let i = 2; i < shell.length; i += 3) assert(shell[i] < -15 || shell[i] > 15, `${shell[i]}`);
  assert(entrances.K.lower < 14);
});

test("whoever is on an open stair is not below the street yet", () => {
  for (const stair of openStairs) {
    const w = (stair.north + stair.south) / 2, k = Math.sign(stair.foot - stair.door);
    assert(onOpenStairs(...toWorld(stair.door + 0.1 * k, w), stair.low + eye));
    assert(!onOpenStairs(...toWorld(stair.door - 0.1 * k, w), stair.low + eye));
  }
});

test("the railings stand on three sides and leave the head of the steps open", () => {
  const solid = (x, z, room) => railings(() => 4).some((frame) => {
    const a = (x - frame.x) * frame.c - (z - frame.z) * frame.s, b = (x - frame.x) * frame.s + (z - frame.z) * frame.c;
    return frame.boxes.some((box) => Math.abs(a - box.x) < box.halfLength + room && Math.abs(b - box.z) < box.halfDepth + room);
  });
  for (const stair of openStairs) {
    const [a, b, north, south] = holeAt(stair), middle = (north + south) / 2, k = Math.sign(stair.top - stair.door);
    for (let d = -1; d < 1; d += 0.1) assert(!solid(...toWorld(stair.top + k * d, middle), 0.3), `${stair.code} shut at its head`);
    for (let u = a; u <= b; u += 0.2) for (const w of [north - 0.1, south + 0.1]) assert(solid(...toWorld(u, w), 0), `${stair.code} open at ${u.toFixed(1)}, ${w}`);
    for (let w = north; w <= south; w += 0.2) assert(solid(...toWorld(stair.door - 0.1 * k, w), 0));
  }
});

test("the strips of the street end at the kerb of each hole", () => {
  for (const [i, { x, z, u, v, d, half }] of streetGaps.entries()) {
    const [a, b, north, south] = holeAt(openStairs[i]);
    for (const [p, q, on] of [[a, north, 1], [b, south, 1], [a - 0.3, north, 0], [b + 0.3, south, 0], [a, north - 0.3, 0], [b, south + 0.3, 0]]) {
      const [s, t] = toWorld(p, q), along = (s - x) * u + (t - z) * v, across = Math.abs((t - z) * u - (s - x) * v);
      assert.equal(along > 0 && along < d && across < half, !!on);
    }
  }
});

test("from afar a slab closes each hole a little under the pavement", () => {
  const { array } = openStairGeometry((x, z) => near(x, z).high, { x: 0, y: 0, z: 0, yaw: 0 }, true).attributes.position;
  assert.equal(array.length, openStairs.length * 18);
  for (let i = 0; i < array.length; i += 3) assert(Math.abs(array[i + 1] - (near(array[i], array[i + 2]).high - 0.4)) < 0.02);
});
