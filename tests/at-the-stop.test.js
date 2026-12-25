import test from "node:test";
import assert from "node:assert/strict";
import { bodyLean } from "../simulation/body-lean.js";
import { passBy } from "../simulation/pass-by.js";
import { interpolate } from "../timeline.js";
import { routeCode } from "../presentation/vehicle-signs.js";
import { createFleetSampler } from "../infrastructure/fleet-sampler.js";
import { streetSampling } from "../application/street-frame.js";

// A street to the north with its stop on the right. The pole stands some metres east
// of the way that the receiver reports.
const drive = ({ halts = true, pole = 4.5, ahead = Infinity, mode = "bus" }) => {
  const stops = [{ mode: "bus", x: pole, z: -200, angle: -Math.PI / 2, services: ["55"] }];
  const report = (time) => {
    // 10 m/s, braking from 15 s on, at rest from 25 to 40 s, 10 m/s again from 50 s.
    const v = !halts ? 10 : time < 15 ? 10 : time < 25 ? 25 - time : time < 40 ? 0 : Math.min(10, time - 40);
    const way = !halts ? 10 * time : time < 15 ? 10 * time : time < 25 ? 200 - (25 - time) ** 2 / 2 : time < 40 ? 200 : time < 50 ? 200 + (time - 40) ** 2 / 2 : 250 + 10 * (time - 50);
    return { time, x: 0, z: -way, angle: 0, headingKnown: true, speed: v, line: "55", to: "North" };
  };
  const stream = { id: "1", mode, pose: {}, points: [] }, out = [];
  let next = 0;
  for (let t = 1; t < 58; t += 1 / 30) {
    for (; next < 61 && next <= t + ahead; next++) stream.points.push(report(next));
    const pose = interpolate(stream, t, true);
    pose.mode = mode;
    if (mode === "bus") passBy(stream, pose, [], stops);
    out.push({ t, x: pose.x, z: pose.z, angle: (pose.angle + 540) % 360 - 180, pace: pose.pace, signal: pose.signal, brakes: pose.brakes });
  }
  return out;
};
const flank = 1.25;

test("a bus halts beside its pole, along the kerb, and stands still there", () => {
  for (const ahead of [Infinity, 3]) for (const pole of [0.5, 2, 4.5]) {
    const at = `pole ${pole}, ${ahead} s known`, run = drive({ ahead, pole }), rest = run.filter((p) => p.t > 26 && p.t < 39.5);
    const gap = pole - rest[0].x - flank;
    assert(gap > 0.5 && gap < 2.2, `${at}: ${gap.toFixed(2)} m from the pole`);
    assert(Math.abs(rest[0].angle) < 4, `${at}: slants by ${rest[0].angle.toFixed(1)} degrees`);
    for (const p of rest) assert(Math.hypot(p.x - rest[0].x, p.z - rest[0].z) < 1e-6, `${at}: slides at rest`);
    // No quicker to the side than a driver would.
    for (let i = 2; i < run.length; i++) assert(Math.abs(run[i].x - 2 * run[i - 1].x + run[i - 2].x) * 900 < 3.6, `${at}: thrown aside at ${run[i].t.toFixed(1)}`);
    assert(Math.abs(run.at(-1).x) < 0.05, `${at}: does not come back`);
  }
});

test("it stays at the kerb while the clock stands still, and is moved only once", () => {
  const stops = [{ mode: "bus", x: 4.5, z: -100, angle: -Math.PI / 2, services: ["55"] }];
  const points = [0, 1, 2, 3].map((time) => ({ time, x: 0, z: -100, angle: 0, headingKnown: true, speed: 0, line: "55", to: "North" }));
  const stream = { id: "1", mode: "bus", pose: {}, points };
  const place = () => { const pose = interpolate(stream, 1.5, true); pose.mode = "bus"; passBy(stream, pose, [], stops); return pose; };
  const { x } = place();
  assert(x > 1);
  for (let i = 0; i < 3; i++) assert.equal(place().x, x);
  passBy(stream, stream.pose, [], stops);
  assert.equal(stream.pose.x, x);
});

test("a bus that drives past a stop, or belongs to another one, is left alone", () => {
  for (const run of [drive({ halts: false }), drive({ halts: false, ahead: 3 }), drive({ pole: 12 })])
    for (const p of run) assert(Math.abs(p.x) < 1e-6 && !p.signal);
});

test("it blinks to the right before it halts and to the left before it leaves", () => {
  for (const ahead of [Infinity, 3]) {
    const run = drive({ ahead }), during = (from, to) => run.filter((p) => p.t > from && p.t < to).map((p) => p.signal);
    assert(during(20, 24).every((s) => s === 1), "right while it draws in");
    assert(during(26, 36).every((s) => s === 0), "dark while it stands");
    assert(during(38.5, 42).every((s) => s === -1), "left before it pulls out");
    assert(during(52, 57).every((s) => s === 0));
  }
});

test("brake lights follow the drawn vehicle and hold at a halt", () => {
  for (const mode of ["bus", "tram"]) {
    const run = drive({ mode }), lit = (from, to) => run.filter((p) => p.t > from && p.t < to).map((p) => p.brakes);
    assert(lit(5, 13).every((b) => !b) && lit(41, 57).every((b) => !b), "dark on the way");
    assert(lit(16.5, 39).every((b) => b), "lit while it slows down and stands");
  }
});

test("a body settles a little towards open doors and rises again", () => {
  for (const mode of ["bus", "tram"]) {
    const v = { mode, x: 0, z: 0, pace: 0 }, reach = mode === "bus" ? 0.0071 : 0.0026;
    let low = 0, last = 0, jump = 0;
    for (let i = 0; i < 60 * 9; i++) {
      const s = bodyLean(v, 0, 1 + i / 60, i > 60 && i < 60 * 5 ? 1 : 0);
      low = Math.min(low, s.roll);
      jump = Math.max(jump, Math.abs(s.roll - last));
      last = s.roll;
      assert(s.drop >= 0 && s.drop < 0.0093);
    }
    assert(low < -0.9 * reach + 0.0002 && low > -reach, `${mode} ${low}`);
    assert(jump < 0.0003 && Math.abs(last) < 1e-4);
  }
});

test("the indicators travel with the second glyph and leave the line readable", () => {
  const row = [], target = { setXYZW: (i, ...values) => { row.splice(0, 4, ...values); } };
  routeCode(target, 0, "55K", true, false, 1);
  const [a, right, c] = row;
  routeCode(target, 0, "55K", true, false, -1);
  const left = row[1];
  routeCode(target, 0, "55K");
  assert.deepEqual([a & 63, right & 63, left & 63, c], [row[0], row[1], row[1], row[2]]);
  assert.deepEqual([right >> 6, left >> 6, row[1] >> 6], [1, 2, 0]);
});

test("the bus comes to the kerb for whoever looks on, follows it or sits in it", async () => {
  const stops = [{ mode: "bus", x: 4.5, z: -100, angle: -Math.PI / 2, services: ["55"] }];
  const register = { revision: 1, nearest: () => stops };
  const halt = async (eye) => {
    const points = Array.from({ length: 20 }, (_, time) => ({ time, x: 0, z: -Math.min(100, 10 * time), angle: 0, headingKnown: true, speed: time < 10 ? 10 : 0, line: "55", to: "North" }));
    const stream = { id: "1", mode: "bus", pose: {}, points };
    const sample = createFleetSampler((v, frame) => { const pose = interpolate(v, frame.time, true); if (pose) pose.mode = "bus"; return pose; }, register);
    // The steering arrives with the first bus.
    sample(new Map([["1", stream]]), { online: true, time: 0, batch: 1 }, { x: 0, z: 0, ...eye });
    await new Promise((resolve) => setTimeout(resolve, 60));
    let blinked = false;
    for (let time = 0; time < 15; time += 1 / 30) { sample(new Map([["1", stream]]), { online: true, time, batch: 1 }, { x: 0, z: -90, ...eye }); blinked ||= stream.pose.signal === 1; }
    return { x: stream.pose.x, blinked };
  };
  const street = { distance: 20, elevation: 0.2 };
  const beside = await halt(streetSampling(street)), aboard = await halt(streetSampling({ ...street, selected: "1" }));
  assert(beside.x > 1.5 && beside.blinked, JSON.stringify(beside));
  assert(aboard.x > 1.5 && aboard.blinked, JSON.stringify(aboard));
  const high = await halt(streetSampling({ ...street, distance: 900 }));
  assert.equal(high.x, 0);
});
