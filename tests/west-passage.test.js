import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import test from "node:test";
import { toLocal, toWorld } from "../domain/great-hall.js";
import { addRoom, deepFloor, indoorCeiling } from "../domain/indoors.js";
import { levels, wayDown } from "../domain/metro-way.js";
import { ring } from "../domain/station-tunnel.js";
import { cells, exitF, exitS, find, inWest, shutDoors, walls, westExits, westRooms } from "../domain/west-passage.js";
import { tracer, tree } from "../light-rays.js";
import { westMeshes } from "../presentation/west-passage-meshes.js";
import { finish } from "../metro-way-meshes.js";
import { shortWayMeshes } from "../short-way-meshes.js";
import { westFolk } from "../simulation/west-folk.js";
import { sharedSurfaces } from "../tools/shared-surfaces.js";
import { routes } from "./station-routes.js";

const eye = 1.7, own = westMeshes(), stairs = westExits.map(([exit]) => shortWayMeshes(exit));
const inRooms = (run) => { const away = [wayDown, ring, ...westRooms].map(addRoom); try { run(); } finally { for (const leave of away) leave(); } };
function walk(line, from, street) {
  let y = from + eye, steepest = 0;
  for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1], line[i]], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.1);
    for (let k = 1; k <= n; k++) {
      const [u, w] = a.map((v, j) => v + (b[j] - v) * k / n), [x, z] = toWorld(u, w), deep = deepFloor(x, z, y), now = (deep > -Infinity ? deep : street) + eye;
      assert(indoorCeiling(x, z, y) >= now - 0.01 || deep === -Infinity && now === street + eye, `stopped at ${u.toFixed(2)}, ${w.toFixed(2)}, ${(y - eye).toFixed(2)}`);
      steepest = Math.max(steepest, Math.abs(now - y));
      y = now;
    }
  }
  return [y - eye, steepest];
}

test("one walks from the station to Sokos, Forum and out by S and F, and back", () => inRooms(() => {
  for (const [name, from, to, street] of [["west", levels.deck, 2.57, NaN], ["sokos", 1.2, 1.2, NaN], ["exitS", exitS.street, 1.2, exitS.street], ["exitF", exitF.street, 2.1, exitF.street]]) {
    const [y, step] = walk(routes[name], from, street), [back] = walk([...routes[name]].reverse(), y, street);
    assert(Math.abs(y - to) < 0.05 && Math.abs(back - from) < 0.02 && step < 0.13, `${name}: ${y.toFixed(2)}, back ${back.toFixed(2)}, a step of ${step.toFixed(2)}`);
  }
}));

test("the passage lies on the mapped lines", () => {
  // OpenStreetMap, ways 23653322, 45314105 to 45314107 and the one towards exit F, in metres of the hall.
  for (const line of [[[-92, 35.4], [-132.1, 35], [-143.6, 44.2], [-150.9, 54]], [[-154.2, 54], [-159.9, 58], [-171.1, 89.8], [-180.6, 119.9]], [[-143.6, 44.2], [-147.6, 41.1], [-149.8, 38.5], [-154.7, -15.8]], [[-171.1, 89.8], [-176.9, 89.4], [-181, 83.1]]])
    for (let i = 1; i < line.length; i++) for (let t = 0; t <= 1; t += 0.05) {
      const p = line[i].map((v, k) => line[i - 1][k] + (v - line[i - 1][k]) * t);
      assert(cells.some(({ points }) => points.every(([u, w], j) => { const [a, b] = points[(j + 1) % points.length]; return (a - u) * (p[1] - w) - (b - w) * (p[0] - u) > -0.05 * Math.hypot(a - u, b - w); })), `${p}`);
    }
});

test("it stays under the street and rises gently", () => {
  // The ground as the survey has it, at places over the passage.
  for (const [u, w, ground] of [[-110, 35, 4.72], [-132, 35.2, 5.04], [-143.4, 44, 5.47], [-157, 56, 6.2], [-171, 89, 6.95], [-180.5, 119, 7.61], [-154.6, -15, 4.72]]) {
    const cell = cells.find(({ points }) => points.every(([a, b], i) => { const [c, d] = points[(i + 1) % points.length]; return (c - a) * (w - b) - (d - b) * (u - a) >= 0; }));
    assert(cell && cell.ceiling(u, w) < ground - 0.4 && cell.ceiling(u, w) - cell.floor(u, w) > 2.65, `${u}, ${w}`);
  }
  for (const { slope, points, floor } of cells) if (slope) { const [a, b] = points; assert(Math.abs(floor(...b) - floor(...a)) / Math.hypot(b[0] - a[0], b[1] - a[1]) < 1 / 14); }
});

test("nothing is open but the mouth to the station and the feet of the stairs", () => {
  const place = [(p) => p, ...westExits.map(([, frame]) => ([x, y, z]) => { const [u, w] = frame.spot(x, z); return [u, y, w]; })];
  const position = [], index = [], ids = [];
  [own, ...stairs].forEach(({ solid }, i) => { const first = position.length / 3; for (let k = 0; k < solid.position.length; k += 3) position.push(...place[i]([...solid.position.subarray(k, k + 3)])); for (const k of solid.index) index.push(first + k); ids.push(...solid.ids); });
  const world = { position: new Float32Array(position), index: new Uint32Array(index) }, trace = tracer(world, tree(world));
  let asked = 0;
  for (const cell of cells) {
    const [u, w] = cell.points.reduce(([a, b], [c, d]) => [a + c / cell.points.length, b + d / cell.points.length], [0, 0]), y = cell.floor(u, w) + 1.5;
    for (let i = 0; i < 400; i++) {
      const v = 1 - 2 * (i + 0.5) / 400, a = i * 2.39996, r = Math.sqrt(1 - v * v), d = [r * Math.cos(a), v, r * Math.sin(a)], hit = trace(u, y, w, ...d);
      asked++;
      if (hit.tri >= 0) { assert(!hit.back || ids[index[3 * hit.tri]] === finish.dark, `a surface from behind, from ${u.toFixed(1)}, ${w.toFixed(1)} by ${d.map((q) => q.toFixed(2))} at ${hit.t.toFixed(2)}`); continue; }
      // Through the mouth, and through the doors in the street, which are meshes of their own.
      const t = (-91 - u) / d[0], z = w + d[2] * t, h = y + d[1] * t;
      assert(t > 0 && z > 33.8 && z < 37 && h < 2.3 && h > -1.3, `out from ${u.toFixed(1)}, ${w.toFixed(1)} by ${d.map((q) => q.toFixed(2))}`);
    }
  }
  assert(asked > 5000);
  assert.equal(walls.reduce((sum, { holes }) => sum + holes.length, 0), 2);
});

test("every face knows which way it looks", () => {
  const { index, normal, position } = own.solid;
  for (let i = 0; i < index.length; i += 3) {
    const [a, b, c] = [0, 1, 2].map((k) => [0, 1, 2].map((j) => position[3 * index[i + k] + j])), p = b.map((v, j) => v - a[j]), q = c.map((v, j) => v - a[j]);
    const n = [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]], l = Math.hypot(...n), given = [0, 1, 2].map((j) => normal[3 * index[i] + j]), long = Math.hypot(...given);
    // Half of a face that stands for a triangle may be empty.
    assert(long > 0 && (l < 1e-4 || n.reduce((sum, v, j) => sum + v * given[j], 0) / l / long > 0.99), `face ${i / 3} at ${a.map((v) => v.toFixed(1))}`);
  }
});

test("no two surfaces lie in one place, and it costs little", () => {
  const faces = ({ index, ids, position }, name, place) => Array.from({ length: index.length / 3 }, (_, i) => { const three = [...index.subarray(3 * i, 3 * i + 3)]; return { id: name + ids[three[0]], p: three.map((k) => place([...position.subarray(3 * k, 3 * k + 3)])) }; });
  const all = [...faces(own.solid, "west ", (p) => p), ...westExits.flatMap(([{ name }, frame], i) => faces(stairs[i].solid, name + " ", ([x, y, z]) => { const [u, w] = frame.spot(x, z); return [u, y, w]; }))];
  assert.deepEqual(sharedSurfaces(all).filter(({ alike }) => alike).map(({ ids, area, at }) => `${ids} ${area.toFixed(3)} m2 at ${at.map((v) => v.toFixed(2))}`), []);
  assert(own.solid.index.length / 3 < 3000 && stairs.every(({ solid }) => solid.index.length / 3 < 3000), `${[own, ...stairs].map(({ solid }) => solid.index.length / 3)}`);
});

test("the ends are shut, and only whoever is behind a door is inside", () => inRooms(() => {
  for (const { at: [u, w], d, floor } of shutDoors) assert.equal(find(...toWorld(u + d[0], w + d[1]), floor + eye), undefined);
  assert(inWest(...toWorld(-110, 35.3), 0.4 + eye) && !inWest(...toWorld(-110, 35.3), 4.72 + eye) && !inWest(...toWorld(...routes.exitS[0]), exitS.street + eye));
}));

test("the light was baked for these surfaces", () => {
  const lights = JSON.parse(readFileSync("station-hall-lights.json"));
  for (const [key, file, { solid, lightHeight }] of [["Rautatientori west", "west", own], ["Rautatientori S way", "s-way", stairs[0]], ["Rautatientori F way", "f-way", stairs[1]]]) {
    assert(existsSync(`public/hall-rautatientori-${file}-light.webp`), key);
    assert.equal(createHash("sha256").update(solid.position).update(solid.lit).digest("hex").slice(0, 16), lights[key]?.shape, "run node bake-metro-way.js for " + key);
    assert.equal(lights[key].height, lightHeight);
  }
});

test("eight people come by S and F, wait at the fork, and nobody uses the shut doors", () => inRooms(() => {
  const folk = westFolk(), last = new Map(), doors = { S: 0, F: 0 }, waiting = new Set();
  // Behind the doors in the street, where alone somebody may come or go.
  const door = ([u, w]) => (Math.hypot(u + 157.3, w - 62) < 0.8 ? "S" : Math.hypot(u + 188.7, w - 71.5) < 0.8 ? "F" : assert.fail(`somebody comes or goes at ${u.toFixed(1)}, ${w.toFixed(1)}`));
  let there = 0, pictures = 0;
  for (let time = 4000; time < 6000; time += 0.5) {
    const now = new Set(folk(time, 1));
    assert(now.size <= 8);
    pictures++;
    for (const [p, [x, z]] of last) if (!now.has(p)) { doors[door(toLocal(x, z))]++; last.delete(p); }
    for (const p of now) {
      const [u, w] = toLocal(p.px, p.pz), high = p.y + eye, floor = deepFloor(p.px, p.pz, high), old = last.get(p);
      assert(Math.abs(floor - p.y) < 0.2 && indoorCeiling(p.px, p.pz, high) >= high, `${p.y.toFixed(2)} over ${floor.toFixed(2)} at ${u.toFixed(1)}, ${w.toFixed(1)}`);
      for (const { at, d } of shutDoors) assert((u - at[0]) * d[0] + (w - at[1]) * d[1] < -5, "at a shut door");
      if (old) assert(Math.hypot(p.px - old[0], p.pz - old[1]) < 0.85, "a jump"); else if (time > 4000) door([u, w]);
      if (u < -91) there++;
      if (!p.walk && u < -144 && u > -148 && w < 44) waiting.add(p);
      last.set(p, [p.px, p.pz]);
    }
  }
  assert(there / pictures > 4, String(there / pictures));
  assert(doors.S > 3 && doors.F > 3 && waiting.size === 4, `${JSON.stringify(doors)}, ${waiting.size} wait at the fork`);
}));
