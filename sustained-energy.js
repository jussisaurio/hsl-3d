import { rideFor, rideSpan } from "./domain/replay.js";
import { appendRecorded } from "./infrastructure/vehicle-stream.js";
import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { energyStats } from "./gpu-residency.js";

const round = (value) => +value.toFixed(3);
const sum = (rows, get) => rows.reduce((a, r) => a + get(r), 0);

// Keep device power independent from the browser timer. WebKit may
// report no GPU durations at all. Never replace missing readings with zero.
export function readFrames(text) {
  const [header, ...lines] = text.trim().split("\n");
  const names = header.trim().split(",");
  for (const name of [
    "startUnixMs",
    "elapsedMs",
    "frames",
    "meanTargetFPS",
    "late",
    "maxGapMs",
    "cpuMsPerSecond",
    "gpuMsPerSecond",
    "gpuCoverage",
    "minWidth",
    "maxWidth",
    "regionalFrames",
    "interrupted",
  ])
    assert(names.includes(name), "Missing column " + name);
  return lines.map((line) => {
    const values = line.trim().split(",");
    assert.equal(values.length, names.length);
    return Object.fromEntries(
      names.map((name, i) => {
        if (name === "gpuMsPerSecond" && !values[i]) return [name, null];
        assert(
          values[i] !== "" && Number.isFinite(+values[i]),
          "Missing " + name,
        );
        return [name, +values[i]];
      }),
    );
  });
}
function stable(r) {
  return (
    r.elapsedMs >= 4900 &&
    r.elapsedMs <= 5200 &&
    r.frames > 0 &&
    r.minWidth > 0 &&
    r.maxWidth === r.minWidth &&
    !r.interrupted &&
    !r.regionalFrames &&
    r.meanTargetFPS > 0
  );
}

// Match whole windows by separation rather than wall clock. The replay
// phase at the first monitor tick need not be exactly zero. Use pairs
// from nonoverlapping passes, with a tighter tolerance than half a window.
export function pairPasses(rows, periodMs, laps = 2, toleranceMs = 1500) {
  assert(rows.length && periodMs > 0 && Number.isInteger(laps) && laps >= 1);
  assert(toleranceMs >= 0 && toleranceMs < 2450);
  const a = [],
    b = [],
    differences = [];
  const from = rows[0].startUnixMs;
  let previous = -Infinity;
  for (const row of rows) {
    // CSV start times are rounded to the nearest millisecond.
    assert(
      row.startUnixMs >= previous - 1 && row.elapsedMs > 0,
      "Overlapping windows",
    );
    previous = row.startUnixMs + row.elapsedMs;
  }
  for (const row of rows.slice(1)) {
    if (row.startUnixMs + row.elapsedMs > from + periodMs) break;
    if (!stable(row)) continue;
    const expected = row.startUnixMs + periodMs * laps;
    const later = rows.find(
      (r) =>
        Math.abs(r.startUnixMs - expected) <= toleranceMs &&
        stable(r) &&
        r.minWidth === row.minWidth &&
        r.meanTargetFPS === row.meanTargetFPS,
    );
    if (!later || later === b.at(-1)) continue;
    a.push(row);
    b.push(later);
    differences.push(Math.abs(later.startUnixMs - expected));
  }
  assert(a.length, "No comparable whole windows");
  return { a, b, largestOffsetMs: Math.max(...differences) };
}

export function describe(rows, samples, host = []) {
  assert(rows.length);
  const elapsed = sum(rows, (r) => r.elapsedMs),
    frames = sum(rows, (r) => r.frames);
  const mean = (name) =>
    round(sum(rows, (r) => r.elapsedMs * r[name]) / elapsed);
  const timed = rows.every(
    (r) => r.gpuMsPerSecond != null && r.gpuCoverage === 1,
  );
  const report = {
    windows: rows.length,
    seconds: round(elapsed / 1000),
    widths: [...new Set(rows.map((r) => r.minWidth))],
    targetFPS: mean("meanTargetFPS"),
    fps: round((frames * 1000) / elapsed),
    late: sum(rows, (r) => r.late),
    maxGapMs: Math.max(...rows.map((r) => r.maxGapMs)),
    cpuMsPerSecond: mean("cpuMsPerSecond"),
    gpuMsPerSecond: timed ? mean("gpuMsPerSecond") : null,
  };
  if (samples) {
    const bins = [];
    for (const row of rows) {
      const start = row.startUnixMs,
        end = start + row.elapsedMs;
      const selected = samples.filter(([a, b]) => a >= start && b <= end);
      assert(
        sum(selected, ([a, b]) => b - a) >= 0.85 * row.elapsedMs,
        "Missing meter data",
      );
      bins.push(...selected);
    }
    const stats = energyStats(bins, rows[0].startUnixMs, Infinity);
    report.meterCoverage = round(stats.sampledMs / elapsed);
    report.hostGpuW = stats.watts;
    report.busyPct = stats.busyPct;
    report.lowStatePct = round(sum(stats.activePct.slice(0, 2), (x) => x));
  }
  const aligned = host.filter(([time]) =>
    rows.some(
      (r) => time >= r.startUnixMs && time < r.startUnixMs + r.elapsedMs,
    ),
  );
  report.hostSamples = aligned.length;
  report.thermal = [...new Set(aligned.map((r) => r[1]))];
  report.powerMode = [...new Set(aligned.map((r) => r[2]))];
  return report;
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const dir = process.argv[2];
  const read = (name) => readFileSync(join(dir, name), "utf8").trim();
  const folder = statSync(dir).isDirectory();
  const frames = readFrames(
    folder ? read("frames.csv") : readFileSync(dir, "utf8"),
  );
  let samples, host;
  if (folder) {
    const [header, ...lines] = read("gpu.csv").split("\n");
    assert(header.startsWith("fromMs,toMs,gpuNanojoules,OFF,P1"));
    samples = lines.map((row) => row.split(",").map(Number));
    host = read("host.csv")
      .split("\n")
      .slice(1)
      .map((row) => row.split(","));
  }
  // Also surface stalls excluded from paired windows, including startup.
  console.log(
    "Whole trace",
    JSON.stringify({
      frames: sum(frames, (r) => r.frames),
      late: sum(frames, (r) => r.late),
      maxGapMs: Math.max(...frames.map((r) => r.maxGapMs)),
      interrupted: frames.filter((r) => r.interrupted).length,
      widths: [...new Set(frames.flatMap((r) => [r.minWidth, r.maxWidth]))],
      thermal: [...new Set(host?.map((r) => r[1]))],
    }),
  );
  const ride = rideFor("bus");
  const streams = new Map();
  for (const row of JSON.parse(readFileSync("public/replay.json", "utf8")))
    if (row[2] === ride.id) appendRecorded(streams, ...row);
  const periodMs = 1000 * rideSpan(ride, streams).period;
  // Report absolute cadence changes separately. Comparisons requiring
  // identical target FPS and width must not hide a quality drop.
  for (let i = 0; i < frames.length; i += 12) {
    const block = frames.slice(i, i + 12);
    const valid = block.filter(stable);
    if (valid.length)
      console.log(
        "Windows",
        i + 1,
        "through",
        i + block.length,
        JSON.stringify(describe(valid, samples, host)),
      );
  }
  const laps = Number(process.argv[3] ?? 2);
  const { a, b, largestOffsetMs } = pairPasses(frames, periodMs, laps);
  console.log({ periodMs, laps, largestOffsetMs, windows: frames.length });
  for (const [name, rows] of [
    ["first", a],
    ["later", b],
  ])
    console.log(name, JSON.stringify(describe(rows, samples, host)));
}
