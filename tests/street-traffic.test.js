// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import {
  streetTraffic,
  trafficOpacity,
  trafficRadius,
} from "../application/street-traffic.js";
import { withRiders } from "../domain/street.js";
import { trafficRange } from "../application/street-frame.js";
import { trafficStep } from "../infrastructure/traffic-step.js";
import { ahead } from "../traffic-ahead.js";
import { makeCars, packPath } from "../simulation/traffic-routes.js";
import {
  createTrafficSolver,
  clearance,
} from "../simulation/traffic-motion.js";
const advanceTraffic = createTrafficSolver();

const routes = [[2, [0, 0, 5000, 0]]];
const street = { x: 250, z: 0, range: 900 };

test("early prediction loads once but waits for the opening before spending its preview", async () => {
  const calls = [];
  const sample = streetTraffic(makeCars(routes), async () => {
    calls.push("load");
    return { prepare() { calls.push("prepare"); }, predict() {} };
  });
  sample.prime();
  sample.prime();
  await Promise.resolve();
  const edge = { ...street, range: trafficRange };
  sample(edge, { clock: 4, vehicles: [] }, [], undefined, false);
  sample(edge, { clock: 10, vehicles: [] }, [], undefined, false);
  assert.deepEqual(calls, ["load"]);
  sample(edge, { clock: 10.1, vehicles: [] }, [], undefined, true);
  assert.deepEqual(calls, ["load", "prepare"]);
});

test("the road and the draw borrow separate rider lists with no stale tail", () => {
  const road = [], draw = [];
  const walkers = Object.freeze([{ id: 1 }, { id: 2 }]);
  const bike = { id: 3 }, body = { id: 4 }, passenger = { id: 5 };
  assert.equal(withRiders(road, walkers, [bike]), road);
  assert.equal(withRiders(draw, walkers, [body], [passenger]), draw);
  assert.deepEqual(road, [...walkers, bike]);
  assert.deepEqual(draw, [...walkers, body, passenger]);
  assert.deepEqual(withRiders(draw, walkers, [], [passenger]), [...walkers, passenger]);
  assert.deepEqual(withRiders(road, undefined, [bike]), [bike]);
  assert.equal(withRiders(draw, walkers, undefined, []), walkers);
  assert.equal(withRiders(road, walkers, []), walkers);
  assert.deepEqual(draw, []);
  assert.deepEqual(road, []);
});

test("the first approach prepares the worker without exposing cars or consuming the first cut", async () => {
  const cars = makeCars(routes), calls = [];
  const sample = streetTraffic(cars, async () => ({
    prepare({ radius, level }) { calls.push(["prepare", radius, level]); },
    predict(frame) { calls.push(frame ? ["step", frame.cut] : ["pause"]); },
  }));
  const hour = { level: 1, taxis: 1 };
  let clock = 10;
  const visit = (range, ready) => sample({ ...street, range }, { clock: clock += .05, vehicles: [] }, [], hour, ready);
  assert.equal(visit(trafficRange), undefined);
  await Promise.resolve();
  assert.equal(visit(trafficRange, false), undefined);
  assert.deepEqual(calls.splice(0), [["pause"]]);
  assert.equal(visit(trafficRange), undefined);
  assert(cars.every(c => !c.shown && !c.alpha));
  assert(visit(street.range).length);
  assert.equal(visit(trafficRange), undefined);
  assert.deepEqual(calls, [["prepare", trafficRadius(trafficRange), 1], ["step", true], ["pause"]]);
});

test("the worker is asked at every height, and the page goes on alone for whoever walks", async () => {
  const cars = makeCars(routes), asked = [];
  let loads = 0;
  const sample = streetTraffic(cars, async () => {
    loads++;
    return { predict(frame) { asked.push(frame && { alone: frame.alone, cut: frame.cut }); return frame && !frame.alone ? [] : undefined; } };
  });
  const platform = { clock: 10, vehicles: [] }, hour = { level: 1, taxis: 1 };
  const walker = { px: 260, pz: 2, vx: 0, vz: 0 }, player = { ...walker, player: true };
  assert(sample({ ...street, range: 80 }, platform, [walker], hour).length > 0);
  await Promise.resolve();
  platform.clock += 0.05;
  assert.deepEqual(sample({ ...street, range: 80 }, platform, [walker], hour), []);
  assert(sample({ ...street, range: 80 }, platform, [walker, player], hour).length > 0);
  // Another moment of the day is a cut, and so is another place.
  sample({ ...street, range: 80 }, platform, [walker], { level: 0.2, taxis: 0.2 });
  sample({ ...street, x: 900, range: 80 }, platform, [walker], { level: 0.2, taxis: 0.2 });
  assert.equal(sample({ ...street, range: trafficRange }, platform, [], hour), undefined);
  assert.deepEqual(asked, [{ alone: false, cut: false }, { alone: true, cut: false }, { alone: false, cut: true }, { alone: false, cut: true }, undefined]);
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
  step.writeResult(state, [{ ...actors[0], id: cars.length }]);
  assert(!step.validResult(state));
  for (const patch of [{ speed: NaN }, { alpha: -0.1 }, { alpha: 1.1 }, { t: Infinity }, { t: -1 }, { waiting: -1 }]) {
    step.writeResult(state, [{ ...actors[0], ...patch }]);
    assert(!step.validResult(state), JSON.stringify(patch));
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
    const { predict } = ahead([routes], cars, { worker });
    worker.onmessage({ data: null });
    const frame = predict({
      x: 250,
      z: 0,
      radius: 930,
      now: 1,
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
    const predictor = ahead([routes], cars, { worker });
    const late = worker.onmessage;
    if (!startup) {
      t.mock.timers.tick(10000);
      worker.onmessage({ data: null });
      predictor.predict({
        x: 250,
        z: 0,
        radius: 930,
        now: 1,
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

test("prediction retries after startup failure only after a while", async () => {
  let attempts = 0;
  const sample = streetTraffic(makeCars(routes), async () => {
    attempts++;
    throw Error("module unavailable");
  });
  const run = (clock, range = 900) =>
    sample({ ...street, range }, { clock, vehicles: [] }, []);
  assert(run(10).length);
  await new Promise((resolve) => setImmediate(resolve));
  run(11);
  run(24);
  assert.equal(attempts, 1);
  run(27);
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
  const predictor = ahead([routes], cars, { worker });
  worker.onmessage({ data: null });
  const run = (now) =>
    predictor.predict({
      x: 250,
      z: 0,
      radius: 930,
      now,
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
    return ahead([routes], cars, { advance, worker });
  });
  const run = (clock) => sample(street, { clock, vehicles: [] }, []);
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
  trafficStep(cars).writeRequest(expected, [], 0, [], 250, 0, 930, true);
  assert.deepEqual(replacement.request.state, expected);
  replacement.onerror();
});

test("a deliberate prediction opt-out is respected on every later demand", async () => {
  let attempts = 0;
  const sample = streetTraffic(makeCars(routes), async () => {
    attempts++;
  });
  for (const clock of [10, 100, 200]) {
    sample(street, { clock, vehicles: [] }, []);
    await Promise.resolve();
  }
  assert.equal(attempts, 1);
});

test("route order and unrelated road additions cannot reseed existing lanes", () => {
  const east = [2, [0, 0, 5000, 0]];
  const south = [2, [0, 100, 0, 5000]];
  const west = [2, [5000, 0, 0, 0]];
  const lanes = [east, south, west];
  const cars = makeCars(lanes);
  assert.deepEqual(makeCars(lanes.toReversed()), cars);
  const ownLane = makeCars([east]);
  const same = cars.filter(
    (c) =>
      c.samples[0] === ownLane[0].samples[0] &&
      c.samples[1] === ownLane[0].samples[1],
  );
  const withoutSlot = ({ id, ...rest }) => rest;
  assert.deepEqual(same.map(withoutSlot), ownLane.map(withoutSlot));
  assert.deepEqual(
    cars.map((c) => c.id),
    cars.map((_, i) => i),
  );
});

function approach(id, dx, dz, priority, paint) {
  return {
    id,
    priority,
    paint,
    grade: 2,
    half: 2.45, body: { half: 2.45, width: 1.04 },
    t: 42,
    length: 100,
    speed: 8,
    alpha: 1,
    waiting: 0,
    samples: packPath(
      Array.from({ length: 51 }, (_, i) => ({
        x: (2 * i - 50) * dx,
        z: (2 * i - 50) * dz,
        dx,
        dz,
        speed: 8,
      })),
    ),
  };
}

test("equal-grade crossing priority survives paint changes and deterministic ties", () => {
  for (const paint of [0.2, 0.5, 0.8]) {
    for (const priority of [0.1, 0.5]) {
      const first = approach(0, 1, 0, priority, paint);
      const second = approach(1, 0, 1, 0.5, 0.5);
      advanceTraffic([first, second], {
        x: 0,
        z: 0,
        radius: 600,
        vehicles: [],
        now: 1,
        dt: 0.1,
      });
      assert(first.speed < 8);
      assert.equal(second.speed, 8);
    }
  }
});

test("camera edge fading cannot erase a driver's right of way", () => {
  function crossing(x) {
    const cars = [approach(0, 1, 0, 0.1, 0.2), approach(1, 0, 1, 0.5, 0.5)];
    const street = { x, z: 0, range: 100 };
    const radius = trafficRadius(street.range);
    const advance = createTrafficSolver();
    for (let i = 0; i < 8; i++) {
      advance(cars, { x, z: 0, radius, vehicles: [], now: i / 10, dt: 0.1 });
    }
    const opacity = trafficOpacity(cars[1], street, radius);
    return { cars, opacity };
  }
  const centre = crossing(0);
  const edge = crossing(595);
  assert.equal(centre.opacity, 1);
  assert(edge.opacity > 0 && edge.opacity < 0.25);
  assert.deepEqual(edge.cars, centre.cars);
  const hidden = crossing(605);
  assert.equal(hidden.opacity, 0);
  assert.deepEqual(hidden.cars, centre.cars);
});

test("late crossing conflicts brake before overlap and both drivers clear the junction", () => {
  for (const degrees of [45, 60, 90, 120, 135]) {
    const theta = (degrees * Math.PI) / 180;
    for (const dt of [0.1, 1 / 60]) {
      const first = approach(0, 1, 0, 0.1, 0.8);
      const second = approach(1, Math.cos(theta), Math.sin(theta), 0.5, 0.2);
      const advance = createTrafficSolver();
      for (let i = 0; i < 5 / dt; i++) {
        const cars = advance([first, second], {
          x: 0,
          z: 0,
          radius: 600,
          vehicles: [],
          now: i * dt,
          dt,
        });
        assert.equal(cars.length, 2);
        assert(first.alpha > 0.999 && second.alpha > 0.999);
        assert(
          clearance(first, second, second.x - first.x, second.z - first.z) > 0,
        );
      }
      assert(first.t > 50 && second.t > 50);
    }
  }
});

test("anti-gridlock restart cannot drive through a long occupied crossing", () => {
  const waiting = approach(0, 1, 0, 0.1, 0.8);
  const blocking = approach(1, 0, 1, 0.5, 0.2);
  blocking.t = 51;
  const advance = createTrafficSolver();
  blocking.speed = 0;
  // The driver crossing our path must wait for a pedestrian.
  const people = [{ px: 0, pz: 4.7 }];
  for (let i = 0; i < 100; i++) {
    advance([waiting, blocking], {
      x: 0,
      z: 0,
      radius: 600,
      vehicles: [],
      people,
      now: i / 10,
      dt: 0.1,
    });
    assert(blocking.alpha > 0.99 && blocking.speed === 0);
    assert(waiting.alpha > 0.99);
    assert(waiting.x < -waiting.half);
  }
  // Two soft starts, one after the other.
  for (let i = 100; i < 165; i++)
    advance([waiting, blocking], {
      x: 0,
      z: 0,
      radius: 600,
      vehicles: [],
      now: i / 10,
      dt: 0.1,
    });
  assert(waiting.x > waiting.half);
});

test("preparing records does not commit the preview and the first frame uses one fresh transit snapshot", (t) => {
  const cars = makeCars(routes), initial = structuredClone(cars), step = trafficStep(cars);
  let request;
  const worker = Object.assign(new EventTarget(), {
    postMessage(data, transfer) { request = structuredClone(data, { transfer }); },
    terminate() {},
  });
  const predictor = ahead([routes], cars, { worker });
  t.after(() => predictor.close());
  worker.onmessage({ data: null });
  const frame = { now: 10, dt: 0.05, x: 250, z: 0, radius: 930, vehicles: [] };
  const reply = id => {
    step.writeResult(request.state, [{ ...cars[id], t: 250, speed: 0, alpha: 1 }]);
    worker.onmessage({ data: request });
  };
  predictor.prepare(frame);
  reply(0);
  predictor.prepare({ ...frame, now: 10.1 });
  predictor.prepare({ ...frame, now: 10.31 });
  reply(1);
  predictor.prepare({ ...frame, now: 10.33 });
  assert.deepEqual(cars, initial);
  let reads = 0;
  const vehicles = { *[Symbol.iterator]() {
    reads++;
    yield { mode: "bus", angle: 90, speed: 0, x: 250, z: 0 };
  } };
  const shown = predictor.predict({ ...frame, now: 10.36, vehicles, cut: true });
  assert.equal(reads, 1);
  assert.equal(request.count, 1);
  assert.equal(cars[1].t, 250);
  assert.equal(cars[0].t, initial[0].t);
  assert.deepEqual(shown, []);
  reply(1);
  assert.deepEqual(predictor.predict({ ...frame, now: 10.41 }).map(c => c.id), [1]);
  assert.equal(request.count, 0);
});
