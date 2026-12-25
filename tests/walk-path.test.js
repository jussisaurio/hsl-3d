// One of the quick checks: npm run test:contracts
import { test } from "node:test";
import assert from "node:assert/strict";
import { createFootRouter } from "../infrastructure/foot-router.js";
import { createWalkPaths } from "../application/walk-path.js";

const path = [
  [0, 0, 0],
  [40, 0, 0],
];
function fixture({ failure, obstruction = () => undefined } = {}) {
  const sources = [],
    timers = new Set(),
    events = [];
  const router = createFootRouter({
    spawn() {
      if (failure === "constructor") {
        failure = undefined;
        throw Error("offline");
      }
      const source = Object.assign(new EventTarget(), {
        stopped: 0,
        terminate() {
          this.stopped++;
        },
        postMessage(query) {
          this.query = structuredClone(query);
          if (failure === "post") {
            failure = undefined;
            throw Error("clone");
          }
        },
        reply(data = { path }) {
          this.onmessage({ data: { id: this.query.id, ...data } });
        },
      });
      sources.push(source);
      return source;
    },
    schedule(call) {
      timers.add(call);
      return call;
    },
    unschedule(call) {
      timers.delete(call);
    },
  });
  const guide = createWalkPaths({
    router,
    obstruction,
    draw() {
      events.push("draw");
      return {
        advance: (value) => events.push(value),
        dispose: () => events.push("dispose"),
      };
    },
  });
  return {
    router,
    sources,
    timers,
    events,
    guide,
    start: () =>
      guide.begin({ x: 40, z: 0 }, 0, 0, (text) => events.push(text)),
    expire() {
      assert.equal(timers.size, 1);
      [...timers][0]();
    },
  };
}

test("worker faults and deadlines release the failed source and allow immediate retry", async () => {
  for (const failure of [
    "constructor",
    "post",
    "error",
    "messageerror",
    "timeout",
    "sheet",
  ]) {
    const f = fixture({ failure });
    const pending = f.router.route({});
    const first = f.sources[0];
    if (failure === "error") first.onerror();
    if (failure === "messageerror") first.dispatchEvent(new Event("messageerror"));
    if (failure === "timeout") f.expire();
    if (failure === "sheet") first.reply({ failed: true });
    await assert.rejects(pending);
    assert.equal(f.timers.size, 0);
    if (first) assert.equal(first.stopped, 1);
    const retry = f.router.route({});
    const second = f.sources.at(-1);
    assert.notEqual(first, second);
    second.reply();
    assert.deepEqual(await retry, path);
    f.expire();
    assert.equal(second.stopped, 1);
    assert.equal(f.timers.size, 0);
  }
});

test("replacing a path ignores stale events and moves the first marker to the latest player position", async () => {
  const f = fixture();
  const old = f.start();
  const first = f.sources[0];
  const late = first.onmessage,
    error = first.onerror,
    timeout = [...f.timers][0];
  const trip = f.start();
  assert.equal(first.stopped, 1);
  old.close();
  const current = f.sources[1];
  error();
  timeout();
  late({ data: { id: current.query.id, path } });
  current.onmessage({ data: { id: first.query.id, path } });
  trip.update(12, 0);
  await Promise.resolve();
  assert.deepEqual(f.events, []);
  current.reply();
  await Promise.resolve();
  assert.deepEqual(f.events, ["draw", 12]);
  assert.equal(trip.distance, 28);
  trip.update(9, 0);
  trip.update(38, 0);
  trip.update(39, 0);
  f.guide.close();
  assert.deepEqual(f.events, ["draw", 12, 9, "dispose", "At stop"]);
  assert.equal(current.stopped, 1);
  assert.equal(f.timers.size, 0);
});

test("arriving or leaving the route before the first reply draws no stale mesh", async () => {
  for (const [x, z, reason] of [
    [39, 0, "At stop"],
    [10, 20, "Left path"],
  ]) {
    const f = fixture();
    const trip = f.start();
    trip.update(x, z);
    f.sources[0].reply();
    await Promise.resolve();
    assert.deepEqual(f.events, [reason]);
    f.guide.close();
  }
});

test("obstruction retries share one worker and stop at the detour limit", async () => {
  const f = fixture({ obstruction: () => [15, 0] });
  f.start();
  for (let n = 0; n <= 4; n++) {
    assert.equal(f.sources.length, 1);
    assert.equal(f.sources[0].query.avoid.length, n);
    f.sources[0].reply();
    await Promise.resolve();
  }
  assert.deepEqual(f.events, ["No clear path"]);
  f.start();
  f.guide.close();
  await Promise.resolve();
  assert.equal(f.sources.length, 1);
  assert.equal(f.sources[0].stopped, 1);
  assert.deepEqual(f.events, ["No clear path"]);
  assert.equal(f.timers.size, 0);
});
