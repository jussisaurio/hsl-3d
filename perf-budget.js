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
export function measure({ rows, assets, errors, heapStart, heapEnd }, csv) {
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
    active.push(...rendered);
  }
  for (let i = 1; i < active.length; i++) {
    const gap = active[i].timestamp - active[i - 1].timestamp;
    if (gap > 25) gaps++;
    longest = Math.max(longest, gap);
  }
  const gpu = active.filter((r) => !r.regional && r.gpu > 0);
  assert(
    gpu.length > 0.9 * active.filter((r) => !r.regional).length,
    "Insufficient GPU timer coverage",
  );
  assert(active.length >= 1020 && gpu.length >= 600, "Incomplete trace");
  assert(
    Array.from(assets).some(
      ([url, [size]]) => url.startsWith("/ortho/") && size > 1000000,
    ),
    "Missing high detail map imagery",
  );
  let bytes = 0,
    repeated = 0;
  for (const [, [length, count]] of assets) {
    bytes += length;
    repeated += length - length / count;
  }
  return {
    gaps,
    longest: +longest.toFixed(2),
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
export function checkBudget(values, preset) {
  const failures = [];
  for (const [key, limit] of Object.entries(limits[preset])) {
    const value = values[key],
      lower = key === "minWidth";
    if (!Number.isFinite(value) || (lower ? value < limit : value > limit))
      failures.push(key + " " + value + (lower ? " < " : " > ") + limit);
  }
  assert(
    !failures.length,
    preset + " performance regression\n" + failures.join("\n"),
  );
}
