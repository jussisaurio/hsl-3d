import test from "node:test";
import assert from "node:assert/strict";
import { Scene, Mesh } from "three";
import { navigationWarmup } from "../presentation/navigation-warmup.js";
import { createPhotoWarmup } from "../pages-client.js";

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
    extensions: { has: () => true },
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
    photos: () => calls.push("photo"),
    stops: () => false,
    signals: { warm() {} },
    atlas: { prepared: false, warm: () => calls.push("atlas") },
    ...options,
  });
  function step(ms = 10) {
    assert.equal(queue.size, 1);
    const [[key, job]] = queue;
    queue.delete(key);
    job({ timeRemaining: () => ms });
  }
  return { warm, queue, step, state, renderer, calls, scene, panes };
}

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

test("photo preparation validates the view and connection across import and index loading", async () => {
  const sent = [];
  const client = {
    onLine: true,
    connection: {},
    serviceWorker: { controller: { postMessage: (m) => sent.push(m) } },
  };
  const module = Promise.withResolvers(),
    index = Promise.withResolvers();
  let prepared = 0,
    current = true,
    indexed = false;
  const prepareGround = async (x, z) => {
    assert.deepEqual([x, z], [1, -1]);
    prepared++;
    await index.promise;
    indexed = true;
  };
  const photos = createPhotoWarmup({
    client,
    base: "/map/",
    load: () => module.promise,
    resolve: (path) => (indexed ? "/map/data/" + path.slice(1) : path),
  });
  const run = () => photos(1300, -300, 1300, () => current);
  await run();
  const stale = run();
  current = false;
  module.resolve({ prepareGround });
  await stale;
  assert.equal(prepared, 0);
  current = true;
  const late = run();
  await Promise.resolve();
  assert.equal(prepared, 1);
  client.connection.saveData = true;
  index.resolve();
  await late;
  assert.deepEqual(sent, []);
  client.connection.saveData = false;
  await run();
  await run();
  await run();
  assert.equal(sent.length, 2);
  assert.notEqual(sent[0].url, sent[1].url);
  assert(
    sent.every(
      (m) => m.type === "warm-photo" && m.url.startsWith("/map/data/"),
    ),
  );
});
