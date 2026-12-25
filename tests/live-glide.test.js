import test from "node:test";
import assert from "node:assert/strict";
import { offset, part, rejoin } from "../simulation/rejoin.js";
import { drive, layRails, liveFeed, recording } from "../tools/glide-check.js";
import { interpolate } from "../timeline.js";

test("late, missing and corrected reports of a live feed do not show as jumps", () => {
  layRails();
  let seed = 7, pictures = 0, hard = 0;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  for (const run of liveFeed(recording(), random)) {
    const { id } = run.stream, result = drive(run.stream, run);
    // The reports of 12-1511 leap by 380 m themselves.
    if (id === "12-1511") continue;
    pictures += result.frames;
    for (const f of result.faults) {
      const at = `${id} at ${f.time.toFixed(2)}`;
      if (f.gain > 3 / 60) hard++;
      assert(f.jump < 0.05 && f.aside < 0.05, `${at} jumps: ${JSON.stringify(f)}`);
      assert(f.back < 1e-3, `${at} moves back ${f.back} m`);
      assert(f.turn < 3 || run.stream.mode === "train" && Math.abs(f.turn - 180) < 3, `${at} turns ${f.turn} degrees`);
    }
  }
  assert(pictures > 3e6 && hard < pictures / 5000, `${hard} of ${pictures} pictures above 3 m/s2`);
});

test("after an outage a bus drives round the corner late instead of across the block", () => {
  // North for 200 m, then east, at 10 m/s. The reports of 8 to 27 s are lost.
  const spot = (t) => t < 20 ? [0, -10 * t, 0] : [10 * (t - 20), -200, 90];
  const report = (t) => { const [x, z, angle] = spot(t); return { time: t, x, z, angle, speed: 10, line: "1", to: "East" }; };
  const bus = { id: "b", mode: "bus", pose: {}, points: [] };
  let next = 0, late = 0;
  for (let t = 1; t < 110; t += 1 / 60) {
    for (; next <= t + 2; next++) if (next < 8 || next > 27) bus.points.push(report(next));
    const { x, z } = interpolate(bus, t, true);
    if (t > 32) assert(Math.min(Math.abs(x), Math.abs(z + 200)) < 30, `off the street at ${t.toFixed(1)}: ${x.toFixed(0)}, ${z.toFixed(0)}`);
    late = Math.hypot(x - spot(t)[0], z - spot(t)[1]);
  }
  assert(late < 1, `still ${late.toFixed(1)} m behind after 80 s`);
});

test("a bus that must go another way than it faces turns in a circle, not on the spot", () => {
  // The new way leads off at 75 degrees to where it is going now, walking pace.
  const was = { x: 0, z: 0, angle: 75, course: 75, speed: 2 }, now = { x: 6, z: 4, angle: 0, pace: 2 };
  const shown = { ...offset, x: 0, z: 0, angle: 0, pace: 2, speed: 2 };
  part(shown, was, now);
  let last = shown.lean, most = 0, end;
  for (let i = 1; i < 60 * 40; i++) {
    Object.assign(shown, { x: 6, z: 4 - i / 30, angle: 0, pace: 2 });
    rejoin(shown, 1 / 60, 0);
    const turn = Math.abs(Math.atan(shown.lean) - Math.atan(last)) * 180 / Math.PI;
    if (shown.speed > 0.1) most = Math.max(most, turn / (shown.speed / 60));
    last = shown.lean;
    end = Math.hypot(shown.dx, shown.dz);
  }
  assert(most < 7, `turns ${most.toFixed(1)} degrees in a metre`);
  assert(end < 0.1, `${end.toFixed(1)} m beside its way after 40 s`);
});
