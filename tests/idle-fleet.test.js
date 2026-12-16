import assert from "node:assert/strict";
import { idleFleet } from "../idle-fleet.js";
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

// A small pan remains inside the conservative spatial guard. Measure
// from the original sample, never the previous frame of a long gesture.
const moving = idleFleet();
const pan = (time, x, d = 30) => moving.begin(reports, time, x, 0, d, true);
assert.equal(pan(1, 0), null);
moving.add(1, { mode: "bus", x: 3929, z: 0 });
moving.add(2, { mode: "bus", x: 3931, z: 0 });
moving.add(3, { mode: "ferry", x: 15000, z: 0 });
assert.deepEqual(pan(1.09, 60), [1, 3]);
assert.deepEqual(pan(1.12, 120), [1, 3]);
assert.equal(pan(1.14, 121), null);
assert.equal(pan(1.15, 121, 1600), null);
assert.deepEqual(pan(1.16, 300, 30), []);
assert.equal(pan(1.36, 300), null);
reports.set(1, {});
assert.equal(pan(1.37, 300), null);
assert.equal(pan(1.34, 300), null);
assert.equal(pan(1.38, 300, 0), null);

// A fresh live batch can move an existing ID without changing map size.
assert.equal(moving.begin(reports, 2, 0, 0, 30, true, 1), null);
assert.deepEqual(moving.begin(reports, 2.01, 0, 0, 30, true, 1), []);
assert.equal(moving.begin(reports, 2.02, 0, 0, 30, true, 2), null);
