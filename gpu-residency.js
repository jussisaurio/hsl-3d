import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

// Each interval contributes energy and residency exactly once. Discard
// intervals that cross a gesture boundary when reporting that gesture.
export function energyStats(samples, start, end) {
  const bins = samples.filter(([a, b]) => a >= start && b <= end);
  assert(bins.length, "Missing GPU intervals");
  let duration = 0,
    energy = 0,
    total = 0,
    busy = 0,
    previous = start;
  const states = [];
  for (const [a, b, nj, off, ...ticks] of bins) {
    assert(
      a >= previous &&
        b > a &&
        b - a < 1000 &&
        ticks.length &&
        [nj, off, ...ticks].every((n) => Number.isSafeInteger(n) && n >= 0),
    );
    previous = b;
    duration += b - a;
    energy += nj;
    total += off;
    ticks.forEach((value, i) => {
      states[i] = (states[i] || 0) + value;
      total += value;
      busy += value;
    });
  }
  assert(total > 0 && busy > 0);
  const round = (n) => +n.toFixed(3);
  return {
    bins: bins.length,
    sampledMs: round(duration),
    watts: round(energy / duration / 1e6),
    busyPct: round((100 * busy) / total),
    activePct: states.map((ticks) => round((100 * ticks) / busy)),
  };
}

export function summarize(samples, frames, start, end) {
  const energy = energyStats(samples, start, end);
  const bins = samples.filter(([a, b]) => a >= start && b <= end);
  const selected = frames.filter((f) =>
    bins.some(([a, b]) => f.timestamp >= a && f.timestamp < b),
  );
  const gpu = selected
    .map((f) => f.gpu)
    .filter((v) => v > 0)
    .sort((a, b) => a - b);
  assert(gpu.length, "No timed frames in sampled intervals");
  const mean = (name) =>
    selected.reduce((sum, f) => sum + f[name], 0) / selected.length;
  return {
    ...energy,
    frames: selected.length,
    timed: gpu.length,
    calls: Math.round(mean("calls")),
    kTri: Math.round(mean("triangles") / 1000),
    gpu50: gpu[Math.floor(gpu.length * 0.5)],
    gpu95: gpu[Math.floor(gpu.length * 0.95)],
  };
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const [meter, replay, load] = process.argv.slice(2);
  const read = (path) => readFileSync(path, "utf8").trim().split("\n");
  const [layout, ...lines] = read(meter);
  assert(layout.startsWith("fromMs,toMs,gpuNanojoules,OFF,P1"));
  const samples = lines.map((line) => line.split(",").map(Number));
  if (!load) {
    const [fields, ...windows] = read(replay);
    assert(fields.startsWith("startUnixMs,elapsedMs,frames,fps,"));
    for (const window of windows) {
      const [start, elapsed, , fps] = window.split(",").map(Number);
      if (elapsed < 4900) continue;
      console.log(
        start,
        JSON.stringify({
          fps,
          ...energyStats(samples, start, start + elapsed),
        }),
      );
    }
  } else {
    const { timeOrigin, rows } = JSON.parse(readFileSync(replay, "utf8"));
    const [header, ...data] = read(load);
    const names = header.split(",");
    for (const key of ["timestamp", "calls", "triangles", "gpu"])
      assert(names.includes(key));
    const frames = data.map((line) => {
      const values = line.split(",");
      const f = Object.fromEntries(
        names.map((name, i) => [name, Number(values[i])]),
      );
      f.timestamp += timeOrigin;
      return f;
    });
    const spans = new Map();
    for (const { phase, t } of rows) {
      if (!phase) continue;
      for (const name of ["all", phase]) {
        if (!spans.has(name)) spans.set(name, [timeOrigin + t]);
        spans.get(name)[1] = timeOrigin + t;
      }
    }
    for (const [name, range] of spans)
      console.log(name, JSON.stringify(summarize(samples, frames, ...range)));
  }
}
