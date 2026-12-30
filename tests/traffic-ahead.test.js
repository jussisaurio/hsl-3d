// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { trafficRoutes } from "../tools/traffic-files.js";
import { makeCars, placeOn, samplePose } from "../simulation/traffic-routes.js";
import { ahead } from "../traffic-ahead.js";
import { trafficStep } from "../infrastructure/traffic-step.js";
import { bodyGap, createTrafficSolver } from "../simulation/traffic-motion.js";

const routes = trafficRoutes();
const buses = [{ mode: "bus", x: 130, z: 443, speed: 0, angle: 88 }, { mode: "tram", x: 295, z: 420, speed: 0, angle: 180 }];

test("prediction keeps draw order when cars fade out and later return", (t) => {
  const cars = makeCars(routes.slice(0, 10)).slice(0, 4), step = trafficStep(cars);
  let request;
  const worker = Object.assign(new EventTarget(), {
    postMessage(data) { request = data; }, terminate() {},
  });
  const predictor = ahead([], cars, {
    worker,
    advance(_, frame, shown) {
      for (const id of [1, 3]) {
        cars[id].alpha = 1;
        shown.push(cars[id]);
      }
    },
  });
  t.after(() => predictor.close());
  worker.onmessage({ data: null });
  let now = 1;
  function draw(ids) {
    if (ids) {
      step.writeResult(request.state, ids.map(id => ({ ...cars[id], alpha: 1 })));
      worker.onmessage({ data: request });
    }
    now += 0.05;
    return predictor.predict({ now, dt: 0.05, x: 0, z: 0, radius: 600, vehicles: [] }).map(car => car.id);
  }
  assert.deepEqual(draw(), [1, 3]);
  assert.deepEqual(draw([0, 1, 2]), [1, 0, 2]);
  assert.deepEqual(draw([0, 2]), [0, 2]);
  assert.deepEqual(draw([0, 2]), [0, 2]);
  assert.deepEqual(draw([0, 1, 2, 3]), [0, 2, 1, 3]);
});

// The real worker with real transfers. An answer arrives `late` seconds after it was asked for.
async function pair(cars, late) {
  let reply;
  globalThis.self = { postMessage: (data, transfer) => { reply = structuredClone(data, { transfer }); } };
  await import(`../traffic-ahead.worker.js?${Math.random()}`);
  const serve = globalThis.self.onmessage, post = [], log = [];
  let clock = 0;
  delete globalThis.self;
  const worker = Object.assign(new EventTarget(), {
    postMessage(data, transfer) {
      const got = structuredClone(data, { transfer });
      if (got.state) log.push(got);
      globalThis.self = { postMessage: (data, transfer) => { reply = structuredClone(data, { transfer }); } };
      serve({ data: got });
      delete globalThis.self;
      post.push([clock + (typeof late === "function" ? late(log.length) : late), reply]);
    },
    terminate() {},
  });
  const predictor = ahead([routes], cars, { worker });
  worker.onmessage({ data: post.shift()[1] });
  return {
    predictor, log, worker,
    at(now) { clock = now; while (post.length && post[0][0] <= now) worker.onmessage?.({ data: post.shift()[1] }); },
  };
}

test("the first approach can use a fresh worker step without advancing the page early", async (t) => {
  const cars = makeCars(routes, false), { predictor, log, at } = await pair(cars, .03);
  t.after(() => predictor.close());
  const frame = { x: 185, z: 515, radius: 930, now: 10, dt: 1 / 60, vehicles: buses, level: .4, taxis: .5 };
  at(10);
  predictor.prepare(frame);
  assert.equal(log.length, 1);
  assert(log[0].cut && log[0].reset);
  at(10.04);
  assert(cars.every(c => !c.shown && !c.alpha));
  const visible = predictor.predict({ ...frame, now: 10.04, cut: true });
  assert(visible.length);
  assert(visible.every(c => c.rank < (c.taxi ? frame.taxis : frame.level)));
  assert(visible.every(c => c.alpha <= 2 * frame.dt + 1e-6));
  assert(!log.at(-1).reset);
});

test("the first pinch may shift focus inside the preview without widening later requests", async t => {
  const cars = makeCars(routes, false), { predictor, log, at } = await pair(cars, .03);
  t.after(() => predictor.close());
  const frame = { x: 185, z: 515, radius: 930, now: 10, dt: 1 / 60, vehicles: buses };
  at(10);
  predictor.prepare(frame);
  assert(log[0].radius > frame.radius);
  at(10.04);
  const shown = predictor.predict({ ...frame, x: 249, z: 467, now: 10.04, cut: true });
  assert(shown.length);
  assert.equal(log.at(-1).radius, frame.radius);
  assert.equal(log.at(-1).reset, false);
});

test("an early zoom, a walk, a stale answer or a camera cut keeps the local first step", async () => {
  for (const change of [{ now: 10.01 }, { alone: true }, { now: 11 }, { x: 2500 }, { level: .3 }]) {
    const cars = makeCars(routes, false), { predictor, at } = await pair(cars, .03);
    try {
      const frame = { x: 185, z: 515, radius: 930, now: 10, dt: 1 / 60, vehicles: buses };
      at(10);
      predictor.prepare(frame);
      at(change.now ?? 10.05);
      assert.equal(predictor.predict({ ...frame, now: 10.05, cut: true, ...change }), undefined);
      assert(cars.every(c => !c.shown && !c.alpha));
    } finally { predictor.close(); }
  }
});

function ride(cars, solve, pictures, look = () => {}) {
  let now = 0, solid = 0, inside = 0;
  const was = new Map();
  for (let i = 0; i < pictures.length; i++) {
    const dt = pictures[i];
    now += dt;
    const shown = solve({ x: 185 + i * 0.05, z: 515, radius: 600, now, dt, vehicles: buses, level: 1, taxis: 1 });
    const seen = new Map();
    for (const c of shown) {
      seen.set(c, [c.t, c.speed]);
      if (!was.has(c)) continue;
      const [before, speed] = was.get(c), step = (c.t - before + c.length) % c.length, most = Math.max(speed, c.speed) * dt;
      // No faster than it drives, whenever the answer comes. A third of a
      // metre is for the solver, which stops a car or sets a stuck one going at once.
      assert(step < most * 1.1 + 0.35, `car ${c.id} went ${step.toFixed(2)} m instead of ${most.toFixed(2)} in ${dt} s, picture ${i}`);
    }
    was.clear();
    for (const [c, seenAt] of seen) was.set(c, seenAt);
    if (i % 10 === 0) for (const a of shown) for (const b of shown) {
      if (a.id >= b.id || a.alpha < 0.9 || b.alpha < 0.9 || Math.abs(a.x - b.x) > 6 || Math.abs(a.z - b.z) > 6 || a.bridges?.length || b.bridges?.length) continue;
      solid++;
      if (bodyGap(a, b, b.x - a.x, b.z - a.z) < -0.15) inside++;
    }
    look({ i, now, shown });
  }
  return { solid, inside };
}

test("cars roll on evenly between twenty answers a second, at any rate of pictures", async () => {
  for (const [name, dt, late] of [["60 a second", () => 1 / 60, 0.012], ["30 a second", () => 1 / 30, 0.03], ["uneven", (i) => [0.016, 0.05, 0.016, 0.12, 0.033][i % 5], (n) => (n % 7 ? 0.02 : 0.11)], ["late answers", () => 1 / 60, (n) => (n % 5 ? 0.02 : 0.25)]]) {
    const cars = makeCars(routes, false), { predictor, log, at } = await pair(cars, late);
    const pictures = Array.from({ length: 450 }, (_, i) => dt(i)), time = pictures.reduce((a, b) => a + b);
    let most = 0;
    const own = ride(cars, (frame) => { at(frame.now); const list = predictor.predict(frame); assert(list, "the page had to solve a picture: " + name); most = Math.max(most, list.length); return list; }, pictures);
    assert(most > 20);
    assert.equal(log.filter((r) => r.reset).length, 1, name);
    assert(log.length <= time * 20 + 2, `${log.length} steps in ${time.toFixed(1)} s`);
    const reference = makeCars(routes, false), advance = createTrafficSolver(), shown = [];
    const page = ride(reference, (frame) => advance(reference, frame, shown), pictures);
    assert(own.inside <= page.inside + own.solid * 0.01, `${name}: ${own.inside} of ${own.solid} pairs inside each other, solved by the page ${page.inside} of ${page.solid}`);
  }
});

test("a car stops for somebody who stands in its lane", async () => {
  const cars = makeCars(routes, false), { predictor, at } = await pair(cars, 0.03);
  const frame = { x: 185, z: 515, radius: 600, dt: 1 / 60, vehicles: [], level: 1, taxis: 1 };
  let now = 1, target, person;
  const next = (people) => { now += 1 / 60; at(now); return predictor.predict({ ...frame, now, people }); };
  for (let i = 0; i < 120; i++) next();
  target = next().find((c) => c.speed > 6 && c.alpha === 1 && c.t + 40 < c.length && !c.bridges?.length);
  assert(target);
  const spot = {};
  placeOn(target, 28, spot);
  person = { px: spot.x, pz: spot.z, vx: 0, vz: 0 };
  let closest = Infinity;
  for (let i = 0; i < 400; i++) {
    next([person]);
    if (target.shown) closest = Math.min(closest, Math.hypot(target.x - person.px, target.z - person.pz));
  }
  assert(target.shown && target.speed < 0.5, "it does not stand");
  assert(closest > target.half && closest < 8, `it came as near as ${closest.toFixed(2)} m`);
});

test("a bus that is suddenly there hides the car in the same picture", async () => {
  const cars = makeCars(routes, false), { predictor, at } = await pair(cars, 0.03);
  const frame = { x: 185, z: 515, radius: 600, dt: 1 / 60, vehicles: [], level: 1, taxis: 1 };
  let now = 1, shown;
  for (let i = 0; i < 120; i++) { now += 1 / 60; at(now); shown = predictor.predict({ ...frame, now }); }
  const car = shown.find((c) => c.alpha > 0.8);
  now += 1 / 60;
  const moved = predictor.predict({ ...frame, now, vehicles: [{ mode: "tram", x: car.x, z: car.z, angle: 0, speed: 0 }] });
  assert(!moved.includes(car));
  assert(!car.shown);
});

test("the page takes over where the cars are seen, and gives them back", async () => {
  const cars = makeCars(routes, false), { predictor, log, at } = await pair(cars, 0.03), advance = createTrafficSolver();
  const frame = { x: 185, z: 515, radius: 600, dt: 1 / 60, vehicles: [], level: 0.6, taxis: 0.6 };
  let now = 1, shown;
  const next = (more) => { now += 1 / 60; at(now); return predictor.predict({ ...frame, now, ...more }); };
  for (let i = 0; i < 200; i++) shown = next();
  for (const more of [{ alone: true }, { cut: true }]) {
    const seen = new Map(shown.map((c) => [c, c.t])), resets = log.filter((r) => r.reset).length;
    assert.equal(next(more), undefined);
    const loose = cars.filter((c) => !seen.has(c) && !c.away && samplePose(c, frame.x, frame.z, 600 ** 2));
    assert.deepEqual(loose.map((c) => c.id), [], "cars that nobody saw would appear in the middle of a street");
    const own = advance(cars, { ...frame, now }, []);
    if (more.alone) {
      for (const c of own) if (seen.has(c)) assert((c.t - seen.get(c) + c.length) % c.length < 0.5);
    }
    for (let i = 0; i < 60; i++) shown = next() ?? advance(cars, { ...frame, now }, []);
    assert.equal(log.filter((r) => r.reset).length, resets + 1, "the worker starts again from the page");
  }
  // A pause, for example a hidden tab: nothing is made up for it.
  now += 20;
  assert.equal(next(), undefined);
  assert(next());
});

test("a dead worker leaves the cars where they are", async () => {
  const cars = makeCars(routes, false), { predictor, worker, at } = await pair(cars, 0.03);
  const frame = { x: 185, z: 515, radius: 600, dt: 1 / 60, vehicles: [], level: 1, taxis: 1 };
  let now = 1, shown;
  for (let i = 0; i < 60; i++) { now += 1 / 60; at(now); shown = [...predictor.predict({ ...frame, now })]; }
  const before = shown.map((c) => [c.id, c.t, c.alpha]);
  worker.onerror();
  assert(predictor.failed);
  assert.equal(worker.onmessage, null);
  assert.equal(predictor.predict({ ...frame, now: now + 1 / 60 }), undefined);
  assert.deepEqual(shown.map((c) => [c.id, c.t, c.alpha]), before);
});
