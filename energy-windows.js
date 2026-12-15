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
export function energyWindows(ring, stride, timeOrigin) {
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
      const start = data(next, 0);
      if (!flush && data(end - 1, 0) < start + period + 1000) break;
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
      for (; i < end && data(i, 0) < start + period; i++) {
        const gap = data(i, 1),
          ms = data(i, 11),
          width = data(i, 15),
          rate = data(i, 18);
        if (!gap && previous) interrupted = true;
        if (gap > 1000 / Math.min(previous || rate, rate) + 8.33) late++;
        previous = rate;
        maxGap = Math.max(maxGap, gap);
        target += rate;
        lo = Math.min(lo, width);
        hi = Math.max(hi, width);
        cpu += data(i, 10);
        if (Number.isFinite(ms)) {
          gpu += ms;
          queries++;
        }
        regional += data(i, 16);
      }
      const frames = i - next;
      const elapsed =
        i < end ? data(i, 0) - start : data(i - 1, 0) - start + 1000 / previous;
      if (rows.length === 1440) rows.shift();
      rows.push([
        Math.round(start + timeOrigin),
        round(elapsed),
        frames,
        round((frames * 1000) / elapsed),
        round(target / frames),
        late,
        round(maxGap),
        round((cpu * 1000) / elapsed),
        queries === frames ? round((gpu * 1000) / elapsed) : "",
        round(queries / frames),
        lo,
        hi,
        regional,
        Number(interrupted),
      ]);
      next = i;
      interrupted = false;
    }
  }
  return {
    collect,
    csv(n) {
      collect(n, true);
      return [fields.join(","), ...rows.map((row) => row.join(","))].join("\n");
    },
  };
}
