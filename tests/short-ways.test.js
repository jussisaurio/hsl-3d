import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import test from "node:test";
import assert from "node:assert/strict";
import { slideEye } from "../domain/camera.js";
import { addRoom, carried, deepFloor } from "../domain/indoors.js";
import { platformRoom } from "../domain/metro-hall.js";
import { layTracks } from "../domain/metro-line.js";
import { nearEntrance } from "../domain/metro-stretch.js";
import { find, holeOf, shortWays, wayRoom } from "../domain/short-ways.js";
import { stationHalls, stationPlan } from "../domain/station-halls.js";
import { waysUp } from "../domain/ways-up.js";
import { tracer, tree } from "../light-rays.js";
import * as itakeskus from "../simulation/itakeskus-folk.js";
import { shortWayMeshes } from "../short-way-meshes.js";
import { sharedSurfaces } from "../tools/shared-surfaces.js";

layTracks(new Uint8Array(readFileSync("public/metro.bin")).buffer);
const eye = 1.68, lights = JSON.parse(readFileSync("station-hall-lights.json"));
// From a door in the street to a platform, and from platform to platform.
const routes = {
  Herttoniemi: [
    [[19.7, 12], [19.7, 6], [19.7, 4], [14.2, 3], [14.2, -1], [11, -1], [5, -1.1], [2.5, -0.5]],
    [[2.5, 0.5], [14.4, 0.5], [14.4, 3], [19.7, 4], [19.7, 6], [19.7, 12]],
    [[19.9, -13], [19.9, -6], [18, -3], [18, -1], [27.6, -1], [29.5, -0.6]],
    [[29.5, 0], [27.6, 0.3], [18, 0.3], [18, 3], [19.7, 4], [19.7, 12]],
    [[-91.7, 5.5], [-91.7, 0], [-86.5, 0], [-79, 0], [-76, -0.6]],
    [[-91.3, -8], [-91.3, -3], [-87, -2], [-79, -2], [-76, -1.6]],
  ],
  "Itäkeskus": [
    [[-59.7, -2.5], [-59.7, 5.9], [-52, 5.9], [-41.5, 2.5], [-41.5, -1.2], [-50, -1.2], [-52, -1.2]],
    [[-59.8, 14], [-59.8, 5.9], [-52, 5.9], [-31, 2], [-27, -3.15], [-18.2, -3.15], [-16, -2.8]],
    [[-16, -1.6], [-18.2, -1.5], [-27, -1.5], [-28, 5], [-28, 13.2], [-26, 13.4], [-18.2, 13.4], [-16, 13.6]],
    [[-52.5, 13.6], [-42, 13.6], [-41, 9], [-31, 5], [-27.5, 13.4], [-18, 13.4], [-16, 13.6]],
    [[-16, 14.6], [-18, 15], [-27, 15], [-31, 9], [-52, 5.9], [-59.8, 5.9], [-59.8, 14]],
    [[83, -3.2], [77, -3.2], [66, -1.8], [56.5, -1.5], [46, -1.5], [44, -2]],
  ],
};
for (const [name, way] of Object.entries(shortWays)) {
  const plan = stationPlan(name), { solid, lamps, treads, lightHeight } = shortWayMeshes(name), trace = tracer(solid, tree(solid)), { street, platform } = way;
  const ground = (x, z, from) => { const deep = deepFloor(x, z, from); return deep > -Infinity ? deep : street + 0.05; };
  const inRooms = (run) => { const away = [addRoom(wayRoom(way, plan)), addRoom(platformRoom(plan))]; try { run(); } finally { for (const leave of away) leave(); } };
  test(`${name}: the plan lies on our rails, and its doors in the circle that asks for them`, () => {
    assert.equal(plan.level, platform);
    assert(Math.hypot(plan.site.x - way.site.x, plan.site.z - way.site.z) < 0.02 && Math.abs(plan.site.yaw - way.site.yaw) < 1e-4);
    for (const one of way.doors) assert(nearEntrance(...plan.toWorld(...one.at(0, 0)), street + eye));
    assert(!nearEntrance(...plan.toWorld(0, 500), street));
  });
  test(`${name}: every way up begins at an open house of the platform`, () => {
    const open = stationHalls[name].openings.filter((one) => one.way);
    assert.equal(open.length, way.wells.length);
    for (const { foot, open: [w, half], north, south } of way.wells) {
      const hit = open.find((one) => { const { [one.at.slice(6)]: u } = plan.houses[one.of ?? 0]; return u === foot && one.w === w && one.half === half; }), home = plan.houses[hit?.of ?? 0];
      assert(hit && home.way && north > home.north && south < home.south, `${foot}`);
    }
    assert(platform + plan.vault.spring <= way.under + 0.001, "the hall ends under the floor of the street");
  });
  test(`${name}: one walks from every door to the platforms and back`, () => inRooms(() => {
    for (const line of routes[name]) for (const path of [line, line.toReversed()]) {
      const down = path[0], start = way.doors.some((one) => { const [deep, side] = one.from(...down); return deep < 0 && deep > -5 && Math.abs(side) < 1; }) ? street : platform;
      let [x, z] = plan.toWorld(...down), y = ground(x, z, start + eye) + eye;
      const floors = new Set();
      for (const corner of path.slice(1)) {
        const [a, b] = plan.toWorld(...corner);
        for (let i = 0; ; i++) {
          const d = Math.hypot(a - x, b - z), s = Math.min(0.08, d);
          if (d < 0.05) break;
          assert(i < 700, `stuck at ${[...plan.toLocal(x, z), y - eye].map((v) => v.toFixed(2))} on the way to ${corner}`);
          const to = [x + (a - x) * s / d, z + (b - z) * s / d];
          const safe = slideEye({ x, y, z }, ...to, (u, w) => (find(way, plan, u, w, y) || deepFloor(u, w, y) > -Infinity ? 30 : -Infinity), undefined, null, ground);
          [x, z] = safe ? [safe.x, safe.z] : to;
          const now = ground(x, z, y) + eye;
          assert(Math.abs(now - y) < 0.13, `a step of ${(now - y).toFixed(2)} at ${plan.toLocal(x, z).map((v) => v.toFixed(2))}`);
          y = now;
          floors.add(Math.round((y - eye) * 2) / 2);
        }
      }
      assert(floors.size > 4, "goes over the stairs");
    }
  }));
  test(`${name}: the escalators run as mapped`, () => inRooms(() => {
    for (const { escalator, foot, top, own: { k, flight: f } } of way.wells) if (escalator) {
      assert(Math.abs(f.rise / f.depth - Math.tan(Math.PI / 6)) < 0.01 && f.flat > 0.5, `${f.flat}`);
      const u = (foot + top) / 2, [x, z] = plan.toWorld(u, escalator.w), [a, b] = carried(x, z, f.height(k * u) + eye);
      assert.equal(Math.sign(plan.toLocal(x + a, z + b)[0] - u), Math.sign(escalator.way > 0 ? foot - top : top - foot));
    }
  }));
  if (name === "Itäkeskus") test(`${name}: people walk on the floors, ride on the steps and appear only at the doors`, () => {
    const crowd = itakeskus.folk(plan, 20), before = new Map(), room = wayRoom(way, plan), hall = platformRoom(plan), low = new Set(), high = new Set();
    let paces = 0;
    for (let time = 5000; time < 5600; time += 0.1) {
      const now = new Set();
      for (const p of crowd(time, 1)) {
        now.add(p);
        const [u, w] = plan.toLocal(p.px, p.pz), door = way.doors.some((one) => { const [deep, side] = one.from(u, w); return deep < 1.3 && Math.abs(side) < 1.2; }), at = [u, w, p.y].map((v) => v.toFixed(2));
        const floor = Math.max(room.floor(p.px, p.pz, p.y + eye), hall.floor(p.px, p.pz, p.y + eye)), old = before.get(p);
        assert(door || Math.abs(floor - p.y) < 0.3, `${at} over ${floor}`);
        if (old) { assert(Math.hypot(p.px - old[0], p.pz - old[1]) < 0.35 && Math.abs(p.y - old[2]) < 0.2, `a jump to ${at}`); paces++; }
        else if (time > 5000) assert(door, `appears at ${at}`);
        (p.y < platform + 0.3 ? low : high).add(p);
        before.set(p, [p.px, p.pz, p.y]);
      }
      for (const p of before.keys()) if (!now.has(p)) before.delete(p);
    }
    assert(paces > 20000 && low.size > 15 && high.size > 15, `${paces} ${low.size} ${high.size}`);
  });
  test(`${name}: only past a door is somebody inside, and nobody stands over a hole`, () => {
    for (const { at } of way.doors) {
      const here = (deep) => find(way, plan, ...plan.toWorld(...at(0, deep)), street + eye);
      assert(here(-3) && !here(-3).inside && here(0.4).inside && !here(-6));
    }
    for (const { own } of way.wells) { const [a, b, n, s] = holeOf(own); assert.equal(find(way, plan, ...plan.toWorld(own.k * (a + 0.6), own.k * (n + s) / 2), street + eye)?.floor === street, false, `${b}`); }
  });
  test(`${name}: the drawn floor lies under every place, and nobody sees out`, () => {
    let asked = 0;
    const holes = [];
    for (const from of [street, platform]) for (let u = -96; u < 82; u += 0.7) for (let w = -11; w < 17; w += 0.45) {
      const at = find(way, plan, ...plan.toWorld(u, w), from + eye);
      // Between the leaf of a door and its sill the pavement goes on.
      if (way.doors.some((one) => { const [deep, side] = one.from(u, w); return deep < 0 && deep > -0.2 && Math.abs(side) < 2; })) continue;
      if (!at?.inside || at.floor < platform + 0.5 && way.wells.some(({ own: { k, foot } }) => k * u < foot + 0.15 && k * u > foot - 1.5)) continue;
      asked++;
      const y = at.floor + eye, under = trace(u, y, w, 0, -1, 0).t - eye, over = trace(u, y, w, 0, 1, 0).t;
      assert(Math.abs(under) < 0.2 || under < 0 && under > -1, `floor ${under.toFixed(2)} off at ${u.toFixed(1)}, ${w.toFixed(1)}`);
      assert(over > 0.45 && over < 5.2, `ceiling ${over.toFixed(2)} over ${u.toFixed(1)}, ${w.toFixed(1)}`);
      for (let i = 0; i < 32; i++) {
        const a = i * Math.PI / 16 + 0.03, rise = [0, 0.5, -0.3, 0.15, -0.8][i % 5], l = Math.hypot(1, rise), c = Math.cos(a), d = Math.sin(a);
        if (trace(u, y, w, c / l, rise / l, d / l).tri >= 0) continue;
        if (way.doors.some((one) => { const [p, q] = one.from(u, w), [r, s] = one.from(u + c, w + d), t = p / (p - r); return t > 0 && Math.abs(q + (s - q) * t) < one.half + 0.06; })) continue;
        // Out onto the platform. The last 10 cm before it are the wall of its house.
        if (way.wells.some((one) => { const t = (one.foot - u) / c, v = w + t * d; return t > 0 && (Math.abs(v - one.open[0]) < one.open[1] + 0.16 || t < 6 && [one.north, one.south].some((side) => Math.abs(v - side) < 0.8)); })) continue;
        holes.push([u, w, at.floor, a].map((v) => v.toFixed(2)).join(" "));
      }
    }
    assert(asked > 500, String(asked));
    assert.deepEqual(holes.slice(0, 5), [], String(holes.length));
    assert(lamps.length > 50 && treads.length === way.wells.filter((one) => one.escalator).length && solid.index.length / 3 < 6000, `${solid.index.length / 3}`);
    assert(waysUp[name].flights.every((list) => list.length <= 2), "the shader knows two flights");
  });
  test(`${name}: no two surfaces lie in one place, or they flicker`, () => {
    const all = [];
    for (let i = 0; i < solid.inner; i += 3) { const three = [...solid.index.subarray(i, i + 3)]; all.push({ id: solid.ids[three[0]], p: three.map((k) => [...solid.position.subarray(3 * k, 3 * k + 3)]) }); }
    assert.deepEqual(sharedSurfaces(all).filter(({ alike }) => alike).map(({ ids, at }) => `${ids} at ${at.map((v) => v.toFixed(2))}`), []);
  });
  test(`${name}: the light map is baked from this shape`, () => {
    const light = lights[name + " way"];
    assert.equal(createHash("sha256").update(solid.position).update(solid.lit).digest("hex").slice(0, 16), light?.shape, `run node bake-metro-way.js ${way.file}-way`);
    assert.equal(light.height, lightHeight);
  });
}
