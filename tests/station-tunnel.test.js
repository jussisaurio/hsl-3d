import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import test from "node:test";
import { inside as greatHall, toLocal, toWorld } from "../domain/great-hall.js";
import { addRoom, carried, deepFloor, indoorCeiling } from "../domain/indoors.js";
import { hall, levels, long, shaft, wayDown } from "../domain/metro-way.js";
import { arm, armFloor, armShops, belts, exitA, exitB, exitCity, exitRooms, exits, passages, quarter, ring, shops } from "../domain/station-tunnel.js";
import { tracer, tree } from "../light-rays.js";
import { finish, wayMeshes } from "../metro-way-meshes.js";
import { shortWayMeshes } from "../short-way-meshes.js";
import { tunnelMeshes } from "../presentation/station-tunnel-meshes.js";
import { armFolk, cityFolk, tunnelFolk } from "../simulation/tunnel-folk.js";
import { sharedSurfaces } from "../tools/shared-surfaces.js";
import { routes } from "./station-routes.js";

const eye = 1.7, street = exitA.street, deck = levels.deck;
const own = tunnelMeshes(), [exit, second, third] = exits.map(([one]) => shortWayMeshes(one)), whole = wayMeshes();
const inRooms = (run) => { const away = [greatHall, wayDown, ring, ...exitRooms].map(addRoom); try { run(); } finally { for (const leave of away) leave(); } };
const ground = (x, z, y) => { const deep = deepFloor(x, z, y); return deep > -Infinity ? deep : street; };
function walk(line, from) {
  let y = from + eye, steepest = 0;
  for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1], line[i]], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.1);
    for (let k = 1; k <= n; k++) {
      const u = a[0] + (b[0] - a[0]) * k / n, w = a[1] + (b[1] - a[1]) * k / n, [x, z] = toWorld(u, w), now = ground(x, z, y) + eye;
      assert(indoorCeiling(x, z, y) >= now - 0.01, `stopped at ${u.toFixed(2)}, ${w.toFixed(2)}, ${(y - eye).toFixed(2)}`);
      steepest = Math.max(steepest, Math.abs(now - y));
      y = now;
    }
  }
  return [y - eye, steepest];
}
// All of it in the metres of the great hall.
const faces = ({ index, ids, position, inner = index.length }, name, place = (p) => p) => Array.from({ length: inner / 3 }, (_, i) => { const three = [...index.subarray(3 * i, 3 * i + 3)]; return { id: name + ids[three[0]], p: three.map((k) => place([...position.subarray(3 * k, 3 * k + 3)])) }; });
const all = [...faces(own.solid, "ring "), ...faces(exit.solid, "exit ", ([x, y, z]) => [z, y, -x]), ...faces(second.solid, "B ", ([x, y, z]) => [z, y, -x]), ...faces(third.solid, "city "), ...faces(whole.solid, "way ")];
// The ramps under the steps are part of it here, in the drawn index they are not.
const ramps = [...faces({ ...own.solid, inner: undefined }, "ring "), ...faces({ ...exit.solid, inner: undefined }, "exit ", ([x, y, z]) => [z, y, -x]), ...faces({ ...second.solid, inner: undefined }, "B ", ([x, y, z]) => [z, y, -x]), ...faces({ ...third.solid, inner: undefined }, "city "), ...faces({ ...whole.solid, inner: undefined }, "way ")];
const world = { position: new Float32Array(ramps.flatMap(({ p }) => p.flat())), index: new Uint32Array(ramps.length * 3).map((_, i) => i) };
const trace = tracer(world, tree(world));

test("one walks from Kaivokatu round the compass level and out again, and down to it by the western escalators", () => inRooms(() => {
  for (const [name, from, to] of [["arm", levels.tunnel, levels.tunnel], ["fromA", street, deck], ["toA", deck, street], ["outB", deck, exitB.street], ["city", deck, exitCity.street], ["down", deck, levels.compass], ["up", levels.compass, deck]]) {
    const [y, step] = walk(routes[name], from);
    assert(Math.abs(y - to) < 0.02 && step < 0.13, `${name}: ${y.toFixed(2)} with a step of ${step.toFixed(2)}`);
    const [back] = walk([...routes[name]].reverse(), to);
    assert(Math.abs(back - from) < 0.02, `${name} back: ${back.toFixed(2)}`);
  }
  // One belt runs down to the east, the other up to the west.
  for (const f of belts) { const u = -(f.from + f.to) / 2, [x, z] = toWorld(u, -f.lanes[0].w), way = carried(x, z, f.height(-u) + eye); assert(Math.sign(way[0]) === f.lanes[0].way && f.flat > 0.8); }
}));

test("the passages lie on the mapped lines, and the shops at their points", () => {
  const inside = ([u, w]) => Object.values(passages).some(([a, b, n, s]) => u >= a && u <= b && w >= n && w <= s);
  // OpenStreetMap, ways 18378910 and 52135522, in the metres of the hall.
  for (const line of [[[-26, 19.9], [-69, 19.2], [-70.1, 19.1], [-70.1, 22.1], [-70.3, 35.7], [-70.5, 45.1], [-70.6, 50.6], [-64.5, 50.7], [-12, 51.05]]])
    for (let i = 1; i < line.length; i++) for (let t = 0; t <= 1; t += 0.05) { const p = line[i].map((v, k) => line[i - 1][k] + (v - line[i - 1][k]) * t); assert(inside(p), `${p}`); }
  // Ways 1267516711 and 1267516712.
  for (const [u, w] of [[11.5, 14], [11.35, 25], [11.2, 38.6], [11, 51.3], [11, 55.4], [0, 51.15]]) assert(inside([u, w]) || (u > arm.west + 1 && u < arm.east - 1 && w < arm.south), `${u}, ${w}`);
  assert((armFloor(14) - armFloor(47)) / 32 < 0.055);
  for (const { u, look, name } of armShops) if (name !== "Alko") assert.equal(u, look > 0 ? arm.west : arm.east);
  // Ways 1570677369, 480375118 and 28639578.
  for (const p of [[-2.8, 53], [-2.9, 55.7], [-3, 61.4], [10.9, 61.5], [35.4, 61.7], [35.4, 64.9]]) assert(inside(p), `${p}`);
  for (const f of belts) assert(Math.abs((f.north + f.south) / 2 - (f.lanes[0].way > 0 ? 24.75 : 45.25)) < 0.3);
  for (const { name, w, floor } of shops) assert(Math.abs(w - (w < 30 ? 13.4 : 52.8)) < (floor === levels.compass ? 9.7 : 4.1), name);
});

test("the drawn floor lies under every place one can stand on, with room overhead", () => inRooms(() => {
  let asked = 0;
  for (let u = -74; u < 54; u += 0.31) for (let w = 3.4; w < 73; w += 0.29) for (const y of [levels.compass, deck, street, deck + 0.8, deck + 1.7, deck + 3.4, levels.compass + 1.7]) {
    const [x, z] = toWorld(u, w), floor = deepFloor(x, z, y + eye);
    if (floor === -Infinity || (w > 54 && w < 60.6 && floor > 3) || (u > hall.east && w < 8 ) || (u > hall.east && w > 12 && w < 17 && u < 9) || (u > -27 && w < 7)) continue;
    const under = trace(u, floor + eye, w, 0, -1, 0).t - eye, over = trace(u, floor + eye, w, 0, 1, 0).t + eye;
    assert(Math.abs(under) < 0.2, `floor ${under.toFixed(2)} off at ${u.toFixed(2)}, ${w.toFixed(2)}, ${floor.toFixed(2)}`);
    assert(over > 2.1, `ceiling ${over.toFixed(2)} over ${u.toFixed(2)}, ${w.toFixed(2)}, ${floor.toFixed(2)}`);
    asked++;
  }
  assert(asked > 8000, String(asked));
}));

test("nothing stands in the way, and nowhere does one look out of the model", () => inRooms(() => {
  for (const [name, from] of [["arm", levels.tunnel], ["fromA", street], ["toA", deck], ["outB", deck], ["city", deck], ["down", deck], ["up", levels.compass]]) {
    const line = routes[name];
    let y = from + eye;
    for (let i = 1; i < line.length; i++) {
      const [a, b] = [line[i - 1], line[i]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.ceil(l / 0.5), d = [(b[0] - a[0]) / l, 0, (b[1] - a[1]) / l];
      for (let k = 0; k < n; k++) {
        const u = a[0] + (b[0] - a[0]) * k / n, w = a[1] + (b[1] - a[1]) * k / n;
        y = ground(...toWorld(u, w), y) + eye;
        // Before the doors one stands in the street.
        if (w < 4 || (w > 56 && w < 60.8 && y > street + 1)) continue;
        for (const h of [-0.6, 0]) assert(trace(u, y + h, w, ...d, l / n).tri < 0, `${name}: something at ${u.toFixed(2)}, ${w.toFixed(2)}, ${h}`);
        for (let q = 0; q < 160; q++) {
          const v = 1 - 2 * (q + 0.5) / 160, t = q * 2.39996, r = Math.sqrt(1 - v * v), hit = trace(u, y, w, r * Math.cos(t), v, r * Math.sin(t));
          if (hit.tri >= 0) continue;
          // A pane of its own closes the doors to the street, see station-front.js.
          if ([[exitA, 3.2], [exitB, 59.6], [exitCity, 60.5]].some(([{ doors }, front]) => {
            const far = (front - w) / (r * Math.sin(t)), at = [u + far * r * Math.cos(t), y + far * v];
            return far > 0 && doors.some((one) => Math.abs(at[0] - one.at(0, 0)[doors === exitCity.doors ? 0 : 1]) < one.half + 0.1) && at[1] > exitCity.street - 0.1 && at[1] < street + 2.5;
          })) continue;
          // The entrances K and L are another model.
          assert(w < 21 && u > -27 || y > street, `${name}: out of the model from ${u.toFixed(1)}, ${w.toFixed(1)} towards ${[r * Math.cos(t), v, r * Math.sin(t)].map((c) => c.toFixed(2))}`);
        }
      }
    }
  }
}));

test("the western passage runs over the vault of the long escalators", () => {
  const u = passages.west[1], top = long.height(u) + shaft.spring + shaft.rise;
  assert(deck - top > 0.5, `${(deck - top).toFixed(2)} m of rock between them`);
});

test("no two surfaces lie in one place, or they flicker", () => {
  const steps = [[own.treads, belts, (x, y, z) => [-x, y, -z]], [exit.treads, [exitA.wells[0].own.flight], (x, y, z) => [z, y, -x]], [second.treads, [exitB.wells[0].own.flight], (x, y, z) => [-z, y, x]], [third.treads, [exitCity.wells[0].own.flight], (x, y, z) => [x, y, z]]];
  for (const phase of [0, 0.45]) {
    const moving = steps.flatMap(([treads, flights, place]) => treads.flatMap(({ flight, way, w, half, steps: n }) => Array.from({ length: n + 2 }, (_, j) => {
      const f = flights[flight], at = (d) => f.from - Math.max(0, Math.min(f.from - f.to, (j - 1 + way * phase + d) * f.depth)), y = f.height(at(0.5)), q = [[at(0), w - half], [at(0), w + half], [at(1), w + half], [at(1), w - half]].map(([x, z]) => place(x, y, z));
      return [{ id: "step", p: [q[0], q[1], q[2]] }, { id: "step", p: [q[0], q[2], q[3]] }];
    }).flat()));
    const beams = new Set(["ring ", "way "].map((name) => name + finish.beam)), bad = sharedSurfaces([...all, ...moving]).filter(({ ids, alike, up }) => (alike || ids.includes("step")) && ids.some((id) => !id.startsWith("way")) && !(up > 0.9 && ids.every((id) => beams.has(id))));
    assert.deepEqual(bad.map(({ ids, area, at }) => `${ids} ${area.toFixed(3)} m2 at ${at.map((v) => v.toFixed(2))}`), []);
  }
});

test("the light is baked from these shapes", () => {
  const lights = JSON.parse(readFileSync("station-hall-lights.json"));
  for (const [key, { solid, lightHeight }, name] of [["Rautatientori ring", own, "ring"], ["Rautatientori A way", exit, "exit-a"], ["Rautatientori B way", second, "exit-b"], ["Citycenter way", third, "exit-city"]]) {
    assert.equal(createHash("sha256").update(solid.position).update(solid.lit).digest("hex").slice(0, 16), lights[key]?.shape, "run node bake-metro-way.js " + name);
    assert.equal(lights[key].height, lightHeight);
  }
  assert(quarter.toLocal(...toWorld(-69.8, 3)).every((v, i) => Math.abs(v - [-3, -69.8][i]) < 0.01));
  assert(toLocal(...quarter.toWorld(-3, -69.8)).every((v, i) => Math.abs(v - [-69.8, 3][i]) < 0.01));
});

test("people walk on the floors and go in and out only behind the doors", () => inRooms(() => {
  const folk = tunnelFolk(), last = new Map();
  let seen = 0;
  for (let time = 4000; time < 4600; time += 0.5) {
    const now = new Set(folk(time, 1));
    for (const p of now) {
      const [u, w] = toLocal(p.px, p.pz), floor = ground(p.px, p.pz, p.y + eye), old = last.get(p);
      if (w > 3.7) assert(Math.abs(floor - p.y) < 0.2, `${p.y.toFixed(2)} over ${floor.toFixed(2)} at ${u.toFixed(1)}, ${w.toFixed(1)}`);
      if (old) assert(Math.hypot(p.px - old[0], p.pz - old[1]) < 0.85, "a jump"); else if (time > 4000) assert(w < 4, `somebody appears at ${u.toFixed(1)}, ${w.toFixed(1)}`);
      seen++;
    }
    last.clear();
    for (const p of now) last.set(p, [p.px, p.pz]);
  }
  assert(seen / 1200 > 10, String(seen / 1200));
}));

test("others go round by the eastern arm and nobody appears there", () => inRooms(() => {
  const folk = armFolk(), last = new Map();
  let inArm = 0;
  for (let time = 4000; time < 4600; time += 0.5) for (const p of folk(time, 1)) {
    const [u, w] = toLocal(p.px, p.pz), floor = ground(p.px, p.pz, p.y + eye), old = last.get(p);
    assert(Math.abs(floor - p.y) < 0.2, `${p.y.toFixed(2)} over ${floor.toFixed(2)} at ${u.toFixed(1)}, ${w.toFixed(1)}`);
    if (old) assert(Math.hypot(p.px - old[0], p.pz - old[1]) < 0.85, "a jump");
    if (u > arm.west && w > arm.north) inArm++;
    last.set(p, [p.px, p.pz]);
  }
  assert(inArm / 1200 > 3, String(inArm / 1200));
}));

test("a few go to Citycenter, both ways through the cross passage, and leave by its door", () => inRooms(() => {
  const folk = cityFolk(), last = new Map(), [west, east, north, south] = passages.cross, ways = [0, 0];
  let there = 0, left = 0;
  for (let time = 4000; time < 5200; time += 0.5) {
    const now = new Set(folk(time, 1));
    for (const [p, [x, z]] of last) if (!now.has(p)) { const [u, w] = toLocal(x, z); assert(w < 60.4 && u > 50, `gone at ${u.toFixed(1)}, ${w.toFixed(1)}`); left++; last.delete(p); }
    for (const p of now) {
      const [u, w] = toLocal(p.px, p.pz), floor = ground(p.px, p.pz, p.y + eye), old = last.get(p);
      if (w > 3.7 && !(u > 50 && w < 60.8)) assert(Math.abs(floor - p.y) < 0.2, `${p.y.toFixed(2)} over ${floor.toFixed(2)} at ${u.toFixed(1)}, ${w.toFixed(1)}`);
      if (old) assert(Math.hypot(p.px - old[0], p.pz - old[1]) < 0.85, "a jump"); else if (time > 4000) assert(w < 4, `somebody appears at ${u.toFixed(1)}, ${w.toFixed(1)}`);
      if (u > west && u < east && w > north && w < south) { there++; if (old) { const du = u - toLocal(...old)[0]; if (Math.abs(du) > 0.3) ways[+(du > 0)]++; } }
      last.set(p, [p.px, p.pz]);
    }
  }
  assert(there / 2400 > 1.5, String(there / 2400));
  assert(left > 3 && ways.every((n) => n > 20), `${left} left, ${ways}`);
}));
