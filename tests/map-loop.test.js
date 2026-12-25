// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { mountMapLoop } from "../presentation/map-loop.js";

function fixture(hidden = false) {
  const page = Object.assign(new EventTarget(), { hidden });
  const queued = new Map(),
    frames = [],
    events = [],
    ticks = [];
  let id = 0,
    late = false,
    ready = true;
  const host = Object.assign(new EventTarget(), {
    requestAnimationFrame(fn) {
      assert.equal(fn[Symbol.for("hsl.mapFrame")], true);
      queued.set(id, fn);
      return id++;
    },
    cancelAnimationFrame(key) {
      queued.delete(key);
    },
  });
  const loop = mountMapLoop({
    host,
    page,
    clock: { ready: () => ready },
    budget: { tick: (...args) => ticks.push(args) },
    targetRate: () => 60,
    held: () => late,
    render: (...args) => frames.push(args),
    idle: () => events.push("idle"),
    pause: () => events.push("pause"),
    resume: () => events.push("resume"),
  });
  return {
    loop,
    frames,
    events,
    queued,
    ticks,
    start() {
      loop.start(() => events.push("first"));
    },
    step(now, draw = true) {
      assert.equal(queued.size, 1);
      const [[key, tick]] = queued;
      queued.delete(key);
      ready = draw;
      tick(now);
    },
    card(value) {
      late = value;
    },
    hide(value) {
      page.hidden = value;
      page.dispatchEvent(new Event("visibilitychange"));
    },
    freeze() {
      page.dispatchEvent(new Event("freeze"));
    },
    thaw() {
      page.dispatchEvent(new Event("resume"));
    },
    away() {
      host.dispatchEvent(new Event("pagehide"));
    },
    back() {
      host.dispatchEvent(new Event("pageshow"));
    },
  };
}

test("launch waits for visibility and the first rendered frame even if the first tick is idle", () => {
  const f = fixture(true);
  f.start();
  f.start();
  assert.equal(f.queued.size, 0);
  f.hide(false);
  f.step(5000, false);
  assert.deepEqual(f.events, ["pause", "resume", "idle"]);
  f.step(5020);
  f.step(5030, false);
  f.step(5040);
  assert.deepEqual(f.frames, [
    [5020, 0, 60, undefined],
    [5040, 20, 60, undefined],
  ]);
  assert.deepEqual(f.events, ["pause", "resume", "idle", "first", "idle"]);
  assert.deepEqual(f.ticks, [
    [5000, true],
    [5020, false],
    [5030, true],
    [5040, false],
  ]);
});

test("a suspended camera cannot integrate hidden time or count it as dropped frames", () => {
  const f = fixture();
  f.start();
  for (let i = 0; i < 62; i++) f.step((i * 1000) / 60);
  assert.equal(f.frames.at(-1)[3], 60);
  f.freeze();
  f.away();
  f.hide(true);
  f.thaw();
  f.back();
  assert.equal(f.queued.size, 0);
  f.hide(false);
  f.back();
  f.step(181000);
  f.step(181020);
  assert.deepEqual(f.frames.slice(-2), [
    [181000, 0, 60, undefined],
    [181020, 20, 60, undefined],
  ]);
  assert.deepEqual(f.events, ["first", "pause", "resume"]);
});

test("cancellation works for request zero and disposal detaches activity listeners", () => {
  const f = fixture();
  f.start();
  f.away();
  assert.equal(f.queued.size, 0);
  f.back();
  f.loop.dispose();
  f.hide(true);
  f.hide(false);
  f.start();
  assert.equal(f.queued.size, 0);
  assert.deepEqual(f.events, ["pause", "resume"]);
});

test("a card that is behind gets no new picture, and the next one covers the time", () => {
  const f = fixture();
  f.start();
  f.step(100);
  f.card(true);
  f.step(116);
  f.step(133);
  f.card(false);
  f.step(150);
  assert.deepEqual(f.frames.map(([now, elapsed]) => [now, elapsed]), [[100, 0], [150, 50]]);
  assert.deepEqual(f.ticks.map(([, idle]) => idle), [false, true, true, false]);
});
