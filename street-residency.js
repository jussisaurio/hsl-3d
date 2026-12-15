import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import assert from "node:assert/strict";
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
const pairs = [];
for (const a of buckets.control)
  for (const b of buckets.candidate) {
    const delta = Math.abs(a.phase - b.phase);
    if (Math.min(delta, 240 - delta) > 8) continue;
    const tv =
      a.activePct.reduce((s, n, i) => s + Math.abs(n - b.activePct[i]), 0) /
      200;
    pairs.push({ a, b, tv });
  }
pairs.sort((a, b) => a.tv - b.tv);
for (const threshold of [0.1, 0.2, 0.3]) {
  const used = new Set(),
    control = [],
    candidate = [];
  for (const { a, b, tv } of pairs) {
    if (tv > threshold) break;
    if (used.has(a) || used.has(b)) continue;
    used.add(a);
    used.add(b);
    control.push(...a.frames);
    candidate.push(...b.frames);
  }
  console.log({
    threshold,
    windows: used.size / 2,
    control: report(control),
    candidate: report(candidate),
  });
}
