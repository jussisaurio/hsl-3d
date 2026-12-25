import { trafficRoutes } from "../tools/traffic-files.js";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { laneRoom } from "../domain/lane-layout.js";
import { parseRouteFile } from "../domain/route-assets.js";
import { project } from "../domain/grid.js";
import { noticing, phase, stopLines } from "../simulation/signal-cycle.js";
import { bodyGap, clearance, createTrafficSolver, pickUp, queueGap, startGap } from "../simulation/traffic-motion.js";
import { makeCars, packPath } from "../simulation/traffic-routes.js";

const step = 1 / 30;
const read = async (name) => JSON.parse(await readFile(new URL("../public/" + name, import.meta.url)));
// A straight lane through a point, and a car some way along it.
const lane = (x, z, dx, dz, length = 400, speed = 9) =>
  packPath(Array.from({ length: length / 2 + 1 }, (_, i) => ({ x: x + dx * i * 2, z: z + dz * i * 2, dx, dz, speed })));
const car = (samples, t, extra) => ({
  id: 0, samples, length: (samples.length / 5 - 1) * 2, t, speed: 9, alpha: 1, half: 2.45, body: { half: 2.45, width: 1.04 },
  waiting: 0, grade: 2, priority: 0.5, ...extra,
});
const world = { x: 0, z: 0, radius: 600, dt: step, vehicles: [] };

function queue(n) {
  const samples = lane(0, 0, 1, 0);
  return Array.from({ length: n }, (_, i) => car(samples, 200 - i * 14, { id: i, priority: (i * 0.37 + 0.2) % 1 }));
}

test("a queue leaves uneven gaps and never touches", () => {
  const advance = createTrafficSolver(), cars = queue(7);
  // A bus that does not move stands in for whatever holds the lane.
  const vehicles = [{ mode: "bus", x: 250, z: 0, angle: 90, speed: 0 }];
  for (let i = 0; i < 30 * 18; i++) {
    advance(cars, { ...world, now: 0, vehicles });
    for (let k = 1; k < cars.length; k++) assert(cars[k - 1].t - cars[k].t > 4.9);
  }
  const gaps = cars.slice(1).map((c, k) => cars[k].t - c.t - 4.9);
  assert(cars.every((c) => c.alpha > 0.95 && c.speed < 0.1), "Nobody loses patience with a bus at its stop");
  assert(cars.slice(1).every((c, k) => gaps[k] > 0.9 && gaps[k] < 5), gaps.join());
  assert(Math.max(...gaps) - Math.min(...gaps) > 0.4, "A ruler laid this queue: " + gaps);
});

test("a car at a crossing stays solid among the people around it", () => {
  const advance = createTrafficSolver(), cars = queue(1), at = cars[0];
  // Somebody waits on the crossing. Others pass both sides and the boot at arm's length.
  const people = [{ px: 218, pz: 0 }];
  for (let i = 0; i < 30 * 8; i++) advance(cars, { ...world, now: 0, people });
  assert(at.speed < 0.05 && at.alpha > 0.99);
  for (const side of [-1.32, 1.32, -1.0, 1.0])
    for (let i = 0; i < 30 * 6; i++) {
      const walker = { px: at.x - 5 + i * 0.05, pz: side, vx: 1.5, vz: 0 };
      advance(cars, { ...world, now: 0, people: [...people, walker] });
      assert(at.shown && at.alpha > 0.99, `${side} ${walker.px - at.x} ${at.alpha}`);
    }
});

test("a queue sets off softly, one car after another", () => {
  const advance = createTrafficSolver(), cars = queue(6);
  const [x, z, yaw] = stopLines[0], samples = lane(x - 150 * Math.cos(yaw), z - 150 * Math.sin(yaw), Math.cos(yaw), Math.sin(yaw), 400);
  for (const [i, c] of cars.entries()) Object.assign(c, { samples, length: 400, t: 120 - i * 12 });
  const at = { ...world, x, z }, from = 30;
  let now = from;
  for (; phase(now, 0) > 1; now += step) advance(cars, { ...at, now });
  const front = cars[0].t;
  assert(cars.every((c) => c.speed < 0.6 && c.alpha > 0.9), "All wait, nobody fades: " + cars.map((c) => c.speed.toFixed(2)));
  assert(front + 2.45 < 150 && front + 2.45 > 146, "The first stops at the line " + front);
  const started = [], top = [];
  const green = Math.round(now / 48) * 48;
  for (; now < green + 20; now += step) {
    const before = cars.map((c) => c.speed);
    advance(cars, { ...at, now });
    for (const [i, c] of cars.entries()) {
      if (c.speed > 1) started[i] ??= now - green;
      top[i] = Math.max(top[i] ?? 0, (c.speed - before[i]) / step);
    }
  }
  assert(started[0] > noticing(cars[0]), "Nobody leaves with the lamp");
  for (let i = 1; i < 6; i++) assert(started[i] > started[i - 1] + 0.35, started.map((t) => t.toFixed(2)).join());
  assert(started[5] < 16, "The green reaches the last car " + started[5]);
  assert(top.every((a) => a <= 2.1 + 1e-6));
  assert(pickUp(0) < pickUp(4) * 0.55);
  for (const priority of [0, 0.3, 0.99]) assert(startGap({ priority }) > queueGap({ priority }) + 0.8);
});

test("a car lets a crossing tram pass and then goes", () => {
  for (const speed of [4, 9, 14])
    for (const early of [2, 3, 4, 6]) {
      const advance = createTrafficSolver();
      const c = car(lane(-100, 0, 1, 0), 60);
      const tram = { mode: "tram", x: 0, z: -speed * early - 14, angle: 180, speed };
      let least = Infinity;
      for (let i = 0; i < 30 * 26; i++) {
        tram.z += speed * step;
        advance([c], { ...world, now: 0, vehicles: [tram] });
        if (Math.abs(tram.z) < 40) least = Math.min(least, c.alpha);
      }
      assert(least > 0.95, `The car must not have to vanish: ${speed} m/s, ${early} s, ${least}`);
      assert(c.x > 20, "It carries on afterwards " + c.x);
    }
});

test("cars wait for a walker on a crossing, and for a cyclist", () => {
  for (const pace of [1.3, 5]) {
    const advance = createTrafficSolver(), c = car(lane(-100, 0, 1, 0), 66);
    const walker = { px: 0, pz: -pace * 3.2, vx: 0, vz: pace };
    for (let i = 0; i < 30 * 14; i++) {
      walker.pz += pace * step;
      advance([c], { ...world, now: 0, people: [walker] });
      if (Math.abs(walker.pz) < 1.5) assert(Math.abs(c.x) - 2.45 > 0.6, `${pace} ${c.x}`);
    }
    assert(c.x > 10);
  }
});

test("a car that turns minds people on the crossing round the corner", () => {
  // East, then a quarter circle to the south and a crossing behind it. These
  // walkers never look, so a few still reach the side of a car.
  let met = 0, all = 0;
  for (const radius of [5, 10]) for (const crossing of [8, 10, 12, 15]) {
    const samples = packPath(Array.from({ length: 151 }, (_, i) => {
      const t = i * 2, a = Math.max(0, Math.min(Math.PI / 2, (t - 100) / radius)), rest = Math.max(0, t - 100 - (radius * Math.PI) / 2);
      return {
        x: Math.min(t, 100) + radius * Math.sin(a), z: radius * (1 - Math.cos(a)) + rest,
        dx: Math.cos(a), dz: Math.sin(a), speed: t > 90 && t < 100 + radius * 1.6 ? 4.7 : 9,
      };
    }));
    for (const side of [-1, 1]) for (let start = 1; start < 14; start += 0.5) {
      const advance = createTrafficSolver(), c = car(samples, 70);
      const walker = { px: 100 + radius - side * 1.35 * start, pz: crossing, vx: side * 1.35, vz: 0 };
      let least = 1;
      for (let i = 0; i < 30 * 20; i++) {
        walker.px += walker.vx * step;
        advance([c], { ...world, x: 100, now: 0, people: [walker] });
        least = Math.min(least, c.alpha);
      }
      all++;
      met += least < 0.95;
      assert(c.t > 130, "It drives on afterwards " + c.t);
    }
  }
  assert(met / all < 0.045, `${met} of ${all}`);
});

test("simulated traffic keeps to its part of the real streets", async () => {
  const cars = makeCars(trafficRoutes());
  const lanes = [...new Set(cars.map((c) => c.samples))];
  const cells = new Map(), key = (x, z) => Math.floor(x / 20) + "," + Math.floor(z / 20);
  const { readdir } = await import("node:fs/promises");
  for (const name of await readdir(new URL("../public/routes", import.meta.url))) {
    if (parseRouteFile(name)?.mode !== "tram") continue;
    for (const { line } of await read("routes/" + name)) {
      const path = line.map(([a, b]) => project(a, b));
      for (let i = 1; i < path.length; i++) {
        const [x, z] = path[i - 1], [u, v] = path[i], d = Math.hypot(u - x, v - z);
        for (let t = 0; t < d; t += 1) {
          const p = [x + ((u - x) * t) / d, z + ((v - z) * t) / d, (u - x) / d, (v - z) / d], k = key(p[0], p[1]);
          if (!cells.has(k)) cells.set(k, []);
          cells.get(k).push(p);
        }
      }
    }
  }
  let all = 0, shared = 0;
  for (const samples of lanes)
    for (let i = 0; i < samples.length; i += 5) {
      const x = samples[i], z = samples[i + 1], dx = samples[i + 3], dz = samples[i + 4];
      all++;
      let near = false;
      for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++)
        for (const [u, v, ux, uz] of cells.get(key(x + a * 20, z + b * 20)) ?? [])
          near ||= Math.abs(ux * dx + uz * dz) > 0.94 && Math.hypot(u - x, v - z) < laneRoom.tram - 0.4;
      shared += near;
    }
  // It was 6 %. What is left are the main streets where the map gives cars no
  // lane but the one with the tracks, such as Kaisaniemenkatu, and tapers.
  assert(shared / all < 0.015, `${shared} of ${all}`);
  // Some drivers turn off at a junction, on an arc a car can follow.
  let corners = 0;
  for (const samples of lanes)
    for (let i = 0; i + 35 < samples.length; i += 5) {
      const dot = samples[i + 3] * samples[i + 33] + samples[i + 4] * samples[i + 34];
      if (dot < 0.4) { corners++; i += 40; }
    }
  assert(corners >= 40, "Turns " + corners);
});

test("oncoming lanes leave room for two cars, and the motorway is busy both ways", () => {
  const lanes = new Map(makeCars(trafficRoutes()).map((c) => [c.samples, c])), cells = new Map(), places = [];
  const key = (x, z) => Math.floor(x / 8) + "," + Math.floor(z / 8);
  for (const [s, { bridges }] of lanes)
    for (let i = 0; i + 5 < s.length; i += 5) {
      const above = !!bridges?.some(([a, b]) => (i / 5) * 2 > a && (i / 5) * 2 < b);
      const p = { x: s[i], z: s[i + 1], speed: s[i + 2], dx: s[i + 3], dz: s[i + 4], above }, k = key(p.x, p.z);
      if (!cells.has(k)) cells.set(k, []);
      cells.get(k).push(p);
      places.push(p);
    }
  let tight = 0;
  for (const p of places) {
    let near = false;
    for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++)
      for (const q of cells.get(key(p.x + a * 8, p.z + b * 8)) ?? []) {
        if (p.above !== q.above || p.dx * q.dx + p.dz * q.dz > -0.94) continue;
        const u = q.x - p.x, v = q.z - p.z;
        near ||= Math.abs(u * p.dx + v * p.dz) < 1.1 && Math.abs(u * p.dz - v * p.dx) < 1.8;
      }
    tight += near;
  }
  assert(tight / places.length < 0.001, `${tight} of ${places.length} places`);
  // Länsiväylä between the bridges of Lauttasaari and the city.
  for (const way of [-1, 1])
    for (let x = -2800; x < -1700; x += 100)
      assert(places.some((p) => p.speed > 16 && p.dx * way > 0.7 && Math.abs(p.x - x) < 20 && p.z > 700 && p.z < 1200), `Nobody drives ${way < 0 ? "west" : "east"} at ${x}`);
});

test("the real streets run for minutes without a collision or a jam", async () => {
  const cars = makeCars(trafficRoutes()), advance = createTrafficSolver();
  let shown = [], still = 0, seen = 0, faded = 0;
  for (let i = 0; i < 15 * 180; i++) {
    shown = advance(cars, { x: 170, z: 430, radius: 700, dt: 1 / 15, vehicles: [], now: i / 15 }, shown);
    if (i < 300 || i % 5) continue;
    for (const [k, a] of shown.entries()) {
      seen++;
      still += a.waiting > 3;
      faded += a.alpha < 0.9 && a.t > 20 && a.length - a.t > 20;
      for (let j = k + 1; j < shown.length; j++) {
        const b = shown[j], x = b.x - a.x, z = b.z - a.z;
        // Nobody sees two bodies in one place.
        if (x * x + z * z < 64 && Math.min(a.alpha, b.alpha) > 0.5) assert(bodyGap(a, b, x, z) > -0.05, `${a.id} ${b.id} ${bodyGap(a, b, x, z)}`);
      }
    }
  }
  assert(cars.every((c) => Number.isFinite(c.speed + c.t + c.waiting) && c.speed >= 0), "Every car has a place and a speed");
  assert(shown.length > 100, "Enough cars for a stream");
  assert(still / seen < 0.01 && faded / seen < 0.01, `${still / seen} ${faded / seen}`);
});

test("a car does not set off while somebody passes through its place", () => {
  // It stands, and a walker slips past behind its middle. The road ahead is free.
  for (const along of [-1.8, -0.6, 0.6, 1.8]) {
    const [car] = makeCars([[2, [0, 0, 4000, 0]]]), advance = createTrafficSolver();
    Object.assign(car, { t: 100, speed: 0, alpha: 1 });
    const person = { px: 100 + along, pz: -2.4, vx: 0, vz: 1.2 };
    let moved = 0;
    for (let i = 0; i < 60 * 8; i++) {
      person.pz += person.vz / 60;
      advance([car], { x: 100, z: 0, radius: 600, dt: 1 / 60, vehicles: [], now: 0, people: [person] });
      const inside = Math.abs(person.px - car.x) < 2.2 && Math.abs(person.pz - car.z) < 0.9;
      if (inside) moved = Math.max(moved, car.speed);
      assert(!inside || car.alpha > 0.9, "She sees a solid car");
    }
    assert(moved < 0.35, `Speed ${moved} with somebody ${along} m from the middle`);
    assert(car.speed > 5, "And it drives on afterwards");
  }
});

test("cars under a bridge and on it pass each other, cars at its end do not", () => {
  const over = [2, [0, 0, 4000, 0], 1, [], [], [[190, 210, 1]]], under = [2, [2000, -2000, 2000, 2000], 1];
  const meet = (rows, places) => {
    const cars = makeCars(rows), advance = createTrafficSolver();
    let least = Infinity;
    for (const c of cars) Object.assign(c, places[c.samples[3] > 0.5 ? 0 : 1], { speed: 8 });
    for (let i = 0; i < 60 * 4; i++) {
      advance(cars, { x: 200, z: 0, radius: 600, dt: 1 / 60, vehicles: [], now: 0 });
      least = Math.min(least, ...cars.map((c) => c.speed));
    }
    return least;
  };
  assert(meet([over, under], [{ t: 176 }, { t: 176 }]) > 6, "Nobody brakes for the other level");
  assert(meet([[2, over[1], 1], under], [{ t: 176 }, { t: 176 }]) < 5, "On one level somebody gives way");
});

test("a car drives at the pace of a motorway only where the road is one", () => {
  const ring = [0, 0, 20000, 0, 20000, 400, 0, 400, 0, 0];
  const [car] = makeCars([[5, ring, 1, [], [[200, 1500, 18]]]]);
  const at = (t) => car.samples[Math.round(t / 2) * 5 + 2];
  assert(at(900) > 17 && at(2010) < 8 && at(3000) < 12, `${at(900)} ${at(2010)} ${at(3000)}`);
  for (let t = 0; t < car.length - 2; t += 2)
    assert(Math.abs(at(t + 2) ** 2 - at(t) ** 2) / 4 < 3.2, `Nobody brakes that hard: ${t}`);
});

test("two cars that merge side by side do not wait for each other for ever", () => {
  // Both see the other in front, because their headings still differ.
  const rows = [[2, [0, 0, 4000, 0], 1], [2, [1000, -600, 1900, -60, 2000, -12, 2100, 0, 4000, 0], 1]];
  const cars = makeCars(rows), advance = createTrafficSolver();
  for (const c of cars) Object.assign(c, { t: c.length > 350 ? 200 : c.length - 198, speed: 0, alpha: 1 });
  for (let i = 0; i < 60 * 15; i++) advance(cars, { x: 200, z: 0, radius: 600, dt: 1 / 60, vehicles: [], now: 0 });
  assert(cars.every((c) => c.speed > 4), "Both drive on " + cars.map((c) => c.speed));
});

test("a queue leaves a junction clear", () => {
  const street = [0, 0, 4000, 0], crossings = [[200, 212]];
  const where = (row) => {
    const [first, second] = makeCars([[2, street, 2, [], [], [], row]]), advance = createTrafficSolver();
    Object.assign(first, { t: 217, speed: 0, alpha: 1 });
    Object.assign(second, { t: 160, speed: 7, alpha: 1 });
    // Somebody holds up the first car for as long as we look.
    const people = [{ px: 220.6, pz: 0, vx: 0, vz: 0 }];
    for (let i = 0; i < 60 * 14; i++) advance([first, second], { x: 200, z: 0, radius: 600, dt: 1 / 60, vehicles: [], now: 0, people });
    return second.t + second.half;
  };
  assert(where([]) > 201, "Without the rule it stands in the junction");
  const nose = where(crossings);
  assert(Number.isFinite(nose));
  assert(nose <= 200 && nose > 190, "It stands before it " + nose);
});

test("room for one behind a junction lets one car through, not the one that follows it", () => {
  const cars = makeCars([[2, [0, 0, 4000, 0], 3, [], [], [], [[200, 212]]]]), advance = createTrafficSolver();
  const [held, next, last] = cars;
  Object.assign(held, { t: 223, speed: 0, alpha: 1 });
  Object.assign(next, { t: 180, speed: 7, alpha: 1 });
  Object.assign(last, { t: 169, speed: 7, alpha: 1 });
  const people = [{ px: 226.6, pz: 0, vx: 0, vz: 0 }];
  for (let i = 0; i < 60 * 16; i++) advance(cars, { x: 200, z: 0, radius: 600, dt: 1 / 60, vehicles: [], now: 0, people });
  assert(next.t - next.half > 211, "The first one is through " + next.t);
  assert(last.t + last.half <= 200, "The second one waits before it " + last.t);
});

test("whoever gives way to a queue waits as long as it takes, in full view", () => {
  // The first car stands behind a bus, across the street of the second.
  const cars = makeCars([[3, [0, 0, 4000, 0], 1], [2, [2040, -2000, 2040, 2000], 1]]), advance = createTrafficSolver();
  const [first, second] = cars;
  Object.assign(first, { t: 204, speed: 0, alpha: 1 });
  Object.assign(second, { t: 160, speed: 6, alpha: 1 });
  const vehicles = [{ mode: "bus", x: 216, z: 0, angle: 90, speed: 0 }];
  let least = 1;
  for (let i = 0; i < 30 * 90; i++) {
    advance(cars, { ...world, now: i / 30, vehicles });
    if (i > 60) least = Math.min(least, first.alpha, second.alpha);
  }
  assert(second.speed < 0.1 && second.z < -3, "It waits");
  assert(least > 0.95, "Nobody turned faint: " + least);
});

test("of two cars in one place the one that people see stays", () => {
  for (const seen of [0, 1]) {
    const cars = makeCars([[2, [0, 0, 4000, 0], 2]]), advance = createTrafficSolver();
    cars.forEach((c, i) => Object.assign(c, { t: 100 + i, speed: 5, alpha: i === seen ? 1 : 0 }));
    for (let i = 0; i < 30 * 5; i++) {
      advance(cars, { ...world, now: 0 });
      assert(cars[seen].alpha > 0.95, `Car ${seen} at step ${i}: ${cars[seen].alpha}`);
    }
  }
});

test("lanes cross only on one level, and not where they merge", async () => {
  const { laneCrossings } = await import("../domain/lane-crossings.js");
  const square = (x, z, size) => [[x, z], [x + size, z], [x + size, z + size], [x, z + size]];
  const flat = (line) => ({ line, level: () => false });
  const [a, b] = laneCrossings([flat(square(0, 0, 100)), flat(square(50, -50, 100))]);
  assert.deepEqual(a, [[47, 53], [147, 153]]);
  assert.equal(b.length, 2);
  const over = { line: square(50, -50, 100), level: () => true };
  assert.deepEqual(laneCrossings([flat(square(0, 0, 100)), over]), [[], []]);
  assert.deepEqual(laneCrossings([flat(square(0, 0, 100)), flat(square(0, 0, 100).map(([x, z]) => [x, z + 2]))])[0].filter(([p, q]) => q - p > 45), []);
});

test("a yellow box counts as a junction for every lane through it", async () => {
  const { laneCrossings } = await import("../domain/lane-crossings.js");
  const tour = { line: [[0, 0], [100, 0], [100, 100], [0, 100]], level: () => false };
  const box = [[40, -4], [60, -6], [62, 6], [38, 5]];
  for (const area of [box, box.toReversed()]) {
    const [[[from, until], ...more]] = laneCrossings([tour], [area]);
    assert.equal(more.length, 0);
    assert(Math.abs(from - 39) <= 1 && Math.abs(until - 61) <= 1, `${from} to ${until}`);
  }
  assert.deepEqual(laneCrossings([{ ...tour, level: () => true }], [box]), [[]]);
});

test("a tour that closes inside a junction still has one stretch to keep clear", async () => {
  const { laneCrossings } = await import("../domain/lane-crossings.js");
  // The tour begins at 50,0 in the middle of the box.
  const line = [[50, 0], [250, 0], [250, 200], [-150, 200], [-150, 0]], box = [[42, -4], [58, -4], [58, 4], [42, 4]];
  const [rows] = laneCrossings([{ line, level: () => false }], [box]);
  assert.deepEqual(rows, [[1192, 1208]]);
  const [first, second] = makeCars([[2, [...line, line[0]].flat().map((v) => v * 10), 2, [], [], [], rows]]), advance = createTrafficSolver();
  assert.equal(first.length, 1200);
  Object.assign(first, { t: 13, speed: 0, alpha: 1 });
  Object.assign(second, { t: 1150, speed: 7, alpha: 1 });
  const people = [{ px: 50 + 13 + 3.6, pz: 0, vx: 0, vz: 0 }];
  for (let i = 0; i < 60 * 14; i++) advance([first, second], { x: 50, z: 0, radius: 600, dt: 1 / 60, vehicles: [], now: 0, people });
  const nose = second.t + second.half;
  assert(nose <= 1192 && nose > 1180, "It stands before it " + nose);
});

test("the right of way ends where somebody stands in the lane, unless he waits for this very car", () => {
  // The second car has the right of way. The first one stands across its lane
  // behind a bus, or before the lane of the second.
  const run = (t, busZ) => {
    const cars = makeCars([[2, [0, 0, 4000, 0], 1], [2, [2000, -2000, 2000, 2000], 1]]), advance = createTrafficSolver();
    const [ahead, stands] = cars;
    Object.assign(ahead, { t: 170, speed: 7, alpha: 1, priority: 0.9 });
    Object.assign(stands, { t, speed: 0, alpha: 1, priority: 0.1 });
    const vehicles = busZ === undefined ? [] : [{ mode: "bus", x: 200, z: busZ, angle: 180, speed: 0 }];
    let least = 1;
    for (let i = 0; i < 30 * 12; i++) {
      advance(cars, { ...world, now: 0, vehicles });
      least = Math.min(least, ahead.alpha, stands.alpha);
    }
    return { nose: ahead.t + ahead.half, least };
  };
  const blocked = run(200, 10.5);
  assert(blocked.nose < 199 && blocked.nose > 190, "It stops before it " + blocked.nose);
  assert(blocked.least > 0.95, "Nobody turned faint: " + blocked.least);
  assert(run(192).nose > 215, "It drives past one that lets it pass");
});

test("cars wait behind a bus at its stop in full view and follow it when it leaves", () => {
  const cars = makeCars([[2, [0, 0, 4000, 0], 2]]), advance = createTrafficSolver(), [first, second] = cars;
  Object.assign(first, { t: 180, speed: 8, alpha: 1 });
  Object.assign(second, { t: 165, speed: 8, alpha: 1 });
  const bus = { mode: "bus", x: 216, z: 0, angle: 90, speed: 0 };
  let least = 1;
  const run = (seconds, speed) => {
    bus.speed = speed;
    for (let i = 0; i < 30 * seconds; i++) {
      bus.x += speed / 30;
      advance(cars, { ...world, now: 0, vehicles: [bus] });
      least = Math.min(least, first.alpha, second.alpha);
    }
  };
  run(40, 0);
  const stood = first.t;
  assert(first.speed < 0.1 && second.speed < 0.1 && second.t < first.t - 5, "Both wait");
  run(12, 7);
  assert(first.t > stood + 20 && second.speed > 2, "Both follow");
  assert(least > 0.95, "Nobody turned faint: " + least);
});

test("a passing tram leaves the cars beside its track solid", () => {
  // Tracks beside the lane, then across it, with the car at rest before them.
  for (const [lane, from, angle] of [[[0, 0, 4000, 0], [140, 3.4], 90], [[0, 0, 4000, 0], [205.2, -60], 180]]) {
    const cars = makeCars([[2, lane, 1]]), advance = createTrafficSolver(), [car] = cars;
    const yaw = (angle * Math.PI) / 180, tram = { mode: "tram", angle, speed: 8 };
    let least = 1;
    for (let i = 0; i < 30 * 15; i++) {
      Object.assign(car, { t: 200, speed: 0 });
      if (!i) car.alpha = 1;
      tram.x = from[0] + Math.sin(yaw) * 8 * i / 30;
      tram.z = from[1] - Math.cos(yaw) * 8 * i / 30;
      advance(cars, { ...world, now: 0, vehicles: [tram] });
      least = Math.min(least, car.alpha);
    }
    assert(least > 0.95, `${angle}: ${least}`);
  }
});

test("a queue in the way of a real bus fades while it comes closer", () => {
  const cars = makeCars([[2, [0, 0, 4000, 0], 1]]), advance = createTrafficSolver(), [car] = cars;
  const bus = { mode: "bus", x: 150, z: 0, angle: 90, speed: 6 }, seen = [];
  Object.assign(car, { t: 200, alpha: 1 });
  for (let i = 0; i < 30 * 12; i++) {
    Object.assign(car, { t: 200, speed: 0 });
    bus.x = 150 + (6 * i) / 30;
    advance(cars, { ...world, now: 0, vehicles: [bus] });
    seen.push(car.alpha);
  }
  assert.equal(Math.min(...seen), 0);
  const drop = Math.max(...seen.slice(1).map((v, i) => seen[i] - v));
  assert(drop < 0.1, "It fades and does not pop: " + drop);
  assert(seen.at(-1) > 0.95, "It is back behind the bus");
});

test("a block that is full all around turns, and nobody touches or vanishes", () => {
  // Rounded corners, as the baker draws them.
  const corner = (x, z, from) => Array.from({ length: 13 }, (_, i) => [x + 20 * Math.cos(from + (i * Math.PI) / 24), z + 20 * Math.sin(from + (i * Math.PI) / 24)]);
  const ring = [...corner(60, 20, -Math.PI / 2), ...corner(60, 60, 0), ...corner(20, 60, Math.PI / 2), ...corner(20, 20, Math.PI)];
  const xy = [...ring, ring[0]].flatMap(([x, z]) => [Math.round(x * 10), Math.round(z * 10)]);
  const [{ length }] = makeCars([[2, xy, 1]]), n = Math.floor(length / 6.9);
  const cars = makeCars([[2, xy, n]]), advance = createTrafficSolver();
  cars.forEach((c, i) => Object.assign(c, { t: (i * length) / n, speed: 0, alpha: 1 }));
  let way = 0;
  for (let i = 0; i < 60 * 60; i++) {
    advance(cars, { ...world, dt: 1 / 60, now: 0 });
    way += cars[0].speed / 60;
    if (i % 6 === 0) for (const [k, a] of cars.entries()) {
      assert(a.alpha > 0.95, `Car ${k} is faint after ${i / 60} s: ${a.alpha}`);
      const b = cars[(k + 1) % n];
      assert(clearance(a, b, b.x - a.x, b.z - a.z) > 0, `${k} touches after ${i / 60} s`);
    }
  }
  assert(way > 10, `Rolled ${way} m in a minute`);
});

test("oncoming cars pass on a narrow street without giving way", () => {
  const cars = makeCars([[2, [0, 0, 4000, 0], 1], [2, [4000, 29, 0, 29], 1]]), advance = createTrafficSolver();
  for (const c of cars) Object.assign(c, { t: 170, speed: 8, alpha: 1 });
  let slowest = Infinity;
  for (let i = 0; i < 60 * 7; i++) {
    advance(cars, { x: 200, z: 0, radius: 600, dt: 1 / 60, vehicles: [], now: 0 });
    slowest = Math.min(slowest, ...cars.map((c) => c.speed));
  }
  assert(slowest > 6.5, "Slowest " + slowest);
});
