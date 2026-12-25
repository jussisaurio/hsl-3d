import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import test from "node:test";
import assert from "node:assert/strict";
import { placeLink } from "../application/place-link.js";
import { slideEye } from "../domain/camera.js";
import { toLocal, toWorld } from "../domain/great-hall.js";
import { addRoom, carried, deepFloor } from "../domain/indoors.js";
import { areas, doors, flights, hall, house, levels, long, mouths, other, route, short, wayDown } from "../domain/metro-way.js";
import { preset } from "../places.js";
import { createMetroFolk } from "../simulation/metro-folk.js";
import { tracer, tree } from "../light-rays.js";
import { finish, wayMeshes } from "../metro-way-meshes.js";
import { entryGeometry } from "../entry-geometry.js";
import { belt, entrances } from "../domain/station-entrances.js";
import { sharedSurfaces } from "../tools/shared-surfaces.js";

const eye = 1.68, street = 4.189;
const ground = (x, z, from) => { const deep = deepFloor(x, z, from); return deep > -Infinity ? deep : street; };
function walk(line, start = street) {
  let [x, z] = toWorld(...line[0]), y = ground(x, z, start + eye) + eye, steepest = 0;
  for (const corner of line.slice(1)) {
    const [a, b] = toWorld(...corner);
    for (let i = 0; ; i++) {
      const d = Math.hypot(a - x, b - z), s = Math.min(0.08, d);
      if (d < 0.05) break;
      assert(i < 1200, `stuck at ${[x, y, z].map((v) => v.toFixed(2))} on the way to ${corner}`);
      const to = [x + (a - x) * s / d, z + (b - z) * s / d], safe = slideEye({ x, y, z }, ...to, () => -Infinity, undefined, null, ground);
      [x, z] = safe ? [safe.x, safe.z] : to;
      const now = ground(x, z, y) + eye;
      steepest = Math.max(steepest, Math.abs(now - y));
      y = now;
    }
  }
  return [y - eye, steepest];
}

test("one walks from the square to the platform and back", () => {
  doors.open = true;
  const away = addRoom(wayDown);
  for (const [line, end] of [[route, levels.platform], [other, levels.tunnel], [[...other.slice(0, 6), ...route.slice(6)], levels.platform]]) {
    const [y, step] = walk(line);
    assert(Math.abs(y - end) < 0.01, `${y} instead of ${end}`);
    assert(step < 0.13, `a step of ${step}`);
    const [back, up] = walk([...line].reverse(), end);
    assert(back > 3.9 && up < 0.13, `back at ${back} with a step of ${up}`);
  }
  away();
});

test("the escalators have the mapped length, direction and a real slope", () => {
  const away = addRoom(wayDown);
  for (const f of flights) assert(f.flat > 0.8 && Math.abs(f.rise / f.depth - Math.tan(Math.PI / 6)) < 0.01);
  assert(Math.abs((long.from - long.to) / long.speed - 51) < 2, `${(long.from - long.to) / long.speed} s`);
  const at = (f, lane) => { const u = (f.from + f.to) / 2, [x, z] = toWorld(u, lane.w); return carried(x, z, f.height(u) + eye); };
  // Three of the long ones run up and one down.
  assert.deepEqual(long.lanes.map((lane) => Math.sign(at(long, lane)[0])), [1, 1, -1, 1]);
  assert.equal(at(short, short.lanes[1]), undefined);
  away();
});

const { solid, treads, lightHeight } = wayMeshes(), trace = tracer(solid, tree(solid));
// Behind the steps of the entrances, whose shafts are another model, and before the doors to the platform.
const mine = (u) => u > house.west + 0.4 && u < mouths[1].at(9.6) && u > -200;
const inShaft = (u, w) => w < 6 && !(u > mouths[0].at(9.6) && u < mouths[1].at(9.6));

test("the drawn floor lies under every place one can stand on", () => {
  let asked = 0;
  for (const { area: [a, b, c, d], floor, ceiling } of areas) for (let i = 0; i <= 14; i++) for (let j = 0; j <= 14; j++) {
    const u = a + (b - a) * i / 14 + 0.003, w = c + (d - c) * j / 14 + 0.003, y = floor(u, w);
    if (!mine(u) || inShaft(u, w)) continue;
    // Areas reach a little into each other: ask only where this one is what a walker stands on.
    const [x, z] = toWorld(u, w);
    if (Math.abs(wayDown.floor(x, z, y + eye) - y) > 0.001) continue;
    const under = trace(u, y + eye, w, 0, -1, 0).t - eye, over = trace(u, y + eye, w, 0, 1, 0).t + eye;
    assert(Math.abs(under) < 0.15, `floor ${under.toFixed(2)} off at ${u.toFixed(2)}, ${w.toFixed(2)}, ${y.toFixed(2)}`);
    const top = typeof ceiling === "function" ? ceiling(w) : ceiling;
    assert(over > 2.2 && (top === Infinity || over < 7.5), `ceiling ${over.toFixed(2)} over ${u.toFixed(2)}, ${w.toFixed(2)}`);
    asked++;
  }
  assert(asked > 1500, String(asked));
});

test("nothing stands in the way of the route", () => {
  for (const line of [route.slice(2), other.slice(2)]) for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1], line[i]], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.25);
    let y;
    for (let k = 0; k < n; k++) {
      const [p, q] = [k, k + 1].map((v) => [0, 1].map((d) => a[d] + (b[d] - a[d]) * v / n));
      if (!mine(p[0]) || !mine(q[0]) || inShaft(...p)) continue;
      y = areas.filter(({ area: [c, d, e, f] }) => p[0] >= c && p[0] <= d && p[1] >= e && p[1] <= f).map(({ floor }) => floor(...p)).sort((m, o) => Math.abs(m - (y ?? levels.tunnel)) - Math.abs(o - (y ?? levels.tunnel)))[0];
      for (const h of [0.4, 1.1, 1.7]) {
        const d = [q[0] - p[0], 0, q[1] - p[1]], l = Math.hypot(...d);
        assert(trace(p[0], y + h + 0.15, p[1], d[0] / l, 0, d[2] / l, l).tri < 0, `something at ${p.map((v) => v.toFixed(2))}, ${h} m over ${y.toFixed(2)}`);
      }
    }
  }
});

// What is drawn there: the walls and floors, the moving steps as metro-way-shader.js
// places them, and the lowest metre of the shafts of K and L.
function drawn(phase) {
  const list = [], face = (id, ...q) => list.push({ id, p: [q[0], q[1], q[2]] }, { id, p: [q[0], q[2], q[3]] });
  for (let i = 0; i < solid.inner; i += 3) {
    const three = [...solid.index.subarray(i, i + 3)];
    list.push({ id: solid.ids[three[0]], p: three.map((k) => [...solid.position.subarray(3 * k, 3 * k + 3)]) });
  }
  for (const { flight, way, w, half, steps } of treads) for (let j = -1; j <= steps; j++) {
    const f = flights[flight], at = (d) => f.from - Math.max(0, Math.min(f.from - f.to, (j + way * phase + d) * f.depth)), y = f.height(at(0.5));
    face("step", [at(0), y, w - half], [at(0), y, w + half], [at(1), y, w + half], [at(1), y, w - half]);
  }
  for (const m of mouths) {
    const entry = entrances[m.code], { position, paint } = entryGeometry(entry).solid.attributes, turn = [Math.cos(entry.yaw), Math.sin(entry.yaw)];
    const last = belt.top + belt.pitch * belt.steps + 0.17;
    for (let i = 0; i < position.count; i += 3) {
      const kind = paint.getW(i), p = [0, 1, 2].map((k) => {
        const x = position.getX(i + k), z = kind === 5 || kind === 6 ? Math.max(position.getZ(i + k), -last) : position.getZ(i + k);
        const [u, w] = toLocal(entry.x + turn[0] * x + turn[1] * z, entry.z - turn[1] * x + turn[0] * z);
        return [u, m.street + 0.01 + position.getY(i + k), w];
      });
      if (Math.min(...p.map(([u]) => (u - m.u) * m.out)) > 8.4) list.push({ id: "entrance", p });
    }
  }
  return list;
}
test("no two surfaces lie in one place, or they flicker", () => {
  for (const phase of [0, 0.45]) {
    // One entrance is not my model, and beams touch the ceiling where nobody sees them.
    const bad = sharedSurfaces(drawn(phase)).filter(({ ids, alike, up }) => (alike || ids.includes("step")) && ids.some((id) => id !== "entrance") && !(up > 0.9 && ids.every((id) => id === finish.beam)));
    assert.deepEqual(bad.map(({ ids, area, at }) => `${ids} ${area.toFixed(3)} m2 at ${at.map((v) => v.toFixed(2))}`), []);
  }
});

test("the light map is baked from this shape", () => {
  const light = JSON.parse(readFileSync("metro-way-light.json"));
  assert.equal(createHash("sha256").update(solid.position).update(solid.lit).digest("hex").slice(0, 16), light.shape, "run node bake-metro-way.js");
  assert.equal(light.height, lightHeight);
  assert.equal(treads.length, 6);
  assert(solid.inner / 3 < 12000 && hall.ceiling < 3);
});

test("people walk on the floor and ride on the steps", () => {
  const steps = (time) => (f) => time / f.seconds % 1, seen = new Set();
  let before;
  for (let time = 5000; time < 5400; time += 0.5) {
    const now = createMetroFolk(steps(time))(time, 1);
    assert(now.length > 20);
    now.forEach((p, i) => {
      if (p.px < 42) return;
      const y = wayDown.floor(p.px, p.pz, p.y + eye);
      assert(Math.abs(y - p.y) < 0.18, `${p.y.toFixed(2)} over ${y.toFixed(2)} at ${p.px.toFixed(1)}, ${p.pz.toFixed(1)}`);
      seen.add(Math.round(p.y));
      if (before) assert(Math.hypot(p.px - before[i][0], p.pz - before[i][1]) < 0.85, "a jump");
    });
    before = now.map((p) => [p.px, p.pz]);
  }
  assert(seen.size > 15);
});

test("a link opens before the mouth of K, looking down", () => {
  const shot = preset(placeLink(new URLSearchParams("station=metro")), 1440, 900), [u, w] = toLocal(shot.x, shot.z), K = mouths[0];
  assert(u < K.at(-3) && u > K.at(-9) && Math.abs(w - K.w) < 0.4);
  assert(Math.abs(shot.yaw - (0.054 - Math.PI / 2)) < 1e-6 && shot.indoors === "mouth");
});

test("without a platform the doors are shut and people stay above", () => {
  const away = addRoom(wayDown);
  doors.open = false;
  const y = levels.platform + eye, before = toWorld(house.west + 1.3, 35.55), behind = toWorld(house.west - 1, 35.55);
  assert(Number.isFinite(wayDown.ceiling(...before, y)) && wayDown.ceiling(...behind, y) === -Infinity);
  const folk = createMetroFolk(() => 0);
  for (let time = 0; time < 600; time += 7) for (const p of folk(time, 1)) assert(p.y > levels.compass - 0.01);
  doors.open = true;
  const seen = new Set();
  for (let time = 0; time < 600; time += 7) for (const p of folk(time, 1)) seen.add(Math.round(p.y));
  assert(seen.has(levels.platform));
  away();
});
