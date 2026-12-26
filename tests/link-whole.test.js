import test from "node:test";
import assert from "node:assert/strict";
import { drawnWhole } from "../presentation/link-whole.js";

test("something new is drawn ahead until nothing is left out", async () => {
  const context = { skipped: 7, building: 3, waits: 0, async whole() { this.waits++; this.building--; } };
  let draws = 0;
  const draw = () => { draws++; if (context.building) context.skipped++; };
  assert.equal(await drawnWhole(context, draw, 5), true);
  assert.deepEqual([draws, context.waits], [4, 3]);
  // Once it is there one look is enough.
  assert.equal(await drawnWhole(context, draw, 5), true);
  assert.equal(draws, 5);
});

test("a pipeline that never comes does not hold a ride for ever", async () => {
  const context = { skipped: 0, async whole() {} };
  assert.equal(await drawnWhole(context, () => { context.skipped++; }, 3), false);
  assert.equal(context.skipped, 3);
});
