import assert from "node:assert/strict";
import { pairPasses, describe, readFrames } from "../sustained-energy.js";

const header =
  "startUnixMs,elapsedMs,frames,fps,meanTargetFPS,late,maxGapMs,cpuMsPerSecond,gpuMsPerSecond,gpuCoverage,minWidth,maxWidth,regionalFrames,interrupted";
const csv = [
  header,
  ...Array.from({ length: 54 }, (_, i) =>
    [i * 5000, 5000, 300, 60, 60, 0, 16.8, 100, 200, 1, 1766, 1766, 0, 0].join(
      ",",
    ),
  ),
].join("\n");
const rows = readFrames(csv);
assert.throws(() => readFrames(csv.replace("5000,300", ",300")));
assert.throws(() => pairPasses([rows[0], rows[0]], 88000), /Overlapping/);
const { a, b, largestOffsetMs } = pairPasses(rows, 88000);
assert.equal(largestOffsetMs, 1000);
assert.equal(a.length, 16);
assert.equal(a[0].startUnixMs, 5000);
assert.equal(b.at(-1).startUnixMs, 255000);
assert.throws(() => pairPasses(rows, 88000, 2, 900), /comparable/);
for (const [i, change] of [
  [1, { minWidth: 900 }],
  [37, { minWidth: 900, maxWidth: 900 }],
  [3, { interrupted: 1 }],
  [39, { regionalFrames: 3 }],
  [5, { meanTargetFPS: 30 }],
  [41, { elapsedMs: 2400 }],
])
  Object.assign(rows[i], change);
assert.equal(pairPasses(rows, 88000).a.length, 10);
const selected = [
  rows[7],
  { ...rows[9], cpuMsPerSecond: 200, late: 2, maxGapMs: 34 },
];
const bins = Array.from({ length: 62 }, (_, i) => {
  const start = 34750 + i * 250;
  return [
    start,
    start + 250,
    start < 40000 ? 250000000 : 750000000,
    4,
    1,
    2,
    1,
  ];
});
const result = describe(selected, bins, [
  [35000, "nominal", "normal"],
  [40500, "critical", "low"],
  [47500, "fair", "normal"],
]);
assert.equal(result.hostGpuW, 2);
assert.equal(result.lowStatePct, 75);
assert.equal(result.meterCoverage, 1);
assert.deepEqual(result.thermal, ["nominal", "fair"]);
assert.equal(result.cpuMsPerSecond, 150);
assert.equal(result.gpuMsPerSecond, 200);
assert.equal(result.late, 2);
assert.equal(result.maxGapMs, 34);
assert.throws(() => describe(selected, bins.slice(8)), /Missing meter/);
const missing = readFrames(csv.replace("100,200,1", "100,,0"));
assert.equal(describe(missing).gpuMsPerSecond, null);
assert.equal(describe(missing).hostGpuW, undefined);
console.log(
  "Matched ride windows, display changes, gaps, energy coverage and missing GPU timers passed",
);
