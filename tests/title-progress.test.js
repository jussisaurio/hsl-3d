// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { progress } from "../presentation/first-whole.js";

test("The line under the title counts the first minute, not what is built after it", () => {
  assert.deepEqual(progress({ asked: 433, built: 60, later: 257 }), { done: 60, total: 176 });
  assert.deepEqual(progress({ asked: 433, built: 200, later: 257 }), { done: 176, total: 176 });
  assert.deepEqual(progress({ asked: 0, built: 0, later: 257 }), { done: 0, total: 0 }, "before the list is there");
});
