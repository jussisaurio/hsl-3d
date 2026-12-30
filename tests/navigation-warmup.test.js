// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { Scene, Mesh } from "three";
import { navigationWarmup } from "../presentation/navigation-warmup.js";

function fixture(options = {}) {
  const queue = new Map(),
    calls = [],
    scene = new Scene(),
    panes = new Mesh();
  let next = 0,
    target = null;
  const host = {
    requestIdleCallback(callback) {
      queue.set(next, callback);
      return next++;
    },
    cancelIdleCallback(key) {
      queue.delete(key);
    },
  };
  const renderer = {
    properties: new Map(),
    sceneSamples: 2,
    getRenderTarget: () => target,
    setRenderTarget: (value) => (target = value),
    compileAsync(object) {
      calls.push(object);
      return Promise.resolve();
    },
  };
  const state = {
    x: 1,
    z: 2,
    distance: 1200,
    now: 6000,
    quality: 1,
    active: true,
  };
  const warm = navigationWarmup({
    host,
    scene,
    renderer,
    camera: {},
    allowed: () => state.active,
    view: () => state,
    compact: false,
    stationReady: () => true,
    saveData: () => false,
    template: () => panes,
    cabins: () => calls.push("cabins"),
    field: () => calls.push("field"),
    stops: () => false,
    signals: { warm() {} },
    atlas: { prepared: false, warm: () => calls.push("atlas") },
    ...options,
  });
  function step(ms = 10, didTimeout = false) {
    assert.equal(queue.size, 1);
    const [[key, job]] = queue;
    queue.delete(key);
    job({ didTimeout, timeRemaining: () => ms });
  }
  return { warm, queue, step, state, renderer, calls, scene, panes };
}

test("the scan waits until the window program has arrived", () => {
  let panes;
  const { warm, queue, step, calls, state } = fixture({ template: () => panes });
  const settle = () => { for (let i = 0; i < 40 && queue.size; i++) step(); };
  warm.sample(state.now);
  settle();
  assert(!calls.some((call) => call?.isMesh));
  panes = new Mesh();
  warm.sample(state.now);
  settle();
  assert.equal(calls.filter((call) => call === panes).length, 1);
});

test("duplicate offers coalesce and cancelled callbacks cannot consume a new view's work", () => {
  const { warm, queue, step, calls, state } = fixture();
  warm.start();
  warm.start();
  const stale = queue.get(0);
  assert.equal(queue.size, 1);
  warm.cancel();
  assert.equal(queue.size, 0);
  warm.start();
  stale({ timeRemaining: () => 10 });
  step(1);
  assert.deepEqual(calls, []);
  step();
  assert.deepEqual(calls, ["cabins"]);
  warm.sample(6000, 12, 12);
  warm.sample(6000, 12, 12);
  state.active = false;
  step();
  assert.equal(queue.size, 0);
  assert.deepEqual(calls, ["cabins"]);
});

test("cancelled scene scans release targets before link completion and skip retired geometry", async () => {
  const { warm, queue, step, scene, renderer, panes, calls } = fixture();
  const old = new Mesh();
  scene.add(old);
  const link = Promise.withResolvers();
  let disposed = 0,
    uniforms = 0;
  renderer.compileAsync = (object) => {
    calls.push(object);
    renderer.getRenderTarget().addEventListener("dispose", () => disposed++);
    renderer.properties.set(object.material, {
      currentProgram: {
        getUniforms() {
          uniforms++;
        },
      },
    });
    return link.promise;
  };
  warm.sample(3000, 12, 12);
  step(); // overview
  step(); // scan
  step(); // cabins
  step(); // window template
  assert.deepEqual(calls, ["field", "cabins", panes]);
  assert.equal(renderer.getRenderTarget(), null);
  assert.equal(disposed, 1);
  warm.cancel();
  link.resolve();
  await link.promise;
  assert.equal(uniforms, 0);
  assert.equal(queue.size, 0);
  warm.sample(3000, 12, 12);
  step();
  step();
  scene.remove(old);
  while (queue.size) step();
  assert(!calls.includes(old));
});

test("a late stop link cannot draw into a later session", async () => {
  const object = new Mesh();
  object.visible = false;
  const { warm, scene, renderer, step, queue } = fixture({
    stops: () => object,
  });
  scene.add(object);
  const pending = Promise.withResolvers();
  renderer.compileAsync = () => pending.promise;
  warm.sample(3000, 12, 12);
  step();
  warm.cancel();
  pending.resolve();
  await pending.promise;
  assert.equal(queue.size, 0);
});

test("worker-delivered batches use separate idle turns and recover from synchronous link failure", () => {
  const { warm, queue, step, renderer, scene } = fixture();
  const a = new Mesh(),
    b = new Mesh();
  scene.add(a, b);
  const seen = [];
  renderer.compileAsync = (mesh) => {
    seen.push(mesh);
    if (mesh === a) throw Error("context lost");
    return Promise.resolve();
  };
  warm.crowd([a, b]);
  step();
  assert.deepEqual(seen, [a]);
  assert.equal(renderer.getRenderTarget(), null);
  step();
  assert.deepEqual(seen, [a, b]);
  assert.equal(queue.size, 0);
});

test("a phone gets the inside of the vehicle it offers, and no other", () => {
  let mode;
  const { warm, state, calls, queue } = fixture({ compact: true, offered: () => mode, expect: (one) => calls.push("inside of a " + one), atlas: { prepared: true } });
  const insides = () => calls.filter((call) => /cabins|inside/.test(call));
  warm.start();
  warm.sample(6000);
  warm.sample(9000);
  assert.deepEqual(insides(), [], "nothing is offered");
  mode = "tram";
  warm.sample(10000);
  mode = "bus";
  warm.sample(10900);
  warm.sample(11800);
  assert.deepEqual(insides(), [], "the offer has not stood for a second");
  state.active = false;
  warm.sample(12000);
  state.active = true;
  warm.sample(12100);
  assert.deepEqual(insides(), [], "the map has just moved");
  warm.sample(13200);
  assert.deepEqual(insides(), ["inside of a bus"]);
  while (queue.size) { const [[key, job]] = queue; queue.delete(key); job({ timeRemaining: () => 10 }); }
  assert(!calls.includes("cabins"));
});

test("a failed signal upload leaves the other idle jobs available", t => {
  const failure = Error("device lost");
  const warn = t.mock.method(console, "warn", () => {});
  const { warm, renderer, step, calls } = fixture({
    signals: { prepare: (x, z, send) => send(new Mesh()) },
  });
  renderer.getRenderTarget = () => { throw failure; };
  warm.beforeReveal({ covered: () => true, company: () => calls.push("company"), shelters() {} });
  step();
  assert.equal(warn.mock.calls[0].arguments[1], failure);
  step();
  assert.deepEqual(calls, ["company"]);
  warm.cancel();
});

test("street preparation borrows separate idle turns only while the title covers the city", async () => {
  const { warm, state, step, calls, queue } = fixture({
    signals: { prepare: (x, z) => calls.push(["lights", x, z]) },
  });
  const ready = Promise.withResolvers();
  let covered = true;
  const jobs = {
    covered: () => covered, sheltersReady: ready.promise,
    shelters: (x, z) => calls.push(["shelters", x, z]),
    company: () => calls.push(["company"]),
  };
  warm.beforeReveal(jobs);
  step(0);
  step(3);
  step(10, true);
  assert.deepEqual(calls, []);
  state.x = 40;
  step();
  assert.deepEqual(calls, [["lights", 40, 2]]);
  step();
  assert.deepEqual(calls[1], ["company"]);
  assert.equal(queue.size, 0);
  ready.resolve();
  await ready.promise;
  state.z = 5;
  step();
  assert.deepEqual(calls[2], ["shelters", 40, 5]);
  assert.equal(queue.size, 0);
  warm.beforeReveal(jobs);
  await Promise.resolve();
  covered = false;
  while (queue.size) step();
  assert.equal(calls.length, 3, "no work spills into the first visible frame");
  warm.beforeReveal(jobs);
  await Promise.resolve();
  assert.equal(queue.size, 0);
});

test("a camera cut cancels the idle queue and a late shelter continuation", async () => {
  const { warm, queue } = fixture({ signals: { prepare: assert.fail } });
  const ready = Promise.withResolvers();
  warm.beforeReveal({ covered: () => true, sheltersReady: ready.promise, company: assert.fail, shelters: assert.fail });
  warm.cancel();
  ready.resolve();
  await ready.promise;
  assert.equal(queue.size, 0);
});

test("a data-saving visit skips the optional crowd download", async () => {
  const { warm, queue, calls, step } = fixture({
    signals: { prepare: () => calls.push("signals") }, saveData: () => true,
  });
  warm.beforeReveal({ covered: () => true, company: assert.fail, shelters: () => calls.push("shelters") });
  await Promise.resolve();
  while (queue.size) step();
  assert.deepEqual(calls, ["signals", "shelters"]);
});
