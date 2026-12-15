import assert from "node:assert/strict";
import {
  collectTimings,
  previewDir,
  qualify,
  timing,
} from "./release-timing.js";
import { checkBudget, limits } from "./perf-budget.js";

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

const gpu = (value) => ({ gpu: { value, limit: 10 } });
async function replay(...data) {
  let index = 0;
  await qualify(
    async (reference) => {
      assert.equal(reference, index % 2 === 1);
      const item = data[index++];
      if (item instanceof Error) throw item;
      return typeof item === "number" ? gpu(item) : item;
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
    qualify(async control => {
      calls.push(control);
      return gpu(calls.length - 1 === spike ? 12 : 9);
    }, 1, silent, true),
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
  replay(10.1, { cpu: { value: 1, limit: 2 } }),
  /Different replay/,
);
await assert.rejects(replay(10.1, 9, NaN), /gpu/);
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
      return { tram: gpu(a).gpu, bus: gpu(b).gpu };
    },
    2,
    silent,
  ),
  /bus median/,
);
console.log(
  "Verified paired release timing, absolute limits, identity and hard failures",
);
