import { reports, linked } from "../domain/report-window.js";
import assert from "node:assert/strict";
import { plot } from "../recorder-data.js";
const fix = (time, x = time) => ({
  time,
  x,
  z: 2 * time,
  line: "67",
  to: "Torpparinmäki",
});
const points = [fix(42), fix(60), fix(65), fix(71), fix(80), fix(101)];
const times = () => reports({ points, cursor: 4 }, 100).map((p) => p.time);
assert.deepEqual(times(), [60, 65, 71, 80]);
points[2].line = "61";
assert.deepEqual(times(), [71, 80]);
points[3].to = "Rautatientori";
assert.deepEqual(times(), [80]);
assert.deepEqual(reports({ points, cursor: 0 }, 40), []);
assert.equal(linked(fix(3), fix(8)), true);
assert.equal(linked(fix(3), fix(9)), false);
assert.equal(linked(fix(3), fix(4, 1000)), false);
assert.deepEqual(plot([fix(5)]).map(5, 10), [170, 103]);
for (const rows of [points, [fix(0), fix(40, 2000)]]) {
  const { map, step, spacing } = plot(rows);
  for (const { x, z } of rows) {
    const [u, v] = map(x, z);
    assert(u >= 20 && u <= 320 && v >= 28 && v <= 178);
    assert(Math.abs(map(x + step, z)[0] - u - spacing) < 1e-8);
    assert(map(x, z - 1)[1] < v);
  }
}
console.log("Recorder timeline, service boundaries, gaps and grid passed");
