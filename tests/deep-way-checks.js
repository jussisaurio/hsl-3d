import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import test from "node:test";
import assert from "node:assert/strict";
import { slideEye } from "../domain/camera.js";
import { addRoom, carried, deepFloor } from "../domain/indoors.js";
import { find as findOn, wayRoom as roomOn } from "../domain/deep-ways.js";
import { platformRoom } from "../domain/metro-hall.js";
import { levels, rails } from "../domain/metro-way.js";
import { hallMeshes } from "../metro-hall-meshes.js";
import { reveal } from "../metro-way-meshes.js";
import { layTracks, trackPoint, tracks } from "../domain/metro-line.js";
import { bore } from "../domain/metro.js";
import { nearEntrance } from "../domain/metro-stretch.js";
import { stationPlan } from "../domain/station-halls.js";
import { deepWayMeshes } from "../presentation/deep-way-meshes.js";
import { bundledKeys } from "../domain/map-source.js";
import { localTile, tileSize } from "../domain/grid.js";
import { houseTriangles, ready } from "../bake-solids.js";
import { tracer, tree } from "../light-rays.js";
import { sharedSurfaces } from "../tools/shared-surfaces.js";

// What must hold for every station with ways of domain/deep-ways.js. `routes` are lines in
// the metres of its hall that somebody walks, from the floors `starts` to the floors `ends`.
// Rooms lower than `levelled` need no house over them. `steps` counts the belts of steps,
// and no ceiling is further over a floor than `tallest`.
export const eye = 1.68;
layTracks(new Uint8Array(readFileSync("public/metro.bin")).buffer);
export function checkWay({ name, way, routes, starts, ends, folk, steps, levelled = way.platform + 20, tallest = 7.8 }) {
  const plan = stationPlan(name), { doors, site } = way, find = (...at) => findOn(way, ...at), wayRoom = (hall) => roomOn(way, hall);
  // Where the steps are at u, or as high as anything if none are there.
  const slope = (u) => Math.max(...[...way.shafts, ...way.stairs].filter(({ k, flight: f, front }) => k * u > (front === undefined ? f.to - 1 : k * front) && k * u < f.from + 1).map(({ k, flight: f }) => f.height(k * u)));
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
        const to = [x + (a - x) * s / d, z + (b - z) * s / d], held = plan.toLocal(...to), low = y < way.platform + 3;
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
  test(name + ": one walks from the doors to the platform and up again", () => inRooms(() => {
    for (const [route, line] of Object.entries(routes)) {
      const { end, steepest } = walk(line, starts[route]);
      assert(Math.abs(end - ends[route]) < 0.12 && steepest < 0.13, `${route}: ${end} instead of ${ends[route]}, a step of ${steepest}`);
    }
  }));
  test(name + ": the doors stand where the rails put them, in the circles that bring them", () => {
    assert(Math.hypot(plan.site.x - site.x, plan.site.z - site.z) < 0.02 && Math.abs(plan.site.yaw - site.yaw) < 1e-4);
    for (const door of doors) { const [x, z] = plan.toWorld(...door.at(0, 0)); assert(nearEntrance(x, z, door.street + 1.7), door.name); }
  });
  test(name + ": only past a door is somebody inside", () => {
    for (const door of doors) {
      const at = (deep) => find(plan, ...plan.toWorld(...door.at(0, deep)), door.street + eye);
      assert(at(-3) && !at(-3).inside && at(0.6).inside && !at(-6), door.name);
    }
  });
  test(name + ": of the escalators at least one runs down and one up, at thirty degrees", () => inRooms(() => {
    for (const { k, flight: f } of way.shafts) {
      assert(f.flat > 0.6 && Math.abs(f.rise / f.depth - Math.tan(Math.PI / 6)) < 0.01, `${f.flat}`);
      const ways = f.lanes.map(({ w }) => { const u = (f.from + f.to) / 2, [x, z] = plan.toWorld(k * u, k * w), [a, b] = carried(x, z, f.height(u) + eye), [to] = plan.toLocal(x + a, z + b); return Math.sign(k * to - u); });
      assert(ways.includes(-1) && ways.includes(1), String(ways));
    }
  }));
  const { solid, lamps, treads } = deepWayMeshes(way), trace = tracer(solid, tree(solid));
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
  // Whether a look passes the open end of a handrail: at both ends of every escalator the
  // stairs of metro-way-meshes.js leave a crack between its cheek and the glass, and a slit
  // below it. See tasks/station-entries.md.
  const slit = (from, d) => [...way.shafts, ...way.stairs].some(({ k, flight: f }) => [[f.from + rails - 0.445, f.high], [f.to - rails + 0.445, f.low]].some(([end, floor]) => {
    const t = (k * end - from[0]) / d[0], y = from[1] + t * d[1] - floor, w = k * (from[2] + t * d[2]);
    return t > 0 && y > -0.05 && y < 0.95 && f.lanes.some((lane) => Math.abs(Math.abs(w - lane.w) - f.half - 0.1) < 0.12);
  }));
  test(name + ": the drawn floor lies under every place, and nobody sees out", () => {
    const holes = [];
    let asked = 0;
    const seen = inRooms(() => Object.entries(routes).flatMap(([route, line]) => walk(line, starts[route]).seen));
    for (const [k, [u, w, y]] of seen.entries()) {
      if (k % 4) continue;
      const here = find(plan, ...plan.toWorld(u, w), y + eye), low = y < way.platform + 1;
      if (!here?.inside || low && way.mouths.every(({ k, front }) => k * (u - front) < 0.3)) continue;
      // The sill of a door slopes a little.
      if (doors.some((door) => { const [deep, side] = door.from(u, w); return y > 0 && deep < 0.4 && Math.abs(side) < 2; })) continue;
      const under = trace(u, y + eye, w, 0, -1, 0).t - eye, over = trace(u, y + eye, w, 0, 1, 0).t + eye;
      assert(Math.abs(under) < 0.21, `floor ${under.toFixed(2)} off at ${[u, w, y].map((v) => v.toFixed(2))}`);
      assert(over > 2.1 && over < tallest, `ceiling ${over.toFixed(2)} at ${[u, w, y].map((v) => v.toFixed(2))}`);
      asked++;
      for (let i = 0; i < 32; i++) {
        const a = i * Math.PI / 16 + 0.03, rise = [0, 0.5, -0.3, 0.15][i % 4], l = Math.hypot(1, rise), hit = trace(u, y + eye, w, Math.cos(a) / l, rise / l, Math.sin(a) / l);
        if (hit.tri >= 0) {
          const d = [Math.cos(a) / l, rise / l, Math.sin(a) / l], spot = [u, y + eye, w].map((v, n) => v + hit.t * d[n]);
          // The steps move and are drawn apart. They hide what lies below them.
          // From the platform a ray may pass out through the hall, whose rock is not part of this.
          const out = low && Math.abs(spot[1] - y) > 6;
          // The rim of an opening to the platform: a hair further in is the vault, further out the hall.
          const rim = low && way.mouths.some(({ k, front }) => Math.abs(spot[0] - front - k * reveal) < 0.01);
          assert(!hit.back || out || rim || slit([u, y + eye, w], d) || spot[1] < slope(spot[0]) + 0.05 || faced(spot, d), `the back of ${solid.ids[solid.index[3 * hit.tri]]} at ${spot.map((v) => v.toFixed(2))} from ${[u, w, y].map((v) => v.toFixed(2))}`);
          continue;
        }
        // Out through the open ends to the platform and through the doors to the street.
        if (y < way.platform + 9 && way.mouths.some(({ k, front, middle, half }) => { const t = (front + k * reveal - u) / Math.cos(a); return t > 0 && Math.abs(w + t * Math.sin(a) - middle) < half + 0.05; })) continue;
        if (doors.some((door) => { const [deep, side] = door.from(u, w), [d1, s1] = door.from(u + Math.cos(a), w + Math.sin(a)), out = deep / (deep - d1); return y > 0 && out > 0 && Math.abs(side + (s1 - side) * out) < door.half + 0.05; })) continue;
        if (slit([u, y + eye, w], [Math.cos(a) / l, rise / l, Math.sin(a) / l])) continue;
        holes.push([u, w, y, a, rise].map((v) => v.toFixed(2)).join(" "));
      }
    }
    assert(asked > 300, String(asked));
    assert.deepEqual(holes.slice(0, 5), [], String(holes.length));
    assert(lamps.length > 100 && treads.length === steps && solid.index.length / 3 < 24000, `${solid.index.length / 3}`);
  });
  test(name + ": all rooms lie inside the houses over them, or one walks in from the street", async (t) => {
    await ready();
    const near = [], [cx, cz] = plan.toWorld(0, 0), reach = tileSize / 2 + 160;
    for (const key of bundledKeys()) {
      const [a, b] = localTile(key);
      if (Math.abs((a + 0.5) * tileSize - cx) < reach && Math.abs((b + 0.5) * tileSize - cz) < reach) near.push(houseTriangles(key));
    }
    // Further out the houses come with the map, which is not in the repository.
    if (!near.length) return t.skip("no house of this place is in the repository");
    const covered = (x, z, y) => near.some((t) => {
      for (let i = 0; i < t.length; i += 9) {
        const [ax, ay, az, bx, by, bz, qx, qy, qz] = t.subarray(i, i + 9), d = (bz - qz) * (ax - qx) + (qx - bx) * (az - qz);
        if (Math.abs(d) < 1e-6) continue;
        const p = ((bz - qz) * (x - qx) + (qx - bx) * (z - qz)) / d, q = ((qz - az) * (x - qx) + (ax - qx) * (z - qz)) / d;
        if (p >= 0 && q >= 0 && p + q <= 1 && p * ay + q * by + (1 - p - q) * qy > y + 2) return true;
      }
      return false;
    });
    // What lies deep under a square needs no house over it.
    for (const { points, floor, shut } of way.rooms) if (!shut && floor > levelled) for (const i of [0, 1, 2, 3]) for (const t of [0.04, 0.5]) {
      const at = [0, 1].map((k) => points[i][k] * (1 - t) + points[(i + 2) % 4][k] * t);
      assert(covered(...plan.toWorld(...at), floor), `nothing over ${at.map((v) => v.toFixed(1))}`);
    }
  });
  test(name + ": no two surfaces of the way lie in one place", () => {
    const all = [];
    for (let i = 0; i < solid.inner; i += 3) { const three = [...solid.index.subarray(i, i + 3)]; all.push({ id: solid.ids[three[0]], p: three.map((k) => [...solid.position.subarray(3 * k, 3 * k + 3)]) }); }
    assert.deepEqual(sharedSurfaces(all).filter(({ alike }) => alike).map(({ ids, at }) => `${ids} at ${at.map((v) => v.toFixed(2))}`), []);
  });
  test(name + ": no shaft cuts into the tunnel of a track", () => {
    for (const track of tracks) for (let s = 0; s < track.length; s++) {
      const [x, z] = trackPoint(track, s, [0, 0]), [u, w] = plan.toLocal(x, z);
      for (const { k, flight: f, front } of way.shafts) {
        // Further up it runs over the crown of the bore.
        if (k * u < k * front || k * u > f.from || f.height(k * u) > way.platform + bore.crown + 1) continue;
        const [n, r] = f.walls, away = Math.max(n - k * w, k * w - r);
        assert(away > bore.wall + 0.15, `${away.toFixed(2)} from the track at ${u.toFixed(1)}, ${w.toFixed(1)}`);
      }
    }
  });
  test(name + ": nothing of the hall hangs in the openings to the way", () => {
    const { solid: hall } = hallMeshes(plan), look = tracer(hall, tree(hall)), y = levels.platform + eye;
    for (const { k, front, middle, half } of way.mouths) for (const side of [-0.8, -0.4, 0, 0.4, 0.8]) {
      const { t } = look(front - k * 0.6, y, middle + side * half, k, 0, 0);
      assert(t > 0.6 + reveal + 0.02, `something ${t.toFixed(2)} m ahead at ${front}, ${(middle + side * half).toFixed(2)}`);
    }
  });
  // The two are drawn from both sides, so it does not matter which way a surface looks.
  test(name + ": the hall and the way do not lie on each other where they meet", () => {
    const parts = [["hall", hallMeshes(plan).solid, way.platform - levels.platform], ["way", solid, 0]];
    const all = parts.flatMap(([from, { index, inner, position: p }, up]) => Array.from({ length: inner / 3 }, (_, i) => ({ id: from, p: [0, 1, 2].map((k) => { const v = 3 * index[3 * i + k]; return [p[v], p[v + 1] + up, p[v + 2]]; }) })));
    assert.deepEqual(sharedSurfaces(all).filter(({ ids: [a, b] }) => a !== b).map(({ area, at }) => `${area.toFixed(2)} at ${at.map((v) => v.toFixed(2))}`), []);
  });
  test(name + ": people walk on the floor, ride on the steps and appear only behind the doors", () => {
    const crowd = folk(plan, 16), before = new Map(), room = wayRoom(plan), hall = platformRoom(plan);
    let paces = 0, riding = 0;
    for (let time = 5000; time < 5700; time += 0.1) {
      const now = new Set();
      for (const p of crowd(time, 1)) {
        now.add(p);
        const [u, w] = plan.toLocal(p.px, p.pz), door = doors.some((one) => { const [deep, side] = one.from(u, w); return deep < 1.3 && Math.abs(side) < 1.2; });
        const floor = Math.max(room.floor(p.px, p.pz, p.y + eye), hall.floor(p.px, p.pz, p.y + eye));
        assert(door || Math.abs(floor - p.y) < 0.3, `${[u, w, p.y].map((v) => v.toFixed(2))} over ${floor}`);
        const old = before.get(p);
        if (old) { assert(Math.hypot(p.px - old[0], p.pz - old[1]) < 0.35 && Math.abs(p.y - old[2]) < 0.2, `a jump to ${[u, w, p.y].map((v) => v.toFixed(2))}`); paces++; }
        else if (time > 5000) assert(door, `appears at ${[u, w]}`);
        if (p.y > way.platform + 2 && p.y < way.platform + 24) riding++;
        before.set(p, [p.px, p.pz, p.y]);
      }
      for (const p of before.keys()) if (!now.has(p)) before.delete(p);
    }
    assert(paces > 20000 && riding > 1000, `${paces} ${riding}`);
  });
  test(name + ": the light of the ways fits their surfaces", () => {
    const told = JSON.parse(readFileSync("station-hall-lights.json"))[`${name} way`], shape = createHash("sha256").update(solid.position).update(solid.lit).digest("hex").slice(0, 16);
    assert.equal(told?.shape, shape, `run node bake-metro-way.js ${name.toLowerCase()}-way`);
  });
  return plan;
}
