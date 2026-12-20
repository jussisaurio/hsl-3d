import { readIntervals } from "../tools/frame-csv.js";
import assert from "node:assert/strict";
import { energyWindows } from "../energy-windows.js";
import { column, stride } from "../frame-schema.js";
const ring = new Float64Array(480 * stride);
const windows = energyWindows(ring, 12345);
function record(i) {
  const k = (i % 480) * stride;
  ring[k + column.timestamp] = i * 20;
  ring[k + column.gap] = i === 0 ? 0 : 20;
  ring[k + column.cpu] = 2;
  ring[k + column.gpu] = 4;
  ring[k + column.width] = 1131;
  ring[k + column.targetFPS] = 50;
}
for (let i = 0; i < 2000; i++) {
  record(i);
  if (i === 299) ring[299 * stride + column.gpu] = NaN;
  if (i === 654) ring[(i % 480) * stride + column.gap] = 0;
  if (i % 50 === 0) windows.collect(i + 1);
}
const rows = readIntervals(windows.csv(2000));
assert.equal(rows.length, 8);
assert.deepEqual(rows[0], {
  startUnixMs: 12345,
  elapsedMs: 5000,
  frames: 250,
  fps: 50,
  meanTargetFPS: 50,
  late: 0,
  maxGapMs: 20,
  cpuMsPerSecond: 100,
  gpuMsPerSecond: 200,
  gpuCoverage: 1,
  minWidth: 1131,
  maxWidth: 1131,
  regionalFrames: 0,
  interrupted: 0,
});
assert.equal(rows[1].gpuMsPerSecond, undefined);
assert.equal(rows[1].gpuCoverage, 0.996);
assert.equal(rows[2].interrupted, 1);
assert.equal(rows[7].startUnixMs, 47345);
assert.equal(windows.csv(2000).split("\n").length, 9);
console.log(
  "Eight five-second intervals across ring wrap, missing timer, visibility reset and repeated export passed",
);
import { batteryWatts } from "../energy-sample.js";
const battery = (connected, current) =>
  '"ExternalConnected" = ' +
  connected +
  '\n"Voltage" = 12000\n"InstantAmperage" = ' +
  current;
assert.equal(batteryWatts(battery("No", -1500)), 18);
assert.equal(batteryWatts(battery("No", 2n ** 64n - 1500n)), 18);
assert.equal(batteryWatts(battery("No", 1500)), undefined);
assert.equal(batteryWatts(battery("Yes", -1500)), undefined);
assert.equal(batteryWatts(""), undefined);

import { gpuLoad } from "../energy-sample.js";
const stats =
  '"PerformanceStatistics" = {"Renderer Utilization %"=42,"Device Utilization %"=55,"Tiler Utilization %"=0}';
assert.deepEqual(gpuLoad(stats), [55, 42, 0]);
assert.deepEqual(gpuLoad(stats.replace("55", "155")), [undefined, 42, 0]);
assert.deepEqual(gpuLoad(stats.replace("Tiler", "Other")), [55, 42, undefined]);
assert.deepEqual(gpuLoad(stats + "\n" + stats), []);
assert.deepEqual(gpuLoad(""), []);
