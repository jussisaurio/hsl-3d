import { trafficRoutes } from "../tools/traffic-files.js";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { carFinish, carLevels, carShape, packCorner } from "../car-model.js";
import { carDesigns, carKind, isTaxi, roadCar } from "../domain/road-car.js";
import { indexVehicle } from "../fleet-buffers.js";
import { bay, baysOf, clearances } from "../domain/parking.js";
import { carLook, curve, indicator, rolling } from "../car-fleet.js";
import { parkedAt } from "../parked-cars.js";
import { makeCars } from "../simulation/traffic-routes.js";

test("every design fits the solver's envelope and stands on its wheels", () => {
  for (const car of carDesigns) {
    assert(car.half <= roadCar.halfEnvelope, car.name);
    assert(car.width <= 1.04, car.name);
    assert(car.front - car.rear > 2.2 && car.front < car.half && -car.rear < car.half);
    for (let level = 0; level < 4; level++) {
      const { position, normal, finish } = carShape(car, level);
      assert(position.every(Number.isFinite) && normal.every(Number.isFinite));
      let low = Infinity, high = 0, reach = 0;
      for (let i = 0; i < finish.length; i++) {
        const [x, y, z] = position.subarray(i * 3, i * 3 + 3);
        low = Math.min(low, y);
        if (finish[i] !== carFinish.sign) high = Math.max(high, y);
        reach = Math.max(reach, Math.abs(z));
        assert(Math.abs(x) < car.width + 0.2);
      }
      if (level < 3) assert(low >= 0 && low < 0.04, car.name + low);
      // The folded level leaves out the crown, under a pixel where it is used.
      assert(Math.abs(high - car.top[3][1]) < (level < 3 ? 0.12 : 0.15), car.name + high);
      assert(reach <= car.half + 1e-6 && reach > car.half - 0.15);
      const glass = finish.filter((k) => k === carFinish.glass || k === carFinish.screen).length;
      assert(glass > 0, "Every silhouette keeps its windows");
    }
  }
});

test("one topology serves every design at four falling budgets", () => {
  const models = Object.values(carLevels());
  let last = Infinity;
  for (const [level, limit] of [4600, 2100, 400, 50].entries()) {
    const g = models[level], corners = g.attributes.position.count;
    assert(corners / 3 <= limit && corners < last);
    last = corners;
    // Attribute slots left over for the instance matrix, colour and state.
    assert(Object.keys(g.attributes).length <= 9);
    for (const { count, array } of Object.values(g.attributes)) {
      assert.equal(count, corners);
      assert(array.every(Number.isFinite));
    }
    // A triangle never mixes finishes in any design. The shader reads them flat.
    for (const [name, { array, itemSize }] of Object.entries(g.attributes)) {
      if (name === "position") continue;
      const kind = (i) => Math.floor(array[i * itemSize + itemSize - 1] / 1048576);
      for (let i = 0; i < corners; i += 3)
        assert(kind(i) === kind(i + 1) && kind(i) === kind(i + 2));
    }
    indexVehicle(g);
    assert(g.attributes.position.count < corners * 0.65);
  }
});

test("packed corners survive Float32 with their finish and direction", () => {
  for (const n of [[0, 1, 0], [0, -1, 0], [0.6, -0.64, 0.48], [-0.8, 0, 0.6], [0, 0, -1]])
    for (const finish of [0, 8]) {
      const code = packCorner(...n, finish);
      assert.equal(Math.fround(code), code);
      assert.equal(Math.floor(code / 1048576), finish);
      const rest = code % 1048576;
      const u = Math.floor(rest / 1024) / 511.5 - 1, v = (rest % 1024) / 511.5 - 1;
      let [x, y, z] = [u, 1 - Math.abs(u) - Math.abs(v), v];
      if (y < 0) [x, z] = [(1 - Math.abs(z)) * (x < 0 ? -1 : 1), (1 - Math.abs(x)) * (z < 0 ? -1 : 1)];
      const length = Math.hypot(x, y, z);
      assert((x * n[0] + y * n[1] + z * n[2]) / length > 0.9999);
    }
});

test("looks follow the lane's own streams and cover the fleet", async () => {
  const cars = makeCars(trafficRoutes());
  const kinds = new Set();
  let taxis = 0;
  for (const car of cars) {
    const look = carLook(car);
    assert.deepEqual(look, carLook({ shape: car.shape, paint: car.paint }));
    assert.equal(look.code % 8, carKind(car.shape));
    assert(look.rgb.every((v) => v >= 0 && v <= 1));
    kinds.add(look.kind);
    taxis += isTaxi(car.shape);
  }
  assert.equal(kinds.size, carDesigns.length);
  assert(taxis > cars.length * 0.02 && taxis < cars.length * 0.2);
  // Nobody parks a hired taxi with its sign lit.
  assert.equal(Math.floor(carLook(cars.find((c) => isTaxi(c.shape)), true).code / 8) % 2, 0);
});

test("steering reads the bend of the lane", () => {
  const radius = 40, samples = new Float64Array(5 * 40);
  for (let i = 0; i < 40; i++) {
    const a = (i * 2) / radius;
    samples.set([0, 0, 5, Math.sin(a), Math.cos(a)], i * 5);
  }
  const left = curve({ samples, t: 40, length: 78 }, -2, 2);
  assert(Math.abs(left / 4 - 1 / radius) < 1e-3);
  assert(curve({ samples, t: 77, length: 78 }, 2, 26) >= 0);
});

test("drivers signal before they turn off and stop afterwards", async () => {
  const lanes = new Set();
  let corners = 0, blinking = 0, all = 0, wrong = 0;
  for (const { samples, length } of makeCars(trafficRoutes())) {
    if (lanes.has(samples)) continue;
    lanes.add(samples);
    const at = (t) => indicator({ samples, length, t });
    for (let t = 40; t < length - 40; t += 2) {
      const i = (t / 2) * 5, heading = (k) => [samples[i + k * 5 + 3], samples[i + k * 5 + 4]];
      all++;
      blinking += at(t) > 0;
      // A right angle within 12 m, and a straight street on either side.
      const [a, b] = heading(-3), [c, d] = heading(3), [p, q] = heading(-15), [u, v] = heading(15);
      if (Math.abs(b * c - a * d) < 0.93 || a * p + b * q < 0.97 || c * u + d * v < 0.97) continue;
      // Nor another bend within sight of the driver before or after it.
      const [e, f] = heading(-19), [g, h] = heading(19);
      if (p * e + q * f < 0.99 || u * g + v * h < 0.99) continue;
      corners++;
      const side = b * c - a * d > 0 ? 2 : 4;
      wrong += at(t - 14) !== side || at(t) !== side || at(t + 14) !== 0 || at(t - 34) !== 0;
      t += 12;
    }
  }
  assert(corners > 15, "Corners " + corners);
  // A few streets make the line swing out just before the turn.
  assert(wrong / corners < 0.01, `${wrong} of ${corners} corners`);
  // The closed tours turn off more often than the old open lanes did.
  assert(blinking / all < 0.13, "Most cars drive straight on " + blinking / all);
});

test("wheels roll without slipping and steer without steps", async () => {
  const cars = makeCars(trafficRoutes());
  const design = carDesigns[0], stride = 0.1;
  let slip = 0, middle = 0, jerk = 0, apart = 0, tight = 0;
  for (const { samples, length } of cars.slice(0, 700)) {
    let last, steer;
    for (let t = 4; t < length - 4; t += stride) {
      const i = Math.floor(t / 2) * 5, f = t / 2 - Math.floor(t / 2);
      const at = (k) => samples[i + k] + (samples[i + 5 + k] - samples[i + k]) * f;
      const car = { samples, length, t, x: at(0), z: at(1), dx: at(3), dz: at(4) };
      const pose = rolling(car, design.rear, 1, {});
      const x = pose.x + pose.dx * design.rear, z = pose.z + pose.dz * design.rear;
      const bend = curve(car, design.rear - 1.5, design.rear + 1.5) / 3;
      if (last) {
        const u = x - last.x, v = z - last.z, d = Math.hypot(u, v);
        // Sideways part of the rear axle's step, now and with the solver pose.
        const now = Math.abs(u * pose.dz - v * pose.dx) / d;
        slip = Math.max(slip, now);
        const a = car.x + car.dx * design.rear - last.a, b = car.z + car.dz * design.rear - last.b;
        middle = Math.max(middle, Math.abs(a * car.dz - b * car.dx) / Math.hypot(a, b));
        jerk = Math.max(jerk, Math.abs(bend - steer) * 2.6);
        if (Math.abs(bend) > 0.08) tight++;
      }
      apart = Math.max(apart, Math.hypot(pose.x - car.x, pose.z - car.z));
      last = { x, z, a: car.x + car.dx * design.rear, b: car.z + car.dz * design.rear };
      steer = bend;
    }
  }
  assert(tight > 100, "The sample contains real corners");
  assert(slip < middle * 0.6, `Rear slip ${slip}, before ${middle}`);
  assert(jerk < 0.06, "Steering step " + jerk);
  assert(apart < 0.45, "Distance from the solver's car " + apart);
  // Far away the drawn car is the solver's.
  const car = cars[0], i = 50;
  const pose = { ...car, t: 20, x: car.samples[i], z: car.samples[i + 1], dx: car.samples[i + 3], dz: car.samples[i + 4] };
  const still = rolling(pose, design.rear, 0, {});
  assert(Math.hypot(still.x - pose.x, still.z - pose.z) < 0.05);
});

test("parked cars are fixed by their place and keep out of the way", async () => {
  const json = async (name) => JSON.parse(await readFile(new URL("../public/" + name, import.meta.url)));
  const rows = await json("parking.json");
  const spaces = rows.flatMap((row) => [...baysOf(row)]);
  assert(spaces.length > 20000);
  const cell = 40, cells = new Map();
  const at = (x, z) => Math.floor(x / cell) + "," + Math.floor(z / cell);
  for (const s of spaces) {
    const k = at(s.x, s.z);
    if (!cells.has(k)) cells.set(k, []);
    cells.get(k).push(s);
  }
  function* near(x, z) {
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) yield* cells.get(at(x + i * cell, z + j * cell)) ?? [];
  }
  const slack = 0.15;
  // The nearest approach of a car's centre line to a point.
  const gap = (s, x, z) => {
    const u = x - s.x, v = z - s.z, along = u * s.dx + v * s.dz;
    return Math.hypot(Math.max(0, Math.abs(along) - 2.5), v * s.dx - u * s.dz);
  };
  let nearest = Infinity;
  for (const { samples } of new Set(makeCars(trafficRoutes())))
    for (let i = 0; i < samples.length; i += 5)
      for (const s of near(samples[i], samples[i + 1])) nearest = Math.min(nearest, gap(s, samples[i], samples[i + 1]));
  assert(nearest > clearances.lane - slack, "Simulated lane " + nearest);
  for (const [x, z] of await json("stops.json"))
    for (const s of near(x, z)) assert(Math.hypot(s.x - x, s.z - z) > clearances.stop - slack);
  for (const s of spaces.slice(0, 4000))
    for (const o of near(s.x, s.z))
      if (o !== s) {
        const u = o.x - s.x, v = o.z - s.z;
        assert(Math.abs(u * s.dx + v * s.dz) > bay.pitch - 0.7 || Math.abs(v * s.dx - u * s.dz) > 1.9, JSON.stringify([s, o]));
      }
  const taken = spaces.slice(0, 500).map(parkedAt);
  assert.deepEqual(taken, spaces.slice(0, 500).map(parkedAt));
  assert(taken.some((car) => car?.bikes), "Some spaces hold bicycles");
  const share = taken.filter(Boolean).length / taken.length;
  assert(share > 0.7 && share < 0.95);
});

test("cars that stand side by side have plates of their own", () => {
  const plate = ({ code }) => (Math.floor(code / 16) % 16) + 16 * Math.floor(code / 1024);
  let state = 7;
  const next = () => (state = (state * 48271) % 2147483647) / 2147483647;
  const row = Array.from({ length: 4000 }, () => carLook({ shape: next(), paint: next() }, true));
  assert(row.every((look) => plate(look) < 256 && Math.floor(look.code / 512) % 2 === 1));
  assert.equal(new Set(row.map(plate)).size, 256);
  // One pair in 256 is chance. It was one in 16 with a plate for each row.
  const twins = row.filter((look, i) => i && plate(look) === plate(row[i - 1])).length;
  assert(twins < 4000 / 100, String(twins));
});

test("zooming mid-preparation preserves parked cars, new ground and walker obstacles", async (t) => {
  const { kerbside } = await import("../parked-cars.js");
  const { anyFootprint, footprintBlocked, publishFootprints } = await import("../domain/footprints.js");
  const { layFloor } = await import("../floor-grid.js");
  const rows = Array.from({ length: 10 }, (_, i) => [i * 900, 0, 0, 4, true]);
  t.mock.method(globalThis, "fetch", async () => new Response(JSON.stringify(rows)));
  let time = 0;
  t.mock.method(performance, "now", () => ++time);
  t.after(() => { publishFootprints("parking"); layFloor("parking-test"); });
  const cycles = { begin() {}, draw() {}, finish() {} };
  const street = { x: 400, z: 0, range: 300 };
  const make = async () => {
    const placed = new Map(), visible = [];
    const draw = await kerbside({
      place(car) { placed.set(car, 1 + (placed.get(car) ?? 0)); },
      park(car) { visible.push([car.x, car.z]); },
    }, cycles);
    return { placed, visible, draw };
  };
  const sentinel = {};
  publishFootprints("parking", () => [sentinel]);
  await assert.rejects(kerbside({}, Promise.reject(Error("Racks unavailable"))), /Racks unavailable/);
  assert(anyFootprint(0, 0, (frame) => frame === sentinel));
  const baseline = await make();
  baseline.draw(street);
  const trial = await make();
  trial.draw.prepare({ ...street, range: 2300 });
  assert(trial.placed.size > 0 && trial.placed.size < baseline.placed.size);
  assert.equal(trial.visible.length, 0);
  const first = [...trial.placed.keys()];
  for (const [x, z] of baseline.visible) assert(footprintBlocked(x, z));
  layFloor("parking-test", { keys: [], starts: [0] });
  trial.draw(street);
  assert.deepEqual(trial.visible, baseline.visible);
  assert.equal(trial.placed.size, baseline.placed.size);
  for (const car of first) assert.equal(trial.placed.get(car), 2);

  const cut = await make();
  cut.draw.prepare({ ...street, range: 2300 });
  const started = cut.placed.size;
  cut.draw.prepare({ x: -1800, z: 0, range: 2300 });
  cut.draw({ x: -1800, z: 0, range: 300 });
  assert.equal(cut.placed.size, started);
  assert.equal(cut.visible.length, 0);
  cut.draw(street);
  assert.deepEqual(cut.visible, baseline.visible);
});

test("a parked car is placed once, and again only when the ground has changed", async (t) => {
  const { kerbside } = await import("../parked-cars.js"), { layFloor } = await import("../floor-grid.js"), real = globalThis.fetch;
  t.after(() => { globalThis.fetch = real; });
  globalThis.fetch = async () => new Response(JSON.stringify([[0, 0, 0, 40]].concat(Array.from({ length: 30 }, (_, i) => [i * 100, 300, 0, 40]))));
  let placed = 0, shown = 0;
  const cycles = { begin() {}, rack: () => false, draw() {}, finish() {} };
  const draw = await kerbside({ place: () => placed++, park: () => shown++, hidden: () => false, shade() {} }, cycles);
  const look = (range) => draw({ x: 100, z: 0, range }, { x: 100, y: 50, z: 0 });
  look(800);
  const first = placed;
  assert(first > 10, first + " cars");
  for (const range of [700, 600, 500, 400, 500, 600, 700, 800]) look(range);
  assert(shown > first);
  assert.equal(placed, first);
  layFloor("test", { keys: [], starts: [0] });
  look(400);
  assert(placed > first);
  layFloor("test", null);
});
