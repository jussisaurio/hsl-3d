// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { onDemand } from "../application/on-demand.js";

const settle = () => new Promise((resolve) => setImmediate(resolve));

test("loads once when needed and runs with the latest arguments", async () => {
  const calls = [];
  let loads = 0, woken = 0;
  const draw = onDemand(async () => { loads++; return (...args) => calls.push(args); },
    { needed: (path) => !!path, ready: () => woken++ });
  draw(null);
  assert.equal(loads, 0);
  draw("a", 1);
  draw("b", 2);
  await settle();
  assert.equal(loads, 1);
  assert.equal(woken, 1);
  assert.deepEqual(calls, [["b", 2]]);
  draw(null);
  assert.deepEqual(calls.at(-1), [null]);
});

test("can load ahead without drawing", async () => {
  const calls = [];
  const draw = onDemand(async () => (...args) => calls.push(args), { needed: Boolean });
  draw.prepare();
  await settle();
  assert.deepEqual(calls, []);
  draw("a");
  assert.deepEqual(calls, [["a"]]);
});

test("a failed chunk is retried after a pause, not every frame", async (t) => {
  t.mock.method(console, "warn", () => {});
  let time = 0, loads = 0;
  const draw = onDemand(() => (loads++ ? Promise.resolve(() => {}) : Promise.reject(Error("offline"))),
    { needed: () => true, now: () => time });
  draw();
  await settle();
  draw();
  assert.equal(loads, 1);
  time = 5000;
  draw();
  assert.equal(loads, 2);
});
