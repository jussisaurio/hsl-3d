import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import assert from "node:assert/strict";
import { matchWindows } from "./street-pairs.js";
import { energyStats } from "./gpu-residency.js";
const dir = process.argv[2];
const read = (name) => readFileSync(join(dir, name), "utf8");
const [header, ...lines] = read("gpu.csv").trim().split("\n");
assert(header.startsWith("fromMs,toMs,gpuNanojoules,OFF,P1,"));
const samples = lines.map((l) => l.split(",").map(Number));
const names = readdirSync(dir)
  .filter((n) => /Street-\d+-(candidate|control)\.json$/.test(n))
  .sort();
assert.equal(names.length, 5);
const profile = names[0].split("-")[0];
assert.deepEqual(
  names,
  Array.from(
    { length: 5 },
    (_, i) =>
      profile +
      "-" +
      (i + 1) +
      "-" +
      (i % 2 ? "control" : "candidate") +
      ".json",
  ),
);
const groups = new Map(),
  buckets = { candidate: [], control: [] };
for (const name of names) {
  const { frames, energy } = JSON.parse(read(name));
  const role = name.endsWith("control.json") ? "control" : "candidate";
  let selected = 0;
  for (const bin of samples) {
    const [start, end] = bin;
    if (start < frames[0][0] || end > frames.at(-1)[0]) continue;
    selected++;
    const { activePct } = energyStats([bin], start, end);
    const first = frames.findIndex(([t]) => t >= start);
    buckets[role].push({
      trial: names.indexOf(name),
      activePct,
      phase: first % 240,
      frames: frames
        .filter(([t, ms]) => t >= start && t < end && ms > 0)
        .map((f) => f[1]),
    });
    const peak = Math.max(...activePct);
    const state = peak >= 80 ? "P" + (activePct.indexOf(peak) + 1) : "mixed";
    if (!groups.has(state)) groups.set(state, { candidate: [], control: [] });
    const gpu = groups.get(state)[role];
    gpu.push(...buckets[role].at(-1).frames);
  }
  assert.equal(selected, energy.bins);
}
function report(gpu) {
  if (!gpu.length) return "no coverage";
  gpu.sort((a, b) => a - b);
  return {
    n: gpu.length,
    p50: gpu[Math.floor(0.5 * gpu.length)],
    p95: gpu[Math.floor(0.95 * gpu.length)],
  };
}
for (const [state, { control, candidate }] of groups)
  console.log(state, {
    control: report(control),
    candidate: report(candidate),
  });
// Diagnostic only. Match on host clock distribution and replay position,
// without consulting timings. Never reuse a bin or extrapolate to unpaired
// windows. One 240-frame round trip repeats five times.
for (const threshold of [0.1, 0.2, 0.3]) {
  const pairs = matchWindows(buckets.control, buckets.candidate, threshold);
  const byRun = names.map(() => 0);
  for (const { a, b } of pairs) {
    byRun[a.trial]++;
    byRun[b.trial]++;
  }
  console.log({
    threshold,
    byRun,
    windows: pairs.length,
    available: [buckets.control.length, buckets.candidate.length],
    meanTV: pairs.length
      ? +(pairs.reduce((s, p) => s + p.tv, 0) / pairs.length).toFixed(4)
      : null,
    control: report(pairs.flatMap(({ a }) => a.frames)),
    candidate: report(pairs.flatMap(({ b }) => b.frames)),
  });
}
