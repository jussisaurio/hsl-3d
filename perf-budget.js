import assert from "node:assert/strict";
const phases = [
  "pan",
  "back",
  "pinch",
  "reverse",
  "dive",
  "reverse2",
  "dive2",
  "street",
  "out",
  "region",
  "return",
  "repeat",
  "reenter",
];
function quantile(values, q) {
  assert(
    values.length && values.every(Number.isFinite),
    "Missing or invalid timing samples",
  );
  return values.sort((a, b) => a - b)[Math.floor((values.length - 1) * q)];
}
const timedCity = r => !r.regional && r.gpu > 0;
export function gestureGpu(rendered, limit) {
  const ms = rendered.filter(timedCity).map(r => r.gpu);
  return {
    samples: ms.length,
    p95: ms.length ? quantile(ms, .95) : null,
    over: ms.filter(t => t > limit).length,
  };
}
export function measure({ rows, assets, errors, heapStart, heapEnd }, csv, report) {
  assert.deepEqual(errors, []);
  const [header, ...lines] = csv.trim().split("\n");
  const columns = header.split(",");
  const frames = new Map(
    lines.map((line) => {
      const row = line.split(",");
      const sample = Object.fromEntries(
        columns.map((key, i) => [
          key,
          row[i] === "" ? undefined : Number(row[i]),
        ]),
      );
      return [sample.timestamp.toFixed(2), sample];
    }),
  );
  // Integrate the unapplied log scale over time. Each of the six deep
  // sweeps travels 2.85 log units without reaching either camera stop.
  let backlog = 0, scale = 0, changes = 0, steps = 0;
  const active = [];
  let firstStreet, input95 = 0,
    gaps = 0,
    longest = 0;
  for (const phase of phases) {
    const group = rows.filter((r) => r.phase === phase);
    assert(group.length >= 70, phase + " missing display ticks");
    const rendered = group
      .map((r) => frames.get(r.t.toFixed(2)))
      .filter(Boolean);
    // CDP sets the phase before dispatching its first wheel event.
    if (phase === "pan")
      while (rendered.length && rendered[0].inputAge === undefined)
        rendered.shift();
    assert(rendered.length >= 78, phase + " rendered fewer than 78 frames");
    assert(
      rendered.every((r) => r.targetFPS === 60),
      phase + " reduced frame target",
    );
    const events = rendered.filter((r) => r.inputAge !== undefined);
    assert(events.length >= 30, phase + " too few input samples");
    input95 = Math.max(
      input95,
      quantile(
        events.map((r) => r.inputAge),
        0.95,
      ),
    );
    if (["pinch", "reverse", "dive", "reverse2", "dive2", "out"].includes(phase)) {
      let target = 0, previous = 0, velocity = 0;
      const start = active.at(-1).distance;
      for (const row of group) {
        target += row.pinchDelta;
        const frame = frames.get(row.t.toFixed(2));
        if (!frame) continue;
        const position = Math.log(frame.distance / start);
        const delta = position - previous;
        changes += (delta - velocity) ** 2;
        steps += delta ** 2;
        backlog += Math.abs(target - position) * frame.gap;
        velocity = delta;
        previous = position;
      }
      assert(Math.abs(Math.abs(target) - 2.85) < .001, phase + " missing wheel deltas");
      assert(Math.abs(target - previous) < .001, phase + " lost zoom motion");
      scale += Math.abs(target);
    }
    if (phase === "pinch") {
      // The first three crowd frames can all fall outside whole-run p99.
      const start = rendered.findIndex(r => r.distance < 540);
      assert(start > 0 && start + 3 <= rendered.length, "Missing first crowd activation");
      firstStreet = +rendered.slice(start, start + 3).reduce((sum, r) => sum + r.street, 0).toFixed(2);
    }
    if (phase === "street")
      assert(
        rendered.some((r) => r.distance < 90),
        "missing street detail",
      );
    if (phase === "region" || phase === "repeat")
      assert(
        rendered.some((r) => r.regional),
        "missing regional view",
      );
    report?.(phase, rendered);
    active.push(...rendered);
  }
  for (let i = 1; i < active.length; i++) {
    const gap = active[i].timestamp - active[i - 1].timestamp;
    if (gap > 25) gaps++;
    longest = Math.max(longest, gap);
  }
  const gpu = active.filter(timedCity);
  assert(
    gpu.length > 0.9 * active.filter((r) => !r.regional).length,
    "Insufficient GPU timer coverage",
  );
  assert(active.length >= 1020 && gpu.length >= 600, "Incomplete trace");
  const pages = Array.from(assets).filter(([url]) => url.startsWith("/ortho/pages/"));
  assert(pages.length >= 4 && pages.every(([, [bytes, count]]) => bytes/count > 100000),
    "Missing high detail map pages");
  assert(!Array.from(assets.keys()).some(url => /^\/ortho\/\d/.test(url)),
    "Full orthophoto requested during zoom");
  let bytes = 0,
    repeated = 0;
  for (const [, [length, count]] of assets) {
    bytes += length;
    repeated += length - length / count;
  }
  return {
    gaps,
    longest: +longest.toFixed(2),
    zoomLag: +(backlog / scale).toFixed(3),
    zoomVariation: +Math.sqrt(changes / steps).toFixed(3),
    input95,
    firstStreet,
    dispatch95: quantile(
      active.filter((r) => r.inputAge !== undefined).map((r) => r.dispatchAge),
      0.95,
    ),
    cpu95: quantile(
      active.map((r) => r.cpu),
      0.95,
    ),
    cpu99: quantile(
      active.map((r) => r.cpu),
      0.99,
    ),
    gpu50: quantile(
      gpu.map((r) => r.gpu),
      0.5,
    ),
    gpu95: quantile(
      gpu.map((r) => r.gpu),
      0.95,
    ),
    minWidth: Math.min(...active.map((r) => r.width)),
    textures: Math.max(...active.map((r) => r.textures)),
    geometries: Math.max(...active.map((r) => r.geometries)),
    heap: heapEnd[0],
    heapGrowth: heapEnd[0] - heapStart[0],
    backing: heapEnd[1],
    backingGrowth: heapEnd[1] - heapStart[1],
    bytes,
    repeated: Math.round(repeated),
  };
}

// Absolute ceilings for the reference Mac and 60 Hz production replay.
// Pin these in source control. Never learn a new limit from a failing run.
export const limits = {
  desktop: {
    gaps: 1,
    longest: 34,
    zoomLag: 8.5,
    zoomVariation: 0.44,
    input95: 57,
    firstStreet: 10,
    dispatch95: 22,
    cpu95: 4,
    cpu99: 9,
    gpu50: 4.5,
    gpu95: 6.5,
    minWidth: 1766,
    textures: 157,
    geometries: 180,
    heap: 50,
    heapGrowth: 11,
    backing: 192,
    backingGrowth: 38,
    bytes: 55000000,
    repeated: 5500000,
  },
  throttled: {
    gaps: 6,
    longest: 51,
    zoomLag: 8.5,
    zoomVariation: 0.44,
    input95: 90,
    firstStreet: 30,
    dispatch95: 30,
    cpu95: 12,
    cpu99: 20,
    gpu50: 2.6,
    gpu95: 4.5,
    minWidth: 1131,
    textures: 132,
    geometries: 164,
    heap: 50,
    heapGrowth: 11,
    backing: 178,
    backingGrowth: 34,
    bytes: 48000000,
    repeated: 8500000,
  },
};
export function checkBudget(values, preset, timing) {
  const failures = [];
  for (const [key, limit] of Object.entries(limits[preset])) {
    const value = values[key],
      lower = key === "minWidth";
    if (timing && ["cpu95", "cpu99", "gpu50", "gpu95"].includes(key)) {
      timing(preset + "." + key, value, limit);
      continue;
    }
    if (!Number.isFinite(value) || (lower ? value < limit : value > limit))
      failures.push(key + " " + value + (lower ? " < " : " > ") + limit);
  }
  assert(
    !failures.length,
    preset + " performance regression\n" + failures.join("\n"),
  );
}
