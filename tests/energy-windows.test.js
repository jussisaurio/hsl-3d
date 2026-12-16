import assert from "node:assert/strict";
import { energyWindows } from "../energy-windows.js";
const stride = 25;
const ring = new Float64Array(480 * stride);
const windows = energyWindows(ring, stride, 12345);
function record(i) {
  const k = (i % 480) * stride;
  ring[k] = i * 20;
  ring[k + 1] = i === 0 ? 0 : 20;
  ring[k + 10] = 2;
  ring[k + 11] = 4;
  ring[k + 15] = 1131;
  ring[k + 18] = 50;
}
for (let i = 0; i < 2000; i++) {
  record(i);
  if (i === 299) ring[299 * stride + 11] = NaN;
  if (i === 654) ring[(i % 480) * stride + 1] = 0;
  if (i % 50 === 0) windows.collect(i + 1);
}
const rows = windows
  .csv(2000)
  .split("\n")
  .slice(1)
  .map((row) => row.split(","));
assert.equal(rows.length, 8);
assert.deepEqual(
  rows[0].map(Number),
  [12345, 5000, 250, 50, 50, 0, 20, 100, 200, 1, 1131, 1131, 0, 0],
);
assert.equal(rows[1][8], "");
assert.equal(rows[1][9], "0.996");
assert.equal(rows[2].at(-1), "1");
assert.equal(rows[7][0], "47345");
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
