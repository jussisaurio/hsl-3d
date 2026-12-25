import test from "node:test";
import assert from "node:assert/strict";
import { farMotion } from "../infrastructure/far-motion.js";
import { fleetOf, layRails, pose, recording } from "../tools/glide-check.js";

layRails();
const far = { x: 150, z: -200, distance: 5000 };
function run(eye, seconds, watch) {
  const fleet = [...fleetOf(recording()).values()], start = fleet[0].points[0].time + 60;
  let calls = 0;
  const observe = farMotion((v, { time, online }) => { calls++; return pose(v, time, online)?.vehicle; });
  for (let i = 0; i < seconds * 60; i++) {
    const frame = { time: start + i / 60, online: false, eye };
    calls = 0;
    watch(i, fleet.map((v) => [v, observe(v, frame)]), calls);
  }
}

test("far vehicles are placed in turns and stay where they would be", () => {
  const exact = fleetOf(recording());
  let most = 0, worst = 0;
  run(far, 12, (i, seen, calls) => {
    assert(calls <= 130 || i > 20, `${calls} placed in picture ${i}`);
    if (i > 20) most = Math.max(most, calls);
    for (const [v, vehicle] of seen) {
      const real = pose(exact.get(v.id), [...exact.values()][0].points[0].time + 60 + i / 60)?.vehicle;
      if (i > 20 && vehicle && real && v.mode !== "ferry") worst = Math.max(worst, Math.hypot(vehicle.x - real.x, vehicle.z - real.z));
    }
  });
  assert(most < 100, `${most} placed in one picture`);
  assert(worst < 0.5, `${worst} m off`);
});

test("whoever is ridden or followed is placed in every picture, however far the eye", () => {
  const { id } = fleetOf(recording()).values().next().value;
  let exact = 0;
  run({ ...far, pinned: id }, 2, (i, seen) => { if (seen.find(([v]) => v.id === id)[0].placed === seen[0][0].drawn) exact++; });
  assert.equal(exact, 120);
});

test("near vehicles are placed in every picture, and a pause places them all", () => {
  let near = 0;
  run({ x: 150, z: -200, distance: 100 }, 1, (i, seen, calls) => {
    if (i < 20) return;
    const close = seen.filter(([, p]) => p && Math.hypot(p.x - 150, p.z + 200) < 750).length;
    near = Math.max(near, close);
    assert(calls >= close);
  });
  assert(near > 20);
  const [v] = fleetOf(recording()).values(), time = v.points[0].time + 60;
  const streams = [...fleetOf(recording()).values()].slice(0, 200), observe = farMotion((s, f) => pose(s, f.time)?.vehicle);
  for (let i = 0; i < 8; i++) { const frame = { time, online: false, eye: far }; for (const s of streams) observe(s, frame); }
  assert(streams.every((s) => s.placed === time || !pose(s, time)));
});
