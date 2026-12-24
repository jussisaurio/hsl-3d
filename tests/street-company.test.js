import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { loadTerrain, heightAt } from "../terrain.js";
import { props, bringsLoad, streetLife, inPark } from "../domain/street-life.js";
import { youngFaces } from "../domain/portrait-sheet.js";
import { coaches } from "../domain/coach.js";
import { shelterLayout } from "../domain/shelter.js";
import { insideShelter, streetStop } from "../domain/street-stop.js";
import { angleCount } from "../domain/pedestrian-rig.js";
import { tileKey, tileSize } from "../domain/grid.js";
import { appendFootway } from "../domain/footway.js";
import { createFootTraffic } from "../simulation/foot-traffic.js";
import { pose } from "../simulation/walk-cycle.js";
import { candidate } from "../simulation/bus-transfer.js";
import { createCompany, crossings, followCrossing, mayWalk } from "../street-company.js";

globalThis.fetch = async () => new Response(await readFile("public/terrain.bin"));
await loadTerrain();
const tile = Object.freeze({ x: -1, y: 0, key: tileKey(-1, 0) });
const coats = [[0.1, 0.1, 0.1], [0.4, 0.3, 0.2]];
const stop = (i, more = {}) => streetStop({
  x: 5000 + 60 * i, z: 5000, angle: 0.7 * i, mode: "tram", code: "H" + i, name: "Stop " + i,
  lines: "2 4 5 7", shelter: i % 2 ? { x: 5000 + 60 * i - 1.6 * Math.sin(0.7 * i), z: 5000 + 1.6 * Math.cos(0.7 * i) } : null, ...more,
});
const world = (more) => ({ vehicles: [], stops: [], online: false, time: 0, history: () => null, height: heightAt, roof: () => undefined, ...more });

test("what people bring along follows the place", () => {
  const station = streetLife(140, 395), park = streetLife(370, -40), street = streetLife(-900, 600);
  assert(station.luggage > 6 * street.luggage && station.luggage > 6 * park.luggage);
  assert(park.dog > 2 * street.dog && street.dog > station.dog);
  assert(park.pram > street.pram && park.child > street.child);
  assert(inPark(450, 738) && !inPark(140, 395));
  // Most people carry nothing, wherever they are.
  for (const life of [station, park, street]) assert(life.luggage + life.dog + life.pram < 0.25);
  assert(bringsLoad(props.dog) && !bringsLoad(props.none) && !bringsLoad(props.phone) && !bringsLoad(props.bench));
});

test("waiters stand at the stop, clear of the shelter, and look up the street", () => {
  const stops = Array.from({ length: 40 }, (_, i) => stop(i));
  const company = createCompany(), platform = world({ stops });
  const actors = [];
  company.collect(actors, coats, 6200, 5000, 2000, 10, 1, platform);
  assert(actors.length > 15 && actors.length < 80, actors.length + " waiters");
  const crowd = stops.map((s) => actors.filter((p) => p.watch.row === s));
  assert(crowd.some((c) => !c.length) && crowd.every((c) => c.length < 5));
  // A raised platform carries its people.
  const raised = world({ stops: stops.slice(0, 20), shelterHeight: (x, z) => heightAt(x, z) + 0.2 }), up = [];
  createCompany().collect(up, coats, 6200, 5000, 2000, 10, 1, raised);
  assert(up.length && up.every((p) => p.ground === 0 && p.y > heightAt(p.px, p.pz) + 0.2));
  for (const p of actors) {
    const { row } = p.watch, dx = p.px - row.x, dz = p.pz - row.z;
    const c = Math.cos(row.angle), s = Math.sin(row.angle);
    assert(Math.hypot(dx, dz) < 4);
    // Behind the pole as seen from the road.
    assert(dx * s - dz * c < 0);
    assert(!insideShelter(row, p.px, p.pz, shelterLayout.transfer));
    assert(p.prop === props.phone || p.prop === props.waiting || p.face && p.prop === props.none);
  }
  const talking = actors.filter((p) => p.face);
  assert(talking.length > 3 && talking.length % 2 === 0, talking.length + " talk");
  for (const p of talking) {
    const q = talking.find((o) => o !== p && o.watch.row === p.watch.row), dx = q.px - p.px, dz = q.pz - p.pz;
    assert(Math.hypot(dx, dz) < 1 && Math.sin(p.dir) * dx + Math.cos(p.dir) * dz > 0.3, "They face each other");
  }
  let left = 0, down = 0;
  for (let t = 10; t < 130; t += 0.1) {
    actors.length = 0;
    company.collect(actors, coats, 6200, 5000, 2000, t, 1, platform);
    for (const p of actors) {
      assert(Math.abs(p.gaze) < 1.7);
      if (p.gaze < -0.7) left++;
      else down++;
    }
  }
  assert(left > 0.05 * down && left < down, `left ${left} down ${down}`);
  actors.length = 0;
  company.collect(actors, coats, 6200, 5000, 2000, 131, 0, platform);
  assert.equal(actors.length, 0);
});

test("waiting people gather beside the door, let others out and go back", () => {
  const rows = Array.from({ length: 30 }, (_, i) => stop(i, { shelter: null }));
  const layout = coaches.tram, { flank } = layout.entrance;
  const trams = rows.map((row, i) => ({ id: "t" + i, mode: "tram", line: "4", angle: 90 + (row.angle * 180) / Math.PI,
    x: row.x + (flank + 1.2) * Math.sin(row.angle), z: row.z - (flank + 1.2) * Math.cos(row.angle), speed: 0, doors: 0, time: 0 }));
  const company = createCompany(), platform = world({ stops: rows }), actors = [];
  let home, least = 9, beside = 0, before = 0, opened = 0, fastest = 0;
  for (let f = 0; f < 60 * 60; f++) {
    const t = 100 + f / 60, last = new Map(actors.map((p) => [p, [p.px, p.pz]]));
    platform.vehicles = t > 103 && t < 135 ? trams : [];
    for (const v of trams) Object.assign(v, { doors: +(t > 109), time: 0 });
    actors.length = 0;
    company.collect(actors, coats, 6200, 5000, 2000, t, 1, platform);
    home ??= actors.map((p) => [p, p.px, p.pz]);
    for (const p of actors) {
      const [x, z] = last.get(p) ?? [p.px, p.pz];
      fastest = Math.max(fastest, Math.hypot(p.px - x, p.pz - z) * 60);
      if (!platform.vehicles.length) continue;
      const v = trams[rows.indexOf(p.watch.row)], a = (v.angle * Math.PI) / 180;
      const out = (p.px - v.x) * Math.cos(a) + (p.pz - v.z) * Math.sin(a), along = -(p.px - v.x) * Math.sin(a) + (p.pz - v.z) * Math.cos(a);
      assert(out > flank + 0.35, "Clear of the tram: " + (out - flank));
      const gap = Math.min(...layout.doors.map((d) => Math.abs(d - along)));
      if (t > 112 && t < 112.02 && gap > 0.9 && gap < 1.7 && out < flank + 1.3) beside++;
      if (t > 110 && t < 112.5 && p.boards) before++;
      if (t > 125 && p.boards) opened++;
      for (const q of actors) if (q !== p && q.watch.row === p.watch.row) least = Math.min(least, Math.hypot(q.px - p.px, q.pz - p.pz));
    }
  }
  assert(least > 0.4, "Nobody walks through somebody else: " + least);
  assert(beside > 12, beside + " beside a door");
  assert.equal(before, 0, "Nobody pushes in while others get off");
  assert(opened > 0, "Then the first steps in front");
  assert(fastest < 1.3, "speed " + fastest);
  for (const [p, x, z] of home) assert(Math.hypot(p.px - x, p.pz - z) < 0.05);
});

test("whoever waits at an open door is let into the bus and is gone from the stop", () => {
  const { flank } = coaches.bus.entrance, used = new WeakSet();
  const rows = Array.from({ length: 60 }, (_, i) => stop(i, { mode: "bus", shelter: null }));
  const buses = rows.map((row, i) => ({ id: "b" + i, mode: "bus", line: "4", angle: 90 + (row.angle * 180) / Math.PI,
    x: row.x + (flank + 1.2) * Math.sin(row.angle), z: row.z - (flank + 1.2) * Math.cos(row.angle), speed: 0, doors: 1, time: 0 }));
  const platform = world({ stops: rows, vehicles: buses, cars: [], obstacles: () => [], transfers: { used } });
  const company = createCompany(), actors = [];
  let boarded = 0;
  for (let t = 100; t < 125; t += 1 / 30) {
    platform.time = platform.clock = t;
    for (const v of buses) v.time = t;
    actors.length = 0;
    company.collect(actors, coats, 6800, 5000, 4000, t, 1, platform);
    assert(actors.every((p) => !used.has(p)));
    if (t < 110) continue;
    for (const v of buses) {
      const near = actors.filter((p) => Math.hypot(p.px - v.x, p.pz - v.z) < 15);
      const found = candidate(v, near, platform, used, []);
      if (!found) continue;
      assert(found.p.boards);
      used.add(found.p);
      boarded++;
    }
  }
  assert(boarded > 5, boarded + " boarded");
});

test("a walker runs for a tram, keeps the feet planted and slows down at the stop", () => {
  const population = createFootTraffic(), lanes = [];
  for (let k = 0; k < 6; k++) appendFootway(lanes, 20, 40 + 8 * k, 180, 40 + 8 * k, 4, 0);
  population.walkers(tile, new Float32Array(lanes));
  const ox = -tileSize;
  const row = streetStop({ x: 100 + ox, z: 61, angle: 0, mode: "tram", code: "H9", name: "Stop", lines: "4", shelter: null });
  const tram = { id: "t", mode: "tram", line: "4", x: 100 + ox, z: 55, angle: 90, speed: 0, doors: 1, time: 0 };
  const platform = world({ stops: [row], vehicles: [tram] });
  platform.company = createCompany();
  const out = { angles: new Float32Array(angleCount) }, feet = new Map();
  let fastest = 0, runners = new Set(), slip = 0, planted = 0, jump = 0, late = 0;
  for (let f = 0; f < 60 * 60; f++) {
    const time = 300 + f / 60;
    const people = population.sample(100 + ox, 61, 90, time, true, 1, platform);
    assert(people.filter((p) => p.chase).length <= 1);
    for (const p of people) {
      if (p.chase) runners.add(p);
      if (!runners.has(p) || !p.dt) continue;
      jump = Math.max(jump, Math.hypot(p.px - p.lastX, p.pz - p.lastZ) * 60);
      fastest = Math.max(fastest, p.run);
      if (f === 3599) late = Math.max(late, p.run);
      pose(p, out);
      const stance = 0.53 - 0.17 * p.run;
      for (let k = 0; k < 2; k++) {
        const [hip, knee] = out.angles.subarray(3 * k, 3 * k + 2);
        assert(knee >= -1e-6 && knee < 2.2, "knee " + knee);
        const z = -p.size * (0.441 * Math.sin(hip) + 0.411 * Math.sin(hip + knee));
        const yaw = p.dir + p.lean, down = (p.phase + 0.5 * k) % 1 < stance;
        const at = [p.px + Math.sin(yaw) * z, p.pz + Math.cos(yaw) * z, down], key = p.hair + k;
        const last = feet.get(key);
        if (p.run > 0.9 && down && last?.[2]) {
          slip += Math.hypot(at[0] - last[0], at[1] - last[1]) * 60;
          planted++;
        }
        feet.set(key, at);
      }
    }
  }
  assert.equal(runners.size, 1);
  assert(fastest > 0.9, "run " + fastest);
  assert(jump < 3.9, "speed " + jump);
  assert.equal(late, 0);
  assert(planted > 30 && slip / planted < 0.35, `slip ${slip / planted} over ${planted}`);
});

test("people wait for green at the lights of Kaivokatu and never cross on red", () => {
  assert.equal(crossings.length, 5);
  // A pavement three metres beyond both kerbs of every crossing.
  const lanes = crossings.flatMap(({ a, b, dx, dz }) => [[a, -3], [b, 3]].map(([p, k]) => (
    { x: p.x + k * dx - 20 * dz, z: p.z + k * dz + 20 * dx, dx: dz, dz: -dx, length: 40, raise: 0 })));
  const nearby = () => lanes;
  const company = createCompany(), platform = world({ stops: [] });
  const none = [];
  company.collect(none, coats, 260, 405, 200, 990, 1, platform);
  assert.equal(none.length, 0, "no pavement, no pedestrians");
  const crossed = new Set(), waited = new Set();
  let far = 0;
  const seen = new Set();
  for (let f = 0; f < 60 * 400; f++) {
    const time = 1000 + f / 60, actors = [];
    company.collect(actors, coats, 260, 405, 200, time, 1, platform, nearby);
    for (const p of actors) {
      assert(p.crossing);
      // On the crossing or on a pavement, never along the road.
      assert(lanes.some((l) => Math.abs((p.ax - l.x) * l.dz - (p.az - l.z) * l.dx) < 0.1) ||
        crossings.some((c) => Math.abs((p.ax - c.a.x) * c.dz - (p.az - c.a.z) * c.dx) < 3), `astray at ${p.ax},${p.az}`);
      if (p.dt) far = Math.max(far, seen.has(p) ? Math.hypot(p.ax - p.wasX, p.az - p.wasZ) * 60 : 0);
      seen.add(p);
      p.wasX = p.ax;
      p.wasZ = p.az;
      for (const c of crossings) {
        const x = p.ax - c.a.x, z = p.az - c.a.z;
        const along = x * c.dx + z * c.dz, side = Math.abs(x * c.dz - z * c.dx);
        if (side > 3) continue;
        if (along > 0.3 && along < c.d - 0.3 && Math.abs(p.dx * c.dx + p.dz * c.dz) > 0.99) {
          crossed.add(p);
          assert(mayWalk(time, c.a.offset), `on red at ${time}`);
        }
      }
      if (p.walk < 0.05 && !mayWalk(time, p.crossing.offset)) waited.add(p);
    }
  }
  assert(crossed.size >= 8, crossed.size + " crossed");
  assert(waited.size >= 6, waited.size + " waited");
  assert(far < 1.8, "speed " + far);
});

test("walkers glance at the player and step aside, then look ahead again", () => {
  const population = createFootTraffic(), lanes = [];
  appendFootway(lanes, 20, 40, 180, 40, 5, 0);
  population.walkers(tile, new Float32Array(lanes));
  const visitor = { player: true, locked: true, size: 0.95, raise: 0, px: 100 - tileSize, pz: 40, vx: 0, vz: 0, dx: 0, dz: 1, avoidX: 0, avoidZ: 0 };
  let looked = 0, closest = Infinity, ahead = 0;
  for (let f = 0; f < 60 * 120; f++) {
    const people = population.sample(100 - tileSize, 40, 60, 100 + f / 60, true, 1, world({ visitor }));
    assert(!people.includes(visitor));
    for (const p of people) {
      const d = Math.hypot(p.px - visitor.px, p.pz - visitor.pz);
      closest = Math.min(closest, d);
      if (d < 4 && Math.abs(p.gaze) > 0.25) looked++;
      if (d > 9) ahead = Math.max(ahead, Math.abs(p.gaze));
    }
  }
  assert(looked > 100, "looked " + looked);
  assert(closest > 0.5, "closest " + closest);
  assert(ahead < 0.05, "still looking " + ahead);
  assert.deepEqual([visitor.px, visitor.pz], [100 - tileSize, 40]);
});

test("children are young, small and hold a hand", () => {
  assert(youngFaces.length >= 1);
  const population = createFootTraffic(), lanes = [];
  for (let k = 0; k < 12; k++) appendFootway(lanes, 10, 10 + 15 * k, 190, 10 + 15 * k, 6, 0);
  population.walkers(tile, new Float32Array(lanes));
  let holding = 0;
  const people = [];
  for (let f = 0; f < 60 * 20; f++) {
    people.length = 0;
    people.push(...population.sample(100 - tileSize, 100, 200, 100 + f / 60, true, 1));
    for (const p of people) if (p.mate && Math.abs(p.grip[0]) > 0.9) {
      holding++;
      assert(Math.sign(p.grip[1]) === Math.sign(p.grip[0]));
      assert(p.grip[2] * p.size > 0.5 && p.grip[2] * p.size < 1);
    }
  }
  const small = people.filter((p) => p.size < 0.8);
  assert(small.length && people.length > 8 * small.length, small.length + " children of " + people.length);
  for (const p of small) {
    assert(p.mate && p.mate.size > 0.85);
    assert(youngFaces.includes(p.skin));
  }
  assert(holding > 1000, "hands " + holding);
});
