import assert from "node:assert/strict";
import { copyFileSync, readFileSync } from "node:fs";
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

// Include only whole meter intervals inside this boarding. Host energy
// includes other processes. Never attribute a partial interval to one ride.
export function rideStats(samples, frames) {
  assert(frames.length > 1);
  const start = frames[0][0],
    end = frames.at(-1)[0];
  const bins = samples.filter(([a, b]) => a >= start && b <= end);
  const energy = energyStats(bins, start, end);
  const selected = frames.filter(([t]) =>
    bins.some(([a, b]) => a <= t && t < b),
  );
  const gpu = selected
    .map(([, ms]) => ms)
    .filter((ms) => ms > 0 && Number.isFinite(ms))
    .sort((a, b) => a - b);
  assert(
    gpu.length && gpu.length >= selected.length * 0.9,
    "Insufficient ride GPU coverage",
  );
  const nanojoules = bins.reduce((s, r) => s + r[2], 0);
  return {
    ...energy,
    frames: selected.length,
    timed: gpu.length,
    gpu50: gpu[Math.floor(0.5 * gpu.length)],
    gpu95: gpu[Math.floor(0.95 * gpu.length)],
    hostGpuMjPerFrame: +(nanojoules / 1e6 / selected.length).toFixed(3),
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
  if (load === "--rides") {
    const rides = read(replay).map((row) => JSON.parse(row));
    assert.equal(rides.length, 6, "Incomplete ride trace");
    for (const { name, frames } of rides) {
      const result = rideStats(samples, frames);
      assert(
        result.sampledMs >= 2000 && result.frames >= 110,
        "Insufficient ride coverage",
      );
      console.log("Ride energy", name, JSON.stringify(result));
    }
  } else if (!load) {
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

// Restrict the comparison to continuous city rendering. The zoom out
// and regional handoff have a separate WebGL context without these timers.
export function gestureEnergy(samples, { timeOrigin, rows }, csv) {
  const [header, ...lines] = csv.trim().split("\n");
  const names = header.split(","),
    gpu = names.indexOf("gpu");
  assert(names[0] === "timestamp" && gpu > 0);
  const timers = new Map(
    lines.map((line) => {
      const f = line.split(",");
      return [Number(f[0]).toFixed(2), Number(f[gpu])];
    }),
  );
  function window(first, last) {
    const from = rows.findIndex((r) => r.phase === first);
    const end = rows.findLastIndex((r) => r.phase === last);
    assert(from >= 0 && end > from);
    const frames = rows
      .slice(from, end + 1)
      .map(({ t }) => [timeOrigin + t, timers.get(t.toFixed(2))]);
    return rideStats(samples, frames);
  }
  return { pan: window("pan", "back"), city: window("pan", "street") };
}

export function trackpadEnergy(dir, name, trial, reference) {
  const prefix =
    dir + "/" + trial + "-" + (reference ? "control" : "candidate");
  for (const ext of [".csv", ".json"])
    copyFileSync("/tmp/trackpad-" + name + ext, prefix + ext);
  const [header, ...lines] = readFileSync(dir + "/gpu.csv", "utf8")
    .split("\n")
    .slice(0, -1);
  assert(header.startsWith("fromMs,toMs,gpuNanojoules,OFF,P1"));
  const samples = lines.map((line) => line.split(",").map(Number));
  const result = gestureEnergy(
    samples,
    JSON.parse(readFileSync(prefix + ".json", "utf8")),
    readFileSync(prefix + ".csv", "utf8"),
  );
  console.log(
    "Gesture energy",
    trial,
    reference ? "control" : "candidate",
    JSON.stringify(result),
  );
}
