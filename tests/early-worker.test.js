import test from "node:test";
import assert from "node:assert/strict";
import { earlyWorker } from "../infrastructure/early-worker.js";

const spawner = () => { const made = []; return { made, spawn: () => (made.push({}), made.at(-1)) }; };

test("the worker from the page serves the first slot only", () => {
  const { made, spawn } = spawner(), ready = { here: Promise.resolve() }, early = earlyWorker(ready, spawn, 1);
  assert.equal(early.spawn(), ready);
  assert.equal(early.spawn(), made[0]);
});

test("a worker that broke before its first tile is replaced", () => {
  const { made, spawn } = spawner(), ready = { here: Promise.resolve() }, early = earlyWorker(ready, spawn, 1);
  ready.dead = true;
  assert.equal(early.spawn(), made[0]);
});

test("the others wait for its script, but not for ever", async () => {
  let arrive;
  const order = [], ready = { here: new Promise((done) => { arrive = done; }) };
  const here = earlyWorker(ready, () => ({}), 1000).here.then(() => order.push("here"));
  await new Promise(setImmediate);
  assert.deepEqual(order, []);
  arrive();
  await here;
  await earlyWorker({ here: new Promise(() => {}) }, () => ({}), 1).here;
  assert.equal(earlyWorker(undefined, () => ({}), 1).here, undefined, "without one, all start at once");
});
