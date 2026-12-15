import assert from "node:assert/strict";

// Standalone profiles still enforce every limit immediately. Only the
// release runner collects numeric frame-time samples for paired replays.
let report;
export let previewDir = "dist";
export async function collectTimings(dir, run) {
  assert(!report);
  report = {};
  previewDir = dir;
  try {
    await run();
    return report;
  } finally {
    report = undefined;
    previewDir = "dist";
  }
}

export function timing(name, value, limit) {
  assert(
    Number.isFinite(value) && value > 0 && Number.isFinite(limit) && limit > 0,
    "Invalid timing " + name + ": " + value,
  );
  if (!report) {
    assert(value <= limit, name + " " + value + " > " + limit);
    return;
  }
  assert(!Object.hasOwn(report, name), "Duplicate timing " + name);
  report[name] = { value, limit };
}

// Only the paired frame timers have a production control. Idle energy,
// missing data, CPU limits and frame delivery keep their hard checks.
const gpuTimer = (name) => /\.gpu(?:50|95)$/.test(name);

export async function qualify(run, count, log = console.log, compare = false) {
  const initial = await run(false);
  const names = Object.keys(initial).sort();
  assert.equal(names.length, count, "Incomplete timing report");
  const failed = names.filter((k) => initial[k].value > initial[k].limit);
  const failures = [];
  function check(sample, control) {
    assert.deepEqual(
      Object.keys(sample).sort(),
      names,
      "Different replay or missing samples",
    );
    for (const k of names) {
      const { value, limit } = sample[k];
      assert.equal(limit, initial[k].limit);
      assert(
        Number.isFinite(value) &&
          value > 0 &&
          limit > 0 &&
          Number.isFinite(limit),
        k,
      );
      if (!control && gpuTimer(k) && value > limit) {
        log("WARNING GPU target exceeded", k, { value, limit });
      } else if (!control && value > limit * 1.15) {
        const message = k + " exceeds retry band: " + value + " vs " + limit;
        // An explicitly requested comparison should still measure the
        // deployed build. Record the failure permanently for this run.
        if (!compare) assert.fail(message);
        failures.push(message);
      }
    }
    return sample;
  }
  check(initial, false);
  if (!failed.length && !compare) return;
  log("Comparing deployed and candidate builds. Initial misses", failed);
  const candidate = [initial],
    controls = [];
  for (let i = 0; i < 2; i++) {
    controls.push(check(await run(true), true));
    candidate.push(check(await run(false), false));
  }
  for (const k of names) {
    const values = candidate.map((r) => r[k].value);
    const median = [...values].sort((a, b) => a - b)[1];
    const reference = controls.map((r) => r[k].value);
    const slower = Math.max(...reference);
    const limit = initial[k].limit;
    log(k, { values, median, reference, limit });
    if (!gpuTimer(k) && median > limit)
      failures.push(k + " median " + median + " > " + limit);
    // A majority of candidate observations must lose to both controls.
    // Check every GPU metric available in a paired profile, including
    // regressions below budget in an explicit comparison.
    if (
      (gpuTimer(k) || failed.includes(k)) &&
      median > slower * 1.1 &&
      median - slower > 0.25
    )
      failures.push(k + " slower than both production controls");
  }
  assert(!failures.length, failures.join("\n"));
}
