import { limits, checkBudget, measure, gestureGpu } from "../perf-budget.js";
import assert from "node:assert/strict";
for (const [preset, values] of Object.entries(limits)) {
  checkBudget(values, preset);
  for (const [metric, value] of Object.entries(values)) {
    for (const bad of [
      NaN,
      undefined,
      value + (metric === "minWidth" ? -1 : 1),
    ]) {
      assert.throws(
        () => checkBudget({ ...values, [metric]: bad }, preset),
        new RegExp(metric),
      );
    }
  }
}
assert.throws(
  () => measure({ rows: [], errors: [] }, "timestamp"),
  /missing display ticks/,
);

const excluded = [{ regional: 1, gpu: 15 }, { gpu: 0 }, {}];
assert.deepEqual(gestureGpu(excluded, 6.5), { samples: 0, p95: null, over: 0 });
const city = [...excluded, ...Array(19).fill({gpu: 6.5}), {gpu: 7}, {gpu: 8}];
assert.deepEqual(gestureGpu(city, 6.5), { samples: 21, p95: 7, over: 2 });
