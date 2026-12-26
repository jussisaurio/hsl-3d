import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import test from "node:test";
import assert from "node:assert/strict";
import { slideEye } from "../domain/camera.js";
import { addRoom, carried, deepFloor } from "../domain/indoors.js";
import { find as findOn, wayRoom as roomOn } from "../domain/deep-ways.js";
import { kamppi, levels } from "../domain/kamppi-way.js";
import { platformRoom } from "../domain/metro-hall.js";
import { layTracks } from "../domain/metro-line.js";
import { nearEntrance } from "../domain/metro-stretch.js";
import { stationPlan } from "../domain/station-halls.js";
import { deepWayMeshes } from "../presentation/deep-way-meshes.js";
import { bundledKeys } from "../domain/map-source.js";
import { localTile, tileSize } from "../domain/grid.js";
import { houseTriangles, ready } from "../bake-solids.js";
import { tracer, tree } from "../light-rays.js";
import { kamppiFolk, inSight } from "../simulation/kamppi-folk.js";
import { sharedSurfaces } from "../tools/shared-surfaces.js";

layTracks(new Uint8Array(readFileSync("public/metro.bin")).buffer);
const plan = stationPlan("Kamppi"), eye = 1.68, { doors, flights, site, shafts: [{ front: east, middle }, { front: west }] } = kamppi, front = { east, west };
const find = (...at) => findOn(kamppi, ...at), wayRoom = (hall) => roomOn(kamppi, hall);
// The middle of the ways, both down and up.
const [D, doorA, doorB, doorC, bus] = kamppi.doors, before = -3.5, sill = 1;
const routes = {
  east: [D.at(0, before), D.at(0, sill), [104.5, 14.6], [96, 13.2], [89.5, 12], [86, 9.5], [83, 2], [82, -2.9], [78, -2.9], [32.2, -2.9], [28, -2.6]],
  eastUp: [[28, -0.6], [78, -0.6], [82, -0.6], [86.4, 8], [88.5, 12.8], [96, 14], [104.5, 15.2], D.at(0, sill), D.at(0, before)],
  west: [doorA.at(0, before), doorA.at(0, sill), [-120.2, -14], [-118.5, 0], [-114, 2.8], [-106, 2.8], [-50, 2.8], [-45, 2.5]],
  westUp: [[-45, 0.7], [-106, 0.7], [-114, 0.7], [-119, -0.4], [-122, -1.5], [-126, -1.5], doorB.at(0, sill), doorB.at(0, before)],
  south: [doorC.at(0, before), doorC.at(0, sill), [-120.6, 6.1], [-112, 6.1], [-110.2, 6.1]],
  // From the metro to the buses and out, and by the other escalators in again.
  buses: [[28, -0.6], [78, -0.6], [82, -0.6], [85, -8], [86.6, -11.35], [102.5, -11.35], [104, -11.8], [104, -17], [134, -17], [135, -10.85], [152, -10.85], bus.at(0, sill), bus.at(0, before)],
  busesIn: [bus.at(0, before), bus.at(0, sill), [152.4, -12.35], [135, -12.35], [132, -7], [48, -7], [47, -17], [22, -17], [47, -17], [103, -17], [102.6, -12.85], [86.6, -12.85], [84, -6], [82, -2.9], [78, -2.9], [32.2, -2.9], [28, -2.6]],
  round: [[86, 9.5], [82, 9.5], [68.5, 9.5], [68.5, -9.5], [84, -9.5], [84, 5]],
};
const streets = { east: 10.26, eastUp: levels.platform, west: 16.51, westUp: levels.platform, south: 16.88, round: levels.east, buses: levels.platform, busesIn: 10.97 }, ends = { east: levels.platform, eastUp: 10.26, buses: 10.97, busesIn: levels.platform, west: levels.platform, westUp: 16.62, south: levels.west, round: levels.east };
const inRooms = (run) => { const away = [addRoom(wayRoom(plan)), addRoom(platformRoom(plan))]; try { return run(); } finally { for (const leave of away) leave(); } };
function walk(line, start) {
  const ground = (x, z, from) => { const deep = deepFloor(x, z, from); return deep > -Infinity ? deep : start; };
  let [x, z] = plan.toWorld(...line[0]), y = ground(x, z, start + eye) + eye, steepest = 0;
  const seen = [];
  for (const corner of line.slice(1)) {
    const [a, b] = plan.toWorld(...corner);
    for (let i = 0; ; i++) {
      const d = Math.hypot(a - x, b - z), s = Math.min(0.08, d);
      if (d < 0.05) break;
      assert(i < 1200, `stuck at ${[...plan.toLocal(x, z), y - eye].map((v) => v.toFixed(2))} on the way to ${corner}`);
      // Houses stand over all of it, so only the rooms let anybody through.
      const to = [x + (a - x) * s / d, z + (b - z) * s / d], held = plan.toLocal(...to), low = y < levels.platform + 3;
      const safe = slideEye({ x, y, z }, ...to, () => (find(plan, ...to, y) || low ? 60 : -Infinity), undefined, null, ground);
      assert(safe || find(plan, ...to, y) || low, `nothing holds ${held}`);
      [x, z] = safe ? [safe.x, safe.z] : to;
      const now = ground(x, z, y) + eye;
      steepest = Math.max(steepest, Math.abs(now - y));
      y = now;
      seen.push([...plan.toLocal(x, z), y - eye]);
    }
  }
  return { end: y - eye, steepest, seen };
}
test("one walks from the doors to the platform of Kamppi and up again at either end", () => inRooms(() => {
  for (const [name, line] of Object.entries(routes)) {
    const { end, steepest } = walk(line, streets[name]);
    assert(Math.abs(end - ends[name]) < 0.12 && steepest < 0.13, `${name}: ${end} instead of ${ends[name]}, a step of ${steepest}`);
  }
}));
test("the doors stand where the rails put them, in the circles that bring them", () => {
  assert(Math.hypot(plan.site.x - site.x, plan.site.z - site.z) < 0.02 && Math.abs(plan.site.yaw - site.yaw) < 1e-4);
  for (const door of doors) { const [x, z] = plan.toWorld(...door.at(0, 0)); assert(nearEntrance(x, z, door.street + 1.7), door.name); }
});
test("only past a door is somebody inside", () => {
  for (const door of doors) {
    const at = (deep) => find(plan, ...plan.toWorld(...door.at(0, deep)), door.street + eye);
    assert(at(-3) && !at(-3).inside && at(0.6).inside && !at(-6), door.name);
  }
});
test("of three escalators one runs down and two run up, at thirty degrees", () => inRooms(() => {
  for (const [i, [f]] of flights.entries()) {
    const k = i ? -1 : 1;
    assert(f.flat > 0.6 && Math.abs(f.rise / f.depth - Math.tan(Math.PI / 6)) < 0.01, `${f.flat}`);
    const ways = f.lanes.map(({ w }) => { const u = (f.from + f.to) / 2, [x, z] = plan.toWorld(k * u, k * w), [a, b] = carried(x, z, f.height(u) + eye), [to] = plan.toLocal(x + a, z + b); return Math.sign(k * to - u); });
    assert.deepEqual(ways, [-1, 1, 1]);
  }
}));
const { solid, lamps, treads } = deepWayMeshes(kamppi), trace = tracer(solid, tree(solid));
// Two rooms may share a wall in one plane. Then the front of one lies on the back of the other.
function faced(spot, d) {
  const { position: p, normal: n, index } = solid;
  for (let i = 0; i < index.length; i += 3) {
    const [a, b, c] = [0, 1, 2].map((k) => 3 * index[i + k]), front = [0, 1, 2].map((k) => n[a + k] / 127), away = (q) => front.reduce((sum, v, k) => sum + v * (spot[k] - p[q + k]), 0);
    if (front.reduce((sum, v, k) => sum + v * d[k], 0) > -1e-3 || Math.abs(away(a)) > 0.01) continue;
    const side = (q, r) => { const e = [0, 1, 2].map((k) => p[r + k] - p[q + k]), f = [0, 1, 2].map((k) => spot[k] - p[q + k]); return front[0] * (e[1] * f[2] - e[2] * f[1]) + front[1] * (e[2] * f[0] - e[0] * f[2]) + front[2] * (e[0] * f[1] - e[1] * f[0]); };
    if (Math.min(side(a, b), side(b, c), side(c, a)) > -1e-3) return true;
  }
  return false;
}
test("the drawn floor lies under every place, and nobody sees out", () => {
  const holes = [];
  let asked = 0;
  const seen = inRooms(() => Object.entries(routes).flatMap(([name, line]) => walk(line, streets[name]).seen));
  for (const [k, [u, w, y]] of seen.entries()) {
    if (k % 4) continue;
    const here = find(plan, ...plan.toWorld(u, w), y + eye), low = y < levels.platform + 1;
    if (!here?.inside || low && (u > 0 ? u < front.east + 0.3 : u > front.west - 0.3)) continue;
    // The sill of a door slopes a little.
    if (doors.some((door) => { const [deep, side] = door.from(u, w); return y > 0 && deep < 0.4 && Math.abs(side) < 2; })) continue;
    const under = trace(u, y + eye, w, 0, -1, 0).t - eye, over = trace(u, y + eye, w, 0, 1, 0).t + eye;
    assert(Math.abs(under) < 0.21, `floor ${under.toFixed(2)} off at ${[u, w, y].map((v) => v.toFixed(2))}`);
    assert(over > 2.1 && over < 7.8, `ceiling ${over.toFixed(2)} at ${[u, w, y].map((v) => v.toFixed(2))}`);
    asked++;
    for (let i = 0; i < 32; i++) {
      const a = i * Math.PI / 16 + 0.03, rise = [0, 0.5, -0.3, 0.15][i % 4], l = Math.hypot(1, rise), hit = trace(u, y + eye, w, Math.cos(a) / l, rise / l, Math.sin(a) / l);
      if (hit.tri >= 0) {
        const d = [Math.cos(a) / l, rise / l, Math.sin(a) / l], spot = [u, y + eye, w].map((v, n) => v + hit.t * d[n]);
        // The steps move and are drawn apart. They hide what lies below them.
        const steps = kamppi.shafts.find(({ k }) => k > 0 === spot[0] > 0).flight;
        // From the platform a ray may pass out through the hall, whose rock is not part of this.
        const out = low && Math.abs(spot[1] - y) > 6;
        assert(!hit.back || out || spot[1] < steps.height(spot[0]) + 0.05 || faced(spot, d), `the back of ${solid.ids[solid.index[3 * hit.tri]]} at ${spot.map((v) => v.toFixed(2))} from ${[u, w, y].map((v) => v.toFixed(2))}`);
        continue;
      }
      // Out through the open ends to the platform and through the doors to the street.
      const t = ((u > 0 ? front.east : front.west) - u) / Math.cos(a);
      if (y < levels.platform + 9 && t > 0 && Math.abs(w + t * Math.sin(a) - middle) < 4.15) continue;
      if (doors.some((door) => { const [deep, side] = door.from(u, w), [d1, s1] = door.from(u + Math.cos(a), w + Math.sin(a)), out = deep / (deep - d1); return y > 0 && out > 0 && Math.abs(side + (s1 - side) * out) < door.half + 0.05; })) continue;
      holes.push([u, w, y, a, rise].map((v) => v.toFixed(2)).join(" "));
    }
  }
  assert(asked > 500, String(asked));
  assert.deepEqual(holes.slice(0, 5), [], String(holes.length));
  assert(lamps.length > 100 && treads.length === 10 && solid.index.length / 3 < 24000, `${solid.index.length / 3}`);
});
test("all rooms lie inside the houses over them, or one walks in from the street", async () => {
  await ready();
  const near = [], [cx, cz] = plan.toWorld(0, 0), reach = tileSize / 2 + 160;
  for (const key of bundledKeys()) {
    const [a, b] = localTile(key);
    if (Math.abs((a + 0.5) * tileSize - cx) < reach && Math.abs((b + 0.5) * tileSize - cz) < reach) near.push(houseTriangles(key));
  }
  const covered = (x, z, y) => near.some((t) => {
    for (let i = 0; i < t.length; i += 9) {
      const [ax, ay, az, bx, by, bz, qx, qy, qz] = t.subarray(i, i + 9), d = (bz - qz) * (ax - qx) + (qx - bx) * (az - qz);
      if (Math.abs(d) < 1e-6) continue;
      const p = ((bz - qz) * (x - qx) + (qx - bx) * (z - qz)) / d, q = ((qz - az) * (x - qx) + (ax - qx) * (z - qz)) / d;
      if (p >= 0 && q >= 0 && p + q <= 1 && p * ay + q * by + (1 - p - q) * qy > y + 2) return true;
    }
    return false;
  });
  // The terminal lies under the square, too deep to be walked into.
  for (const { points, floor, shut } of kamppi.rooms) if (!shut && floor > levels.platform + 20) for (const i of [0, 1, 2, 3]) for (const t of [0.04, 0.5]) {
    const at = [0, 1].map((k) => points[i][k] * (1 - t) + points[(i + 2) % 4][k] * t);
    assert(covered(...plan.toWorld(...at), floor), `nothing over ${at.map((v) => v.toFixed(1))}`);
  }
});
test("no two surfaces of the way lie in one place", () => {
  const all = [];
  for (let i = 0; i < solid.inner; i += 3) { const three = [...solid.index.subarray(i, i + 3)]; all.push({ id: solid.ids[three[0]], p: three.map((k) => [...solid.position.subarray(3 * k, 3 * k + 3)]) }); }
  assert.deepEqual(sharedSurfaces(all).filter(({ alike }) => alike).map(({ ids, at }) => `${ids} at ${at.map((v) => v.toFixed(2))}`), []);
});
test("people walk on the floor, ride on the steps and appear only behind the doors", () => {
  const folk = kamppiFolk(plan, 16), before = new Map(), room = wayRoom(plan), hall = platformRoom(plan);
  let steps = 0, riding = 0;
  for (let time = 5000; time < 5700; time += 0.1) {
    const now = new Set();
    for (const p of folk(time, 1)) {
      now.add(p);
      const [u, w] = plan.toLocal(p.px, p.pz), door = doors.some((one) => { const [deep, side] = one.from(u, w); return deep < 1.3 && Math.abs(side) < 1.2; });
      const floor = Math.max(room.floor(p.px, p.pz, p.y + eye), hall.floor(p.px, p.pz, p.y + eye));
      assert(door || Math.abs(floor - p.y) < 0.3, `${[u, w, p.y].map((v) => v.toFixed(2))} over ${floor}`);
      const old = before.get(p);
      if (old) { assert(Math.hypot(p.px - old[0], p.pz - old[1]) < 0.35 && Math.abs(p.y - old[2]) < 0.2, `a jump to ${[u, w, p.y].map((v) => v.toFixed(2))}`); steps++; }
      else if (time > 5000) assert(door, `appears at ${[u, w]}`);
      if (p.y > levels.platform + 2 && p.y < 9) riding++;
      before.set(p, [p.px, p.pz, p.y]);
    }
    for (const p of before.keys()) if (!now.has(p)) before.delete(p);
  }
  assert(steps > 20000 && riding > 1000, `${steps} ${riding}`);
  const [x, z] = plan.toWorld(120, 14), [px, pz] = plan.toWorld(-120, 0);
  assert(!inSight(plan, { x, y: 12, z }, { px, pz, y: 16.7 }));
});
test("the light of the ways fits their surfaces", () => {
  const told = JSON.parse(readFileSync("station-hall-lights.json"))["Kamppi way"], shape = createHash("sha256").update(solid.position).update(solid.lit).digest("hex").slice(0, 16);
  assert.equal(told?.shape, shape, "run node bake-metro-way.js kamppi-way");
});
