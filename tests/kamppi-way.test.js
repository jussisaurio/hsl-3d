import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import test from "node:test";
import assert from "node:assert/strict";
import { slideEye } from "../domain/camera.js";
import { addRoom, carried, deepFloor } from "../domain/indoors.js";
import { find as findOn, wayRoom as roomOn } from "../domain/deep-ways.js";
import { kamppi, levels, routes } from "../domain/kamppi-way.js";
import { platformRoom } from "../domain/metro-hall.js";
import { layTracks } from "../domain/metro-line.js";
import { nearEntrance } from "../domain/metro-stretch.js";
import { stationPlan } from "../domain/station-halls.js";
import { deepWayMeshes } from "../presentation/deep-way-meshes.js";
import { tracer, tree } from "../light-rays.js";
import { kamppiFolk, inSight } from "../simulation/kamppi-folk.js";
import { sharedSurfaces } from "../tools/shared-surfaces.js";

layTracks(new Uint8Array(readFileSync("public/metro.bin")).buffer);
const plan = stationPlan("Kamppi"), eye = 1.68, { doors, flights, site, shafts: [{ front: east, middle }, { front: west }] } = kamppi, front = { east, west };
const find = (...at) => findOn(kamppi, ...at), wayRoom = (hall) => roomOn(kamppi, hall);
const streets = { east: 10.26, eastUp: levels.platform, west: 16.51, westUp: levels.platform, south: 16.88, round: levels.east }, ends = { east: levels.platform, eastUp: 10.26, west: levels.platform, westUp: 16.62, south: levels.west, round: levels.east };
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
    assert(over > 2.1 && over < 7.6, `ceiling ${over.toFixed(2)} at ${[u, w, y].map((v) => v.toFixed(2))}`);
    asked++;
    for (let i = 0; i < 32; i++) {
      const a = i * Math.PI / 16 + 0.03, rise = [0, 0.5, -0.3, 0.15][i % 4], l = Math.hypot(1, rise), hit = trace(u, y + eye, w, Math.cos(a) / l, rise / l, Math.sin(a) / l);
      if (hit.tri >= 0) continue;
      // Out through the open ends to the platform and through the doors to the street.
      const t = ((u > 0 ? front.east : front.west) - u) / Math.cos(a);
      if (y < levels.platform + 9 && t > 0 && Math.abs(w + t * Math.sin(a) - middle) < 4.15) continue;
      if (doors.some((door) => { const [deep, side] = door.from(u, w), [d1, s1] = door.from(u + Math.cos(a), w + Math.sin(a)), out = deep / (deep - d1); return y > 0 && out > 0 && Math.abs(side + (s1 - side) * out) < door.half + 0.05; })) continue;
      holes.push([u, w, y, a, rise].map((v) => v.toFixed(2)).join(" "));
    }
  }
  assert(asked > 500, String(asked));
  assert.deepEqual(holes.slice(0, 5), [], String(holes.length));
  assert(lamps.length > 100 && treads.length === 6 && solid.index.length / 3 < 16000, `${solid.index.length / 3}`);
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
