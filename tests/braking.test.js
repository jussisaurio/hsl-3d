import assert from "node:assert/strict";
import test from "node:test";
import { gentle, stopping } from "../simulation/gentle-stop.js";
import { phase, stopLines } from "../simulation/signal-cycle.js";
import { createTrafficSolver } from "../simulation/traffic-motion.js";
import { makeCars, packPath } from "../simulation/traffic-routes.js";

const dt = 1 / 30;
const world = { x: 0, z: 0, radius: 600, dt, vehicles: [] };

test("the speed for a stop falls evenly and asks for no hard braking", () => {
  for (const ahead of [0, 4])
    for (let m = 0.1; m < 40; m += 0.1) {
      const v = stopping(m, ahead), slower = stopping(m - 0.05, ahead);
      assert(v > slower && v >= ahead, `${m} m`);
      assert(((v - slower) / 0.05) * v <= gentle + 0.01, `${m} m behind ${ahead} m/s`);
    }
  assert.equal(stopping(-9), 0);
});

// Drives a queue up to a red light and away again.
function atTheLight(n) {
  const [x, z, yaw] = stopLines[0], u = Math.cos(yaw), v = Math.sin(yaw);
  const samples = packPath(Array.from({ length: 201 }, (_, i) => ({ x: x + (i * 2 - 150) * u, z: z + (i * 2 - 150) * v, dx: u, dz: v, speed: 9 })));
  const cars = Array.from({ length: n }, (_, i) => ({
    id: i, samples, length: 400, t: 70 - i * 20, speed: 9, alpha: 1, half: 2.45, body: { half: 2.45, width: 1.04 },
    waiting: 0, grade: 2, priority: (i * 0.37 + 0.2) % 1,
  }));
  const drive = createTrafficSolver(), log = [];
  for (let now = 28; now < 48 + 20; now += dt) {
    drive(cars, { ...world, x, z, now });
    log.push({ red: phase(now, 0) > 26, now, cars: cars.map(({ t, speed, braking }) => ({ t, speed, braking })) });
  }
  return log;
}

test("cars brake early and evenly, with their lamps on", () => {
  const log = atTheLight(4);
  for (let k = 0; k < 4; k++) {
    const stopped = log.findIndex((s) => s.cars[k].speed < 0.05);
    assert(stopped > 0, `Car ${k} stops`);
    let hardest = 0, lit = stopped;
    for (let i = 1; i <= stopped; i++) hardest = Math.max(hardest, (log[i - 1].cars[k].speed - log[i].cars[k].speed) / dt);
    while (lit > 0 && log[lit - 1].cars[k].braking) lit--;
    assert(hardest < 3.6, `Car ${k} brakes with ${hardest} m/s²`);
    assert((stopped - lit) * dt > 1.5, `Car ${k} lights its lamps ${(stopped - lit) * dt} s before it stands`);
  }
});

test("the lamps go out as a car pulls away, and the gap opens from the front", () => {
  const log = atTheLight(4), green = log.findIndex((s, i) => i && log[i - 1].red && !s.red);
  const waiting = log[green].cars, leaves = waiting.map((_, k) => log.findIndex((s, i) => i > green && s.cars[k].speed > 0.3));
  assert(waiting.every((c) => c.speed < 0.6 && c.braking), "All stand with their lamps on");
  leaves.forEach((i, k) => {
    assert(i > 0 && !log[i].cars[k].braking, `Car ${k} rolls with its lamps out`);
    if (!k) return;
    assert(i > leaves[k - 1], `Car ${k} leaves after the one ahead`);
    const gap = (s) => s.cars[k - 1].t - s.cars[k].t;
    assert(gap(log[i]) > gap(log[green]) + 0.5, `The gap ahead of car ${k} opens before it moves`);
  });
});

test("a driver sees who stands behind the bend", () => {
  // A corner of 12 m, and a car that stands 9 m after it.
  const bend = Array.from({ length: 13 }, (_, i) => [200 + 12 * Math.sin((i * Math.PI) / 24), 12 - 12 * Math.cos((i * Math.PI) / 24)]);
  const xy = [[0, 0], ...bend, [212, 200]].flatMap((p) => p.map((v) => Math.round(v * 10)));
  const cars = makeCars([[2, xy, 2]]), drive = createTrafficSolver();
  const [back, front] = [...cars].sort((a, b) => a.id - b.id);
  Object.assign(front, { t: 228, speed: 0, alpha: 1 });
  Object.assign(back, { t: 150, speed: 8, alpha: 1 });
  let hardest = 0;
  for (let i = 0; i < 30 * 14; i++) {
    Object.assign(front, { t: 228, speed: 0 });
    const before = back.speed;
    drive(cars, { ...world, x: 200, now: 0 });
    hardest = Math.max(hardest, (before - back.speed) / dt);
  }
  assert(back.speed < 0.1 && front.t - back.t > 4.9 && front.t - back.t < 12, `Stands ${front.t - back.t} m behind`);
  assert(hardest < 3.6, `Brakes with ${hardest} m/s²`);
});
