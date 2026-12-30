import test from "node:test";
import assert from "node:assert/strict";
import { sample, interpolate } from "../timeline.js";
import { drive, fleetOf, pose, recording } from "../tools/glide-check.js";

// Ferries move straight from report to report, and everybody's
// line, destination and speed come from the report before.
test("sampling agrees with a backward scan, whatever the order of the questions", () => {
  let checked = 0;
  function compare(v, time, online) {
    const p = v.points;
    let i = p.length - 1;
    while (i > 0 && p[i].time > time) i--;
    const a = p[i], next = p[i + 1];
    const b = !next || next.line !== a.line || (v.mode !== "ferry" && next.to !== a.to) ? a : next;
    const f = Math.max(0, Math.min(1, (time - a.time) / (b.time - a.time || 1)));
    const expected = time - a.time > 35 || a.time - time > 4 ? null : {
      id: v.id, mode: v.mode, line: a.line, to: a.to, time: a.time, speed: a.speed, delay: a.delay,
      x: a.x + (b.x - a.x) * f, z: a.z + (b.z - a.z) * f,
      angle: a.angle + (((b.angle - a.angle + 540) % 360) - 180) * f,
    };
    if (expected && !online && v.mode === "ferry") expected.speed = (a.speed ?? 0) * (1 - f) + (b.speed ?? 0) * f;
    const buffer = (v.output ??= {}), actual = sample(v, time, online, buffer);
    if (actual) assert.equal(actual, buffer);
    assert.deepEqual(actual, expected);
    assert.equal(v.cursor, i);
    if (v.mode === "ferry") assert.deepEqual(interpolate({ ...v, pose: {} }, time, online), expected);
    if (actual) actual.x = NaN;
    checked++;
  }
  for (const name of ["replay", "crossing"]) {
    const fleet = new Map();
    for (const [time, mode, id, line, to, x, z, angle, speed, delay] of recording(name)) {
      if (!fleet.has(id)) fleet.set(id, { id, mode, points: [] });
      const v = fleet.get(id);
      if (v.points.at(-1)?.time >= time) continue;
      v.points.push({ time, line, to, x, z, angle: angle || 0, speed, delay });
      const window = (v.window ??= { id, mode, points: [] });
      window.points.push(v.points.at(-1));
      if (window.points.length > 45) window.points.shift();
      compare(window, time - 3, true);
      compare(window, time, true);
    }
    for (const v of fleet.values()) {
      const start = v.points[0].time, end = v.points.at(-1).time;
      for (const a of v.points) for (const offset of [-0.01, 0, 0.3]) compare(v, a.time + offset, false);
      for (const t of [end + 35, end + 36, start - 5, start - 4, end, start]) compare(v, t, false);
    }
  }
  assert(checked > 100000);
});

test("no bus of the recording moves as a bus could not", () => {
  const fleet = fleetOf(recording());
  let pictures = 0;
  const off = [];
  for (const v of fleet.values()) {
    // The reports of 12-1511 have no speeds and leap by 380 m.
    if (v.mode !== "bus" || v.id === "12-1511") continue;
    const run = drive(v, {});
    pictures += run.frames;
    off.push(...run.off);
    for (const f of run.faults) {
      assert(f.gain < 3 / 60, `${v.id} at ${f.time} changes its speed by ${(f.gain * 60).toFixed(1)} m/s2`);
      assert(f.back < 1e-3 && f.aside < 0.01 && f.turn < 2, `${v.id} at ${f.time} slides or spins: ${JSON.stringify(f)}`);
    }
  }
  off.sort((a, b) => a - b);
  assert(pictures > 2e6);
  assert(off[off.length >> 1] < 0.5 && off[Math.floor(off.length * 0.99)] < 3, "the way strays from the reports");
});

const report = (time, x, speed, more) => ({ time, x, z: 0, angle: 90, speed, line: "9", to: "Pasila", ...more });
const stream = (...points) => ({ id: "v", mode: "tram", points, pose: {} });

test("the last second of braking sets the pace beyond the final report", () => {
  const v = stream(report(0, 0, 10), report(3, 21, 4));
  const { pace: before } = interpolate(v, 2, false);
  const { pace, x } = interpolate(v, 3, false);
  const after = interpolate(v, 4, false);
  assert(before > pace && pace > after.pace);
  assert(Math.abs(after.pace - (2 * pace - before)) < 1e-9);
  assert(Math.abs(after.x - x - (pace + after.pace) / 2) < 1e-9);
  assert.equal(interpolate(v, 6, false).pace, 0);
});

test("a vehicle stands still at its stop although its fixes wander", () => {
  const v = stream(report(0, 0, 8), report(3, 18, 4), report(6, 24, 0), report(9, 24.8, 0), report(12, 23.6, 0), report(15, 24.4, 0));
  const { x, angle } = pose(v, 6.5).vehicle;
  assert(Math.abs(x - 24) < 1.5);
  for (let t = 6.5; t < 15; t += 0.1) assert.deepEqual([pose(v, t).vehicle.x, pose(v, t).vehicle.angle], [x, angle]);
});

test("a late report is caught up without a jolt, a step back or a slide", () => {
  for (const [late, place, side] of [[4, 82, 0], [6, 60, 0], [9, 120, 1.5], [5, 40, -2]]) {
    const v = stream(report(0, 0, 10), report(1, 10, 10), report(2, 20, 10));
    const arrive = 2 + late, found = [];
    const look = (s, time) => {
      if (time >= arrive && s.points.length === 3) {
        for (let k = 0; k < 40; k++) s.points.push(report(arrive - 1 + k, place + 10 * k, 10, { z: side, delay: k }));
      }
      const seen = pose(s, time, true);
      // The motion clock can still be before the outage, even with newer fixes.
      const current = s.points.findLast((p) => p.time <= time - s.shown.late);
      assert.equal(seen.vehicle.time, current.time);
      assert.equal(seen.vehicle.delay, current.delay);
      return seen;
    };
    const end = arrive + 30;
    drive(v, { from: 0, to: end, look, found: (f) => found.push(f) });
    const worst = (key) => Math.max(...found.map((f) => f[key]));
    assert(worst("gain") < 3 / 60 && worst("back") < 1e-3 && worst("aside") < 0.01, `${late} s late: ${worst("gain") * 60} m/s2`);
    const { vehicle } = pose(v, end, true), due = place + 10 * (end - arrive + 1);
    assert(Math.abs(vehicle.x - due) < 0.5 && Math.abs(vehicle.z - side) < 0.1, `${late} s late: ${vehicle.x} instead of ${due}`);
  }
});

test("two buses with one number are two buses", () => {
  const rows = recording().filter(([, , id]) => id === "17-18"), fleet = fleetOf(rows);
  assert.deepEqual([...fleet.keys()].sort(), ["17-18", "17-18/74"]);
  for (const { points } of fleet.values()) {
    assert.equal(new Set(points.map((p) => p.line)).size, 1);
    for (let i = 1; i < points.length; i++) assert(Math.hypot(points[i].x - points[i - 1].x, points[i].z - points[i - 1].z) < 30 * (points[i].time - points[i - 1].time) + 5);
  }
  // Whoever changes line at a terminus stays the same bus.
  const row = (time, line, lat) => [time, "bus", "12-1", line, "Centre", lat, 24.94, 0, 5, 0];
  assert.deepEqual([...fleetOf([row(1, "67", 60.17), row(4, "68", 60.1702), row(400, "69", 60.25)]).keys()], ["12-1"]);
});

test("the recording can be left and entered at any moment, in any order", () => {
  let seed = 3;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  for (const v of fleetOf(recording()).values()) {
    const from = v.points[0].time, long = v.points.at(-1).time - from;
    for (let k = 0; k < 24; k++) {
      const start = from + random() * long;
      for (let t = start; t < start + 0.1; t += 1 / 30) {
        const seen = pose(v, t)?.vehicle;
        if (seen) assert(Number.isFinite(seen.x + seen.z + seen.angle), `${v.id} at ${t}`);
      }
    }
  }
});
