// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { stopLabelCache } from "../presentation/stop-label-cache.js";

function fixture(small = false) {
  const jobs = new Map(),
    paints = [],
    calls = [];
  let id = 0;
  const rows = Array.from({ length: 160 }, (_, i) => ({
    code: String(i),
    name: "Platform",
    mode: "bus",
    lines: "7",
    x: i,
    z: 0,
    rank: i,
  }));
  rows.push({ ...rows[0], x: 6000, code: "other" });
  const registry = {
    count: rows.length,
    revision: 0,
    candidates(...args) {
      calls.push(args);
      return rows;
    },
  };
  const state = { now: 1, idle: true };
  const cache = stopLabelCache({
    registry,
    compact: () => small,
    available: () => true,
    idle: () => state.idle,
    now: () => state.now,
    host: {
      requestIdleCallback(fn) {
        jobs.set(id, fn);
        return id++;
      },
      cancelIdleCallback(key) {
        jobs.delete(key);
      },
    },
    paint(batch, signal) {
      const deferred = Promise.withResolvers();
      paints.push({
        batch,
        signal,
        finish: () =>
          deferred.resolve({
            layers: batch.map((r) => [r.code, r.name]),
            palette: [],
          }),
        fail: deferred.reject,
      });
      return deferred.promise;
    },
  });
  function step() {
    assert.equal(jobs.size, 1);
    const [[key, fn]] = jobs;
    jobs.delete(key);
    return fn();
  }
  return { cache, rows, state, jobs, paints, calls, registry, step };
}

test("late labels cannot evict a new neighbourhood, even after a worker ignores abort", async () => {
  const { cache, rows, jobs, paints, step } = fixture(true);
  cache.prepare(0, 0, 1100);
  assert.equal(jobs.size, 0);
  cache.prepare(0, 0, 1100, true);
  const old = step();
  assert.equal(paints[0].batch.length, 128);
  cache.prepare(6000, 0, 20);
  assert(paints[0].signal.aborted);
  const next = step();
  paints[1].finish();
  await next;
  paints[0].finish();
  await old;
  assert(cache.get(rows.at(-1)));
  assert(!cache.get(rows[0]));
  cache.prepare(6001, 0, 20);
  assert.equal(jobs.size, 0);
});

test("register revisions and label content govern cache hits even with an unchanged pole count", async () => {
  const { cache, rows, paints, step, registry, calls } = fixture();
  cache.prepare(10, 20, 900);
  let work = step();
  assert.deepEqual(calls[0].slice(0, 2), [0, 0]);
  assert.equal(calls[0].length, 3);
  registry.revision++;
  paints[0].finish();
  await work;
  assert(!cache.get(rows[0]));
  cache.prepare(10, 20, 900);
  work = step();
  paints[1].finish();
  await work;
  assert(cache.get(rows[0]));
  rows[0].name = "New platform";
  registry.revision++;
  assert(!cache.get(rows[0]));
  cache.prepare(10, 20, 900);
  work = step();
  assert.deepEqual(paints[2].batch, [rows[0]]);
  paints[2].finish();
  await work;
  assert.equal(cache.get(rows[0]).layer, "New platform");
});

test("cancel pending idle turns and retry transient failures after a cooldown", async () => {
  const { cache, jobs, paints, step, state, rows } = fixture();
  cache.prepare(0, 0, 20);
  const stale = jobs.get(0);
  cache.cancel();
  cache.prepare(0, 0, 20);
  await stale();
  assert.equal(paints.length, 0);
  const first = step();
  paints[0].fail(Error("worker failed"));
  await first;
  cache.prepare(0, 0, 20);
  assert.equal(jobs.size, 0);
  state.now += 15000;
  cache.prepare(0, 0, 20);
  const retry = step();
  paints[1].finish();
  await retry;
  assert(cache.get(rows[0]));
  cache.prepare(6000, 0, 20);
  const late = step();
  cache.prepare(6000, 0, 2500);
  assert(paints[2].signal.aborted);
  paints[2].finish();
  await late;
  assert(!cache.get(rows.at(-1)));
});
