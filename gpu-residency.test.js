import assert from "node:assert/strict";
import { rideStats, summarize } from "./gpu-residency.js";

const samples = [
  [0, 250, 1, 1, 1, 1],
  [250, 500, 500000000, 60, 30, 10],
  [500, 800, 600000000, 40, 0, 60],
  [800, 1050, 1, 1, 1, 1],
];
const frames = [249, 250, 499, 500, 799, 800].map((timestamp, i) => ({
  timestamp,
  calls: i * 2,
  triangles: i * 2000,
  gpu: i === 3 ? 0 : i,
}));
assert.deepEqual(summarize(samples, frames, 100, 900), {
  bins: 2,
  sampledMs: 550,
  frames: 4,
  timed: 3,
  calls: 5,
  kTri: 5,
  gpu50: 2,
  gpu95: 4,
  watts: 2,
  busyPct: 50,
  activePct: [30, 70],
});
for (const invalid of [
  [],
  [samples[1], samples[1]],
  [[250, 500, -1, 1, 1]],
  [[250, 500, 1, 10, 0]],
  [[250, 500, 1, 1, NaN]],
])
  assert.throws(() => summarize(invalid, frames, 100, 900));
assert.throws(() => summarize(samples, [], 100, 900));

const ride = frames.map(({ timestamp }, i) => [timestamp, i + 1]);
assert.deepEqual(rideStats(samples, ride), {
  bins: 2,
  sampledMs: 550,
  frames: 4,
  timed: 4,
  gpu50: 4,
  gpu95: 5,
  watts: 2,
  busyPct: 50,
  activePct: [30, 70],
  hostGpuMjPerFrame: 275,
});
ride[1][1] = null;
assert.throws(() => rideStats(samples, ride), /coverage/);
