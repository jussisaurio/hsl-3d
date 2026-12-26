import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import test from "node:test";
import assert from "node:assert/strict";
import { slideEye } from "../domain/camera.js";
import { atDoor, doorways, entrance, find, flights, house, landing, levels, long, routes, short, site, stairs, wayRoom } from "../domain/hakaniemi-way.js";
import { addRoom, carried, deepFloor } from "../domain/indoors.js";
import { platformRoom } from "../domain/metro-hall.js";
import { levels as kit } from "../domain/metro-way.js";
import { layTracks, tracks } from "../domain/metro-line.js";
import { entrances, nearEntrance } from "../domain/metro-stretch.js";
import { stationPlan } from "../domain/station-halls.js";
import { means } from "../station-front.js";
import { hakaniemiMeshes } from "../hakaniemi-way-meshes.js";
import { hallMeshes } from "../metro-hall-meshes.js";
import { folk as hakaniemiFolk, inSight } from "../simulation/hakaniemi-folk.js";
import { tracer, tree } from "../light-rays.js";
import { sharedSurfaces } from "../tools/shared-surfaces.js";

layTracks(new Uint8Array(readFileSync("public/metro.bin")).buffer);
const plan = stationPlan("Hakaniemi"), eye = 1.68, land = 5.65;
const ground = (x, z, from) => { const deep = deepFloor(x, z, from); return deep > -Infinity ? deep : land; };
const inRooms = (run) => { const away = [addRoom(wayRoom(plan)), addRoom(platformRoom(plan))]; run(); for (const leave of away) leave(); };
function walk(line, start) {
  let [x, z] = plan.toWorld(...line[0]), y = ground(x, z, start + eye) + eye, steepest = 0;
  const seen = [];
  for (const corner of line.slice(1)) {
    const [a, b] = plan.toWorld(...corner);
    for (let i = 0; ; i++) {
      const d = Math.hypot(a - x, b - z), s = Math.min(0.08, d);
      if (d < 0.05) break;
      assert(i < 1200, `stuck at ${[...plan.toLocal(x, z), y - eye].map((v) => v.toFixed(2))} on the way to ${corner}`);
      // Houses stand over all of it, so only the rooms let anybody through.
      const to = [x + (a - x) * s / d, z + (b - z) * s / d], [, w] = plan.toLocal(...to), roofed = w > -30;
      const safe = slideEye({ x, y, z }, ...to, () => (roofed && find(plan, ...to, y) ? 30 : -Infinity), undefined, null, ground);
      [x, z] = safe ? [safe.x, safe.z] : to;
      const now = ground(x, z, y) + eye;
      steepest = Math.max(steepest, Math.abs(now - y));
      y = now;
      seen.push([...plan.toLocal(x, z), y - eye]);
    }
  }
  return { end: y - eye, steepest, seen };
}
test("one walks from the street to the platform of Hakaniemi and up again", () => inRooms(() => {
  for (const [line, from, to] of [[routes.down, land, levels.platform], [routes.up, levels.platform, land], [routes.stairs, levels.bridge, levels.platform], [routes.stairs.toReversed(), levels.platform, levels.bridge]]) {
    const { end, steepest } = walk(line, from);
    assert(Math.abs(end - to) < 0.12 && steepest < 0.13, `${end} instead of ${to}, a step of ${steepest}`);
  }
}));
test("the door in the street stands where the rails put it", () => {
  assert(Math.hypot(plan.site.x - site.x, plan.site.z - site.z) < 0.02 && Math.abs(plan.site.yaw - site.yaw) < 1e-4);
  const [x, z] = plan.toWorld(...entrance.at(entrance.t, 0));
  assert(nearEntrance(x, z) && Math.hypot(x - entrances[0][0], z - entrances[0][2]) < 5);
});
test("only who walks up to the door gets what lies below", () => {
  const door = { x: 0, y: 5.7, z: 0 }, eye = (x, z) => ({ x, y: 7.4, z });
  assert(means(eye(10, 0), eye(10, 0), door), "beside it");
  assert(means(eye(35, 0), eye(36, 0), door), "on the way to it");
  assert(!means(eye(35, 0), eye(34, 0), door) && !means(eye(30, 20), eye(31, 20), door) && !means(eye(60, 0), eye(61, 0), door), "past it");
  assert(!means({ x: 5, y: 40, z: 0 }, eye(5, 1), door), "over it");
});
test("the escalators run as the map says", () => inRooms(() => {
  for (const f of flights) assert(f.flat > 0.6 && Math.abs(f.rise / f.depth - Math.tan(Math.PI / 6)) < 0.01, `${f.flat}`);
  const way = (f) => f.lanes.map(({ w }) => { const u = (f.from + f.to) / 2, [x, z] = plan.toWorld(u, w), [a, b] = carried(x, z, f.height(u) + eye), [x1, z1] = [x + a, z + b]; return Math.sign(plan.toLocal(x1, z1)[0] - u); });
  assert.deepEqual([way(short), way(long)], [[-1, 1], [-1, 1, 1]]);
  for (const { steps, high, low, tread } of stairs) { const rise = (high - low) / steps; assert(rise < 0.17 && tread > 0.25, `${rise} x ${tread}`); }
}));
test("only past the door is somebody inside", () => {
  const at = (deep) => find(plan, ...plan.toWorld(...entrance.at(entrance.t, deep)), levels.street + eye);
  assert(at(-3) && !at(-3).inside && at(0.5).inside && !at(-6));
});
test("the corridor clears the trains to the west and lies in the opening of the house", () => {
  const { bridge, house: outside, level } = plan;
  assert(level + bridge.low < levels.bridge - 0.2 && bridge.low + 1.05 > 4.8);
  assert(outside.north < house.north && outside.south > house.south && outside.west === house.west && outside.east === house.east);
  const [north] = plan.walls(landing.west);
  assert(landing.south < north - 3, "the landing lies in the rock beside the hall");
  assert(tracks.length === 4);
});

const { solid, lamps, treads } = hakaniemiMeshes(), trace = tracer(solid, tree(solid));
test("the drawn floor lies under every place, and nobody sees out", () => {
  let asked = 0;
  const holes = [];
  for (const { seen } of (() => { let all; inRooms(() => { all = [walk(routes.down, land), walk(routes.up, levels.platform), walk(routes.stairs, levels.bridge)]; }); return all; })()) for (const [k, [u, w, y]] of seen.entries()) {
    if (k % 4) continue;
    const here = find(plan, ...plan.toWorld(u, w), y + eye);
    if (!here?.inside || y < levels.bridge && (u < house.west + 0.3 || u > house.east - 0.3)) continue;
    const under = trace(u, y + eye, w, 0, -1, 0).t - eye, over = trace(u, y + eye, w, 0, 1, 0).t + eye;
    assert(Math.abs(under) < 0.2, `floor ${under.toFixed(2)} off at ${[u, w, y].map((v) => v.toFixed(2))}`);
    assert(over > 2.1 && over < 7.6, `ceiling ${over.toFixed(2)} at ${[u, w, y].map((v) => v.toFixed(2))}`);
    asked++;
    for (let i = 0; i < 32; i++) {
      const a = i * Math.PI / 16 + 0.03, rise = [0, 0.5, -0.3, 0.15][i % 4], l = Math.hypot(1, rise), hit = trace(u, y + eye, w, Math.cos(a) / l, rise / l, Math.sin(a) / l);
      if (hit.tri >= 0) continue;
      // Out through the doors to the platform and to the street.
      const t = [house.west, house.east].map((at) => (at - u) / Math.cos(a)).find((t) => t > 0);
      if (y < levels.bridge + 1 && t !== undefined && doorways.some((d) => Math.abs(w + t * Math.sin(a) - d.w) < 1.6)) continue;
      const [deep, side] = atDoor(u, w), [d1, s1] = atDoor(u + Math.cos(a), w + Math.sin(a)), out = deep / (deep - d1);
      if (y > levels.hall + 0.5 && out > 0 && Math.abs(side + (s1 - side) * out) < entrance.half + 0.05) continue;
      holes.push([u, w, y, a].map((v) => v.toFixed(2)).join(" "));
    }
  }
  assert(asked > 250, String(asked));
  assert.deepEqual(holes.slice(0, 5), [], String(holes.length));
  assert(lamps.length > 100 && treads.length === 5 && solid.index.length / 3 < 14000, `${solid.index.length / 3}`);
});
test("nothing of the hall stands up through the corridor over its track", () => {
  const hall = hallMeshes(plan).solid, lift = plan.level - kit.platform, up = [];
  for (const k of hall.index) {
    const [u, y, w] = hall.position.subarray(3 * k, 3 * k + 3);
    if (u > plan.bridge.west - 0.01 && u < plan.bridge.east + 0.01 && w < plan.house.north - 0.1 && w > -14.6 && y + lift > levels.bridge - 0.01 && y + lift < levels.bridge + 2) up.push([u, y + lift, w].map((v) => v.toFixed(2)).join(" "));
  }
  // The sides of that box stand in the rock beside the corridor.
  assert.deepEqual([...new Set(up)].filter((p) => ![plan.bridge.west, plan.bridge.east].some((at) => p.startsWith(at.toFixed(2)))), []);
});
test("people walk on the floor, ride on the steps and go through nothing", () => {
  const folk = hakaniemiFolk(plan, 16), before = new Map(), floors = new Set(), room = wayRoom(plan), hall = platformRoom(plan);
  let steps = 0, away = 0;
  for (let time = 5000; time < 6000; time += 0.25) {
    const now = folk(time, 1);
    away += 16 - now.length;
    for (const p of now) {
      const [u, w] = plan.toLocal(p.px, p.pz), was = before.get(p), behind = atDoor(u, w)[0] < 0.4;
      const y = Math.max(room.floor(p.px, p.pz, p.y + eye), hall.floor(p.px, p.pz, p.y + eye));
      if (!behind) assert(Math.abs(y - p.y) < 0.2, `${p.y.toFixed(2)} over ${y.toFixed(2)} at ${u.toFixed(1)}, ${w.toFixed(1)}`);
      floors.add(Math.round(p.y));
      if (was && was.time > time - 0.3) {
        const d = [u - was.u, 0, w - was.w], l = Math.hypot(...d);
        assert(l < 0.5 && Math.abs(p.y - was.y) < 0.4, `a jump at ${u.toFixed(1)}, ${w.toFixed(1)}`);
        // At the height of the chest, clear of the rails and steps.
        if (l > 0.02 && !behind && p.y > levels.platform + 0.1) { steps++; assert(trace(was.u, was.y + 1.35, was.w, d[0] / l, 0, d[2] / l, l).tri < 0, `through something at ${u.toFixed(1)}, ${w.toFixed(1)}, ${p.y.toFixed(1)}`); }
      } else if (time > 5000) assert(behind, "comes out of nothing");
      before.set(p, { u, w, y: p.y, time });
    }
  }
  assert(steps > 20000 && away > 100 && floors.size > 20, `${steps} ${away} ${floors.size}`);
});
test("from the platform nobody shows on the floors over it", () => {
  const at = (u, y, w) => { const [x, z] = plan.toWorld(u, w); return { x, y, z, px: x, pz: z }; }, platform = at(-20, levels.platform + eye, 1);
  assert(!inSight(plan, platform, at(40, levels.bridge, -18)) && inSight(plan, platform, at(-10, levels.platform, 1)));
  assert(inSight(plan, at(12.5, levels.platform + eye, 0), at(24, levels.bridge, 0)));
});
test("no two surfaces lie in one place, or they flicker", () => {
  const all = [];
  for (let i = 0; i < solid.inner; i += 3) { const three = [...solid.index.subarray(i, i + 3)]; all.push({ id: solid.ids[three[0]], p: three.map((k) => [...solid.position.subarray(3 * k, 3 * k + 3)]) }); }
  assert.deepEqual(sharedSurfaces(all).filter(({ alike }) => alike).map(({ ids, at }) => `${ids} at ${at.map((v) => v.toFixed(2))}`), []);
});
test("the light map is baked from this shape", () => {
  const light = JSON.parse(readFileSync("station-hall-lights.json"))["Hakaniemi way"];
  assert.equal(createHash("sha256").update(solid.position).update(solid.lit).digest("hex").slice(0, 16), light?.shape, "run node bake-metro-way.js hakaniemi-way");
});
