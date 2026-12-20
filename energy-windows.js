import { column, lateFrame, stride } from "./frame-schema.js";
// Fixed memory, local-only samples. Aggregate from the existing ring after
// giving asynchronous GL queries time to resolve. No per-frame allocations.
const period = 5000;
const fields = [
  "startUnixMs",
  "elapsedMs",
  "frames",
  "fps",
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
];
const round = (value) => Math.round(value * 1000) / 1000;
export function energyWindows(ring, timeOrigin) {
  const capacity = ring.length / stride;
  let next = 0,
    previous = 0,
    interrupted = false;
  const rows = [];
  const data = (frame, column) => ring[(frame % capacity) * stride + column];
  function collect(end, flush = false) {
    if (end - next > capacity) {
      next = end - capacity;
      interrupted = true;
    }
    while (next < end) {
      const start = data(next, column.timestamp);
      if (!flush && data(end - 1, column.timestamp) < start + period + 1000)
        break;
      let i = next;
      let cpu = 0,
        gpu = 0,
        queries = 0,
        target = 0,
        late = 0,
        maxGap = 0,
        lo = Infinity,
        hi = 0,
        regional = 0;
      for (; i < end && data(i, column.timestamp) < start + period; i++) {
        const gap = data(i, column.gap),
          ms = data(i, column.gpu),
          width = data(i, column.width),
          rate = data(i, column.targetFPS);
        if (!gap && previous) interrupted = true;
        if (lateFrame(gap, previous, rate)) late++;
        previous = rate;
        maxGap = Math.max(maxGap, gap);
        target += rate;
        lo = Math.min(lo, width);
        hi = Math.max(hi, width);
        cpu += data(i, column.cpu);
        if (Number.isFinite(ms)) {
          gpu += ms;
          queries++;
        }
        regional += data(i, column.regional);
      }
      const frames = i - next;
      const elapsed =
        i < end
          ? data(i, column.timestamp) - start
          : data(i - 1, column.timestamp) - start + 1000 / previous;
      if (rows.length === 1440) rows.shift();
      rows.push({
        startUnixMs: Math.round(start + timeOrigin),
        elapsedMs: round(elapsed),
        frames,
        fps: round((frames * 1000) / elapsed),
        meanTargetFPS: round(target / frames),
        late,
        maxGapMs: round(maxGap),
        cpuMsPerSecond: round((cpu * 1000) / elapsed),
        gpuMsPerSecond: queries === frames ? round((gpu * 1000) / elapsed) : "",
        gpuCoverage: round(queries / frames),
        minWidth: lo,
        maxWidth: hi,
        regionalFrames: regional,
        interrupted: Number(interrupted),
      });
      next = i;
      interrupted = false;
    }
  }
  return {
    collect,
    csv(n) {
      collect(n, true);
      return [
        fields.join(","),
        ...rows.map((row) => fields.map((name) => row[name]).join(",")),
      ].join("\n");
    },
  };
}
