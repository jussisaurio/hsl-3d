import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { streetTraffic } from "../application/street-traffic.js";
import { roadLevel, taxiLevel } from "../crowd-hours.js";
import { trafficStep } from "../infrastructure/traffic-step.js";
import { createTrafficSolver } from "../simulation/traffic-motion.js";
import { makeCars } from "../simulation/traffic-routes.js";

const routes = JSON.parse(await readFile(new URL("../public/traffic.json", import.meta.url)));
const at = (utc) => ({ level: roadLevel(Date.parse(utc)), taxis: taxiLevel(Date.parse(utc)) });
// Helsinki is two hours ahead of UTC in winter. 2 February 2026 is a Monday.
const morning = at("2026-02-02T06:00Z"), noon = at("2026-02-02T10:00Z");
const afternoon = at("2026-02-02T14:30Z"), night = at("2026-02-02T01:00Z");
const saturdayNight = at("2026-02-07T01:00Z");
const town = { x: 170, z: 430, radius: 700, vehicles: [] };

function run(cars, hour, seconds, each) {
  const advance = createTrafficSolver(), dt = 1 / 15;
  let shown = [];
  for (let i = 0; i < seconds * 15; i++) {
    shown = advance(cars, { ...town, ...hour, dt, now: i * dt, cut: i === 0 }, shown);
    each?.(shown, i);
  }
  return shown;
}

test("cars follow the hour and the weekday", () => {
  assert.equal(morning.level, 1);
  assert.equal(afternoon.level, 1);
  assert(noon.level > 0.6 && noon.level < 0.8);
  assert(night.level < 0.1);
  const cars = makeCars(routes);
  const count = (hour) => run(cars, hour, 20).length;
  const rush = count(morning), midday = count(noon), late = count(night);
  assert(rush > 280 && midday > 0.55 * rush && midday < 0.85 * rush, `${rush} ${midday}`);
  assert(late > 4 && late < 0.12 * rush, `${late}`);
});

test("a weekend night belongs to the taxis", () => {
  const cars = makeCars(routes);
  const share = (hour) => {
    const out = cars.filter((c) => c.rank < (c.taxi ? hour.taxis : hour.level));
    return out.filter((c) => c.taxi).length / out.length;
  };
  assert(share(morning) < 0.08);
  assert(share(saturdayNight) > 0.3, `${share(saturdayNight)}`);
});

test("every share of a lane's cars is spread along it", () => {
  const lane = makeCars([[4, [0, 0, 30000, 0]]]);
  const out = lane.filter((c) => c.rank < 0.25).map((c) => c.t).sort((a, b) => a - b);
  assert(Math.abs(out.length / lane.length - 0.25) < 0.02);
  const gaps = out.slice(1).map((t, i) => t - out[i]);
  assert(Math.max(...gaps) < 2.2 * (3000 / out.length), `${Math.max(...gaps)}`);
});

test("nobody appears or vanishes in view while the hour changes", () => {
  const cars = makeCars(routes), before = new Map();
  run(cars, morning, 20);
  const advance = createTrafficSolver();
  let shown = [], left = 0;
  // Two hours pass in two minutes, far faster than any clock here.
  for (let i = 0; i < 15 * 120; i++) {
    const level = 1 - i / 2400;
    shown = advance(cars, { ...town, level, taxis: level, dt: 1 / 15, now: i / 15 }, shown);
    for (const c of cars) {
      const last = before.get(c);
      // Beyond the radius the renderer has faded everybody out.
      const inView = Math.hypot(c.x - town.x, c.z - town.z) < town.radius;
      if (inView && last && last.away !== c.away) {
        assert(last.alpha < 0.15 && c.alpha < 0.15, `${c.id} ${last.alpha} ${c.alpha}`);
        left += c.away;
      }
      before.set(c, { away: c.away, alpha: c.alpha });
    }
  }
  assert(left > 5, "Drivers go home in range too: " + left);
});

test("a chosen moment sets the streets at once, the passing hour does not", () => {
  const hour = { level: 1, taxis: 1 };
  const cars = makeCars(routes);
  const sample = streetTraffic(cars, undefined, { cars: () => hour.level, taxis: () => hour.taxis });
  const street = { x: 170, z: 430, range: 100 };
  sample(street, { clock: 1, vehicles: [] });
  assert(cars.every((c) => !c.away));
  hour.level = 0.99;
  sample(street, { clock: 1.02, vehicles: [] });
  const near = (c) => Math.hypot(c.x - 170, c.z - 430) < 500;
  assert(cars.filter(near).every((c) => !c.away));
  Object.assign(hour, night);
  sample(street, { clock: 1.04, vehicles: [] });
  for (const c of cars) assert.equal(c.away, c.rank >= (c.taxi ? night.taxis : night.level));
});

test("the prediction carries who is at home", () => {
  const cars = makeCars(routes), step = trafficStep(cars), state = step.allocate();
  const actors = run(cars, night, 1);
  step.writeResult(state, actors);
  assert(step.validResult(state));
  const copy = makeCars(routes);
  trafficStep(copy).accept(state, []);
  assert.deepEqual(copy.map((c) => c.away), cars.map((c) => c.away));
});
