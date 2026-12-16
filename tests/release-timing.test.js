import assert from "node:assert/strict";
import {
  collectTimings,
  previewDir,
  qualify,
  timing,
} from "../release-timing.js";
import { checkBudget, limits } from "../perf-budget.js";

const silent = () => {};
assert.throws(() => timing("GPU", 10.101, 10));
for (const value of [0, -1, Infinity, NaN, undefined, "n/a"]) {
  await assert.rejects(
    collectTimings("control", () => timing("GPU", value, 10)),
  );
}
assert.equal(previewDir, "dist");
await assert.rejects(
  collectTimings("control", () => {
    timing("ride", 8, 10);
    timing("ride", 9, 10);
  }),
  /Duplicate/,
);
const desktop = { ...limits.desktop, gpu95: 6.7 };
const sample = await collectTimings("control", () => {
  assert.equal(previewDir, "control");
  checkBudget(desktop, "desktop", timing);
});
assert.equal(previewDir, "dist");
assert.equal(Object.keys(sample).length, 4);
for (const bad of [
  { longest: 36 },
  { minWidth: 1400 },
  { bytes: 60e6 },
  { gaps: 2 },
])
  await assert.rejects(
    collectTimings("dist", () =>
      checkBudget({ ...desktop, ...bad }, "desktop", timing),
    ),
  );

const cpu = (value) => ({ cpu: { value, limit: 10 } });
async function replay(...data) {
  let index = 0;
  await qualify(
    async (reference) => {
      assert.equal(reference, index % 2 === 1);
      const item = data[index++];
      if (item instanceof Error) throw item;
      return typeof item === "number" ? cpu(item) : item;
    },
    1,
    silent,
  );
  assert.equal(index, data.length);
}
// Even a failing first or last observation must leave a complete explicit
// comparison, without turning an outlier into a pass on the median.
for (const spike of [0, 4]) {
  const calls = [];
  await assert.rejects(
    qualify(
      async (control) => {
        calls.push(control);
        return cpu(calls.length - 1 === spike ? 12 : 9);
      },
      1,
      silent,
      true,
    ),
    /retry band/,
  );
  assert.deepEqual(calls, [false, true, false, true, false]);
}
await replay(10);
await replay(10.101, 9.5, 9.1, 9.6, 9.8);
await assert.rejects(replay(11.51), /retry band/);
await assert.rejects(replay(10.1, 9, 11.6), /retry band/);
await assert.rejects(replay(10.1, 15, 10.2, 14, 8), /median/);
await assert.rejects(replay(10.1, 7, 9.7, 8, 9.6), /slower/);
await assert.rejects(
  replay(10.1, 9, new Error("Ride stalled")),
  /Ride stalled/,
);
await assert.rejects(replay(10.1, {}), /Different replay/);
await assert.rejects(
  replay(10.1, { unknown: { value: 1, limit: 2 } }),
  /Different replay/,
);
await assert.rejects(replay(10.1, 9, NaN), /cpu/);
await assert.rejects(replay({}), /Incomplete/);
const samples = [
  [10.1, 8],
  [9, 9],
  [9, 10.1],
  [9, 9],
  [9, 10.2],
];
await assert.rejects(
  qualify(
    async () => {
      const [a, b] = samples.shift();
      return { tram: cpu(a).cpu, bus: cpu(b).cpu };
    },
    2,
    silent,
  ),
  /bus median/,
);
console.log(
  "Verified paired release timing, absolute limits, identity and hard failures",
);

async function gpuReplay(values, name = "throttled.gpu95", compare = false) {
  const warnings = [];
  let i = 0;
  await qualify(
    async (reference) => {
      assert.equal(reference, i % 2 === 1);
      const value = values[i++];
      if (value instanceof Error) throw value;
      return { [name]: { value, limit: 4.5 } };
    },
    1,
    (message, key, sample) => {
      if (message.startsWith("WARNING")) {
        assert.equal(key, name);
        warnings.push(sample.value);
      }
    },
    compare,
  );
  assert.equal(i, values.length);
  assert.deepEqual(
    warnings,
    values.filter((v, j) => !(j % 2) && v > 4.5),
  );
}
// Real trace, isolated spikes, and slow machines affecting both builds.
await gpuReplay([4.779, 5.187, 4.595, 5.011, 5.629]);
await gpuReplay([12, 4, 4, 4, 4], "auto.pan.gpu50");
await gpuReplay([8, 8, 8, 8, 8], "street.gpu95");
await gpuReplay([4.5]);
await gpuReplay([5, 4.6, 5, 4.6, 5]);
await gpuReplay([4.8, 1, 1.2, 1, 1.2]);
await assert.rejects(gpuReplay([6, 4, 4, 4, 6]), /slower/);
await assert.rejects(gpuReplay([3, 2, 3, 2, 3], "tram.gpu95", true), /slower/);
await assert.rejects(gpuReplay([6, 5, NaN]), /gpu95/);
await assert.rejects(
  gpuReplay([6, new Error("Dropped frames")]),
  /Dropped frames/,
);
console.log("Verified GPU warnings and paired regression blocking");
