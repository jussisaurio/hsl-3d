import assert from "node:assert/strict";
import { prepareOnce, prepareAssets } from "../prepare.js";
const queue = [],
  work = [];
globalThis.requestIdleCallback = (f) => queue.push(f);
const ensureA = prepareOnce(() => work.push("a"));
prepareOnce(() => work.push("b"));
const ensureC = prepareOnce(() => work.push("c"));
prepareAssets();
assert.deepEqual(work, []);
ensureC();
while (queue.length) {
  assert.equal(queue.length, 1);
  queue.shift()();
}
ensureA();
ensureC();
assert.deepEqual(work, ["c", "a", "b"]);
delete globalThis.requestIdleCallback;
