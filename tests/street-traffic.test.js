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
    return {
      predict({ period: tick } = {}) {
        ticks.push(tick);
        if (tick) return [];
      },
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
  step.writeResult(state, [{ ...actors[0], braking: NaN }]);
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
    const { predict } = ahead(routes, cars, { worker });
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
    if (event === "malformed")
      worker.onmessage({ data: { sequence: 1, state: new Float64Array(0) } });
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

test("stalled startup and detached forecast buffers retire without a reply", (t) => {
  t.mock.timers.enable({ apis: ["Date", "setTimeout"], now: 1000 });
  t.mock.method(performance, "now", () => Date.now());
  for (const startup of [true, false]) {
    const cars = makeCars(routes);
    let stopped = 0;
    const worker = Object.assign(new EventTarget(), {
      postMessage(data, transfer) {
        structuredClone(data, { transfer });
      },
      terminate() {
        stopped++;
      },
    });
    const predictor = ahead(routes, cars, { worker });
    const late = worker.onmessage;
    if (!startup) {
      t.mock.timers.tick(10000);
      worker.onmessage({ data: null });
      predictor.predict({
        x: 250,
        z: 0,
        radius: 930,
        now: 1,
        period: 0.1,
        vehicles: [],
        dt: 0.1,
      });
    }
    const accepted = structuredClone(cars);
    t.mock.timers.tick(29999);
    assert.equal(stopped, 0);
    t.mock.timers.tick(1);
    assert.equal(stopped, 1);
    assert.equal(worker.onmessage, null);
    late({ data: null });
    assert.deepEqual(cars, accepted);
    assert.equal(stopped, 1);
  }
});

test("prediction retries after startup failure only on later aerial demand", async () => {
  let attempts = 0;
  const sample = streetTraffic(makeCars(routes), async () => {
    attempts++;
    throw Error("module unavailable");
  });
  const run = (clock, range = 900) =>
    sample({ ...street, range }, { clock, vehicles: [] }, [], 1 / 12);
  assert(run(10).length);
  await new Promise((resolve) => setImmediate(resolve));
  run(11);
  run(30, 200);
  assert.equal(attempts, 1);
  run(31);
  assert.equal(attempts, 2);
});

test("duplicate valid replies cannot substitute for a newer traffic step", (t) => {
  t.mock.timers.enable({ apis: ["Date", "setTimeout"], now: 1000 });
  let request;
  const worker = Object.assign(new EventTarget(), {
    postMessage(data, transfer) {
      request = structuredClone(data, { transfer });
    },
    terminate() {},
  });
  const cars = makeCars(routes);
  const predictor = ahead(routes, cars, { worker });
  worker.onmessage({ data: null });
  const run = (now) =>
    predictor.predict({
      x: 250,
      z: 0,
      radius: 930,
      now,
      period: 0.1,
      vehicles: [],
      dt: 0.1,
    });
  const actors = run(1);
  trafficStep(cars).writeResult(request.state, actors);
  const first = { sequence: request.sequence, state: request.state };
  const duplicate = structuredClone(first);
  worker.onmessage({ data: first });
  run(1.1);
  assert.notEqual(request.sequence, duplicate.sequence);
  const accepted = structuredClone(cars);
  worker.onmessage({ data: duplicate });
  assert(predictor.failed);
  assert.equal(run(1.2), undefined);
  assert.deepEqual(cars, accepted);
});

test("recovery resets the new worker from the latest local checkpoint", async () => {
  const workers = [];
  const cars = makeCars(routes);
  const sample = streetTraffic(cars, async (advance) => {
    const worker = Object.assign(new EventTarget(), {
      postMessage(data, transfer) {
        this.request = structuredClone(data, { transfer });
      },
      terminate() {},
    });
    workers.push(worker);
    return ahead(routes, cars, { advance, worker });
  });
  const run = (clock) => sample(street, { clock, vehicles: [] }, [], 1 / 12);
  run(10);
  await Promise.resolve();
  const first = workers[0];
  first.onmessage({ data: null });
  run(11);
  const stale = first.onmessage;
  first.onerror();
  run(12);
  run(13);
  assert.equal(workers.length, 1);
  run(28);
  await Promise.resolve();
  assert.equal(workers.length, 2);
  const replacement = workers[1];
  replacement.onmessage({ data: null });
  stale({ data: first.request });
  run(29);
  assert(replacement.request.reset);
  const expected = trafficStep(cars).allocate();
  trafficStep(cars).writeRequest(expected, [], 0, true);
  assert.deepEqual(replacement.request.state, expected);
  replacement.onerror();
});

test("a deliberate prediction opt-out is respected on every later demand", async () => {
  let attempts = 0;
  const sample = streetTraffic(makeCars(routes), async () => {
    attempts++;
  });
  for (const clock of [10, 100, 200]) {
    sample(street, { clock, vehicles: [] }, [], 1 / 12);
    await Promise.resolve();
  }
  assert.equal(attempts, 1);
});
