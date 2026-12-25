import test from "node:test";
import assert from "node:assert/strict";
import { PerspectiveCamera } from "three";
import { suspend } from "../domain/suspension.js";
import { tilt } from "../presentation/rider-head.js";
import { bodyLean } from "../simulation/body-lean.js";
import { cabinSway } from "../simulation/cabin-sway.js";
import { jolt, roll } from "../simulation/rail-tremor.js";
import { offset, part, rejoin } from "../simulation/rejoin.js";
import { fleetOf, layRails, pose, recording } from "../tools/glide-check.js";

const dt = 1 / 60;
// The height a body has over a road, picture by picture.
const over = (road, pace, step, until = 12) => {
  const v = { clock: 0 }, out = [];
  for (let i = 0; i < until / dt; i++) {
    v.clock = i * dt;
    out.push(suspend(v, "level", road(i * dt), pace, step));
  }
  return out;
};
const hardest = (list) => {
  let most = 0;
  for (let i = 2; i < list.length; i++) most = Math.max(most, Math.abs(list[i] - 2 * list[i - 1] + list[i - 2]) / dt / dt);
  return most;
};

test("springs round off a kink and a step, and follow a climb without lag", () => {
  const kink = (t) => Math.max(0, t - 3), step = (t) => t < 3 ? 0 : 0.8;
  // A critically damped spring takes a change of 1 m/s with 2 * pace at most.
  assert(hardest(over(kink, 2.5, 0.12)) < 5 && hardest([...Array(720)].map((_, i) => kink(i * dt))) > 50);
  const climbs = over(kink, 2.5, 0.12), climbed = over(step, 2.5, 0.12);
  assert(Math.abs(climbs.at(-1) - kink(12 - dt)) < 0.005, "lags behind on the climb");
  assert(hardest(climbed) < 5 && Math.abs(climbed.at(-1) - 0.8) < 0.005);
});

test("springs do nothing without a clock, at rest and after a cut in time", () => {
  assert.equal(suspend({}, "level", 7, 2.5), 7);
  const v = { clock: 1 };
  suspend(v, "level", 1, 2.5);
  for (let i = 1; i < 60; i++) assert.equal(suspend(Object.assign(v, { clock: 1 + i * dt }), "level", 1, 2.5), 1);
  assert.equal(suspend(Object.assign(v, { clock: 90 }), "level", 4, 2.5), 4);
  // Asked twice for one picture it answers the same.
  v.clock += dt;
  assert.equal(suspend(v, "level", 4.05, 2.5), suspend(v, "level", 4.05, 2.5));
});

test("a vehicle that changes its way begins to steer and to turn its nose gently", () => {
  const was = { x: 3, z: 0, angle: 4, course: 0, speed: 10 }, shown = { ...offset, x: 0, z: 0, angle: 0, pace: 10, speed: 10 };
  part(shown, was, { x: 0, z: 0, angle: 0, pace: 10 });
  let last = 4, rate = 0, most = 0;
  for (let i = 1; i < 600; i++) {
    Object.assign(shown, { x: 0, z: -10 * i * dt, angle: 0, pace: 10 });
    rejoin(shown, dt, 0);
    const now = (shown.angle + 180) % 360 - 180, turn = (now - last) / dt;
    most = Math.max(most, Math.abs(turn - rate));
    last = now;
    rate = turn;
  }
  assert(most < 3, `its turning changes by ${most.toFixed(1)} degrees/s in one picture`);
  assert(Math.hypot(shown.dx, shown.dz) < 0.05);
});

test("the track shakes trams and trains by the metre, not a bus and not at a stop", () => {
  let most = 0;
  for (let way = 0; way < 400; way += 0.05) {
    most = Math.max(most, Math.abs(jolt("tram", way, 14)), Math.abs(jolt("train", way, 30)), Math.abs(roll(way, 30)));
    assert.equal(jolt("bus", way, 14), 0);
    assert.equal(jolt("tram", way, 0), 0);
    assert.equal(Math.abs(roll(way, 0)), 0);
  }
  assert(most > 0.4 && most <= 1.3, `${most}`);
});

test("body and head move on every tram of the recording, but less than makes anybody ill", () => {
  layRails();
  const camera = new PerspectiveCamera();
  let head = 0, tip = 0, body = 0, seen = 0;
  for (const stream of fleetOf(recording()).values()) {
    if (stream.mode !== "tram" || seen++ > 12) continue;
    const sway = cabinSway(), from = stream.points[0].time;
    for (let t = from; t < Math.min(from + 100, stream.points.at(-1).time); t += dt) {
      const v = pose(stream, t)?.vehicle;
      if (!v) continue;
      sway.update(v, (t % 1e4) * 1000);
      camera.position.set(0, 0, 0);
      camera.quaternion.identity();
      tilt(camera, sway.lean);
      head = Math.max(head, camera.position.length());
      tip = Math.max(tip, 2 * Math.acos(Math.min(1, camera.quaternion.w)));
      body = Math.max(body, Math.abs(bodyLean(v, -v.angle * Math.PI / 180, t).roll));
    }
  }
  const degrees = 180 / Math.PI;
  assert(head > 0.005 && head < 0.06, `head moves ${head} m`);
  assert(tip * degrees < 1.2 && body * degrees > 0.1 && body * degrees < 2.1, `${tip * degrees}, ${body * degrees}`);
});
