import assert from "node:assert/strict";
import { idleFleet } from "./idle-fleet.js";
const set = idleFleet(),
  reports = new Map();
assert.equal(set.begin(reports, 10, 0, 0, 1370), null);
set.add(1, { mode: "train", x: 5100, z: 0 });
set.add(2, { mode: "ferry", x: 9000, z: 300 });
set.add(3, { mode: "bus", x: 9000, z: 300 });
assert.deepEqual(set.begin(reports, 10.3, 0, 0, 1370), [1, 2]);
for (const [stream, time, x, z, d] of [
  [reports, 10.5, 0, 0, 1370],
  [reports, 10.2, 0, 0, 1370],
  [reports, 10.3, 3, 0, 1370],
  [reports, 10.4, 3, 1, 1370],
  [reports, 10.5, 3, 1, 1100],
  [{}, 10.6, 3, 1, 1100],
  [reports, 10.7, 3, 1, 0],
  [reports, 10.8, 3, 1, 0],
])
  assert.equal(set.begin(stream, time, x, z, d), null);
