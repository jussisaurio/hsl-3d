import test from "node:test";
import assert from "node:assert/strict";
import { streetTraffic, trafficRange } from "../application/street-traffic.js";
import { trafficStep } from "../infrastructure/traffic-step.js";
import { ahead } from "../traffic-ahead.js";
import { makeCars } from "../simulation/traffic-routes.js";
import { createTrafficSolver } from "../simulation/traffic-motion.js";
const advanceTraffic = createTrafficSolver();

const routes = [[2, [0, 0, 5000, 0]]];
const street = { x: 250, z: 0, range: 900 };

test("aerial prediction yields to crossings and is invalidated when leaving town", async () => {
  const cars = makeCars(routes);
  const reference = makeCars(routes);
  let loads = 0;
  const ticks = [];
  const sample = streetTraffic(cars, async () => {
    loads++;
    return ({ period: tick } = {}) => {
      ticks.push(tick);
      if (tick) return [];
    };
  });
  const platform = { clock: 10, vehicles: [] };
  const period = 1 / 12;
  const people = [{ player: true, px: 250, pz: 0, vx: 0, vz: 0 }];
  const actors = sample(street, platform, [], period);
  advanceTraffic(reference, {
    x: 250,
    z: 0,
    radius: 930,
    dt: 10,
    vehicles: [],
    now: 10,
  });
  assert(actors.length > 0);
  await Promise.resolve();
  platform.clock += period;
  const next = sample(street, platform, people, period);
  const expected = advanceTraffic(reference, {
    x: 250,
    z: 0,
    radius: 930,
    dt: platform.clock - 10,
    vehicles: [],
    now: platform.clock,
    people,
  });
  assert.deepEqual(next, expected);
  assert.deepEqual(ticks, [0]);
  platform.clock += period;
  assert.deepEqual(sample(street, platform, [], period), []);
  assert.equal(
    sample({ ...street, range: trafficRange }, platform, [], period),
    undefined,
  );
  assert.deepEqual(ticks, [0, period, undefined]);
  assert.equal(loads, 1);
});

test("prediction state is atomic for malformed or duplicate poses", () => {
  const cars = makeCars(routes);
  const step = trafficStep(cars),
    state = step.allocate();
  const actors = advanceTraffic(cars, {
    x: 250,
    z: 0,
    radius: 930,
    dt: 0.1,
    vehicles: [],
    now: 1,
  });
  assert(actors.length >= 2);
  step.writeResult(state, actors);
  assert(step.validResult(state));
  assert(!step.validResult(state.slice(1)));
  step.writeResult(state, [actors[0], actors[0]]);
  assert(!step.validResult(state));
  step.writeResult(state, [{ ...actors[0], x: NaN }]);
  assert(!step.validResult(state));
  step.writeResult(state, [{ ...actors[0], id: cars.length }]);
  assert(!step.validResult(state));
  for (const patch of [
    { speed: NaN },
    { alpha: -0.1 },
    { t: Infinity },
    { waiting: -1 },
  ]) {
    const bad = trafficStep([{ ...cars[0], ...patch }, ...cars.slice(1)]);
    bad.writeResult(state, actors);
    assert(!step.validResult(state));
  }
});

test("worker transport errors leave the last accepted population available to local motion", () => {
  for (const event of ["messageerror", "malformed", "post"]) {
    const cars = makeCars(routes);
    let stopped = 0;
    const worker = Object.assign(new EventTarget(), {
      postMessage(data) {
        if (event === "post" && data.state) throw Error("offline");
      },
      terminate() {
        stopped++;
      },
    });
    const predict = ahead(routes, cars, { worker });
    worker.onmessage({ data: null });
    const frame = predict({
      x: 250,
      z: 0,
      radius: 930,
      now: 1,
      period: 0.1,
      vehicles: [],
      dt: 0.1,
    });
    assert(frame.length);
    const before = structuredClone(cars);
    if (event === "messageerror")
      worker.dispatchEvent(new Event("messageerror"));
    if (event === "malformed") worker.onmessage({ data: new Float64Array(0) });
    assert.equal(stopped, 1);
    assert.equal(
      predict({
        x: 250,
        z: 0,
        radius: 930,
        now: 1.1,
        period: 0.1,
        vehicles: [],
        dt: 0.1,
      }),
      undefined,
    );
    assert.deepEqual(cars, before);
    assert.deepEqual(
      advanceTraffic(cars, {
        x: 250,
        z: 0,
        radius: 930,
        dt: 0.1,
        vehicles: [],
        now: 1.1,
      }),
      advanceTraffic(before, {
        x: 250,
        z: 0,
        radius: 930,
        dt: 0.1,
        vehicles: [],
        now: 1.1,
      }),
    );
  }
});
