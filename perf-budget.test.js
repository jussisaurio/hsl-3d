import { limits, checkBudget, measure } from "./perf-budget.js";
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
