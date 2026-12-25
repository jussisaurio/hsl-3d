import test from "node:test";
import assert from "node:assert/strict";
import { PerspectiveCamera } from "three";
import { clearView } from "../domain/camera.js";
import { coachGrade } from "../domain/coach-grade.js";
import { bridgePart } from "../domain/monuments.js";
import { tileSize } from "../domain/grid.js";
import { suspend } from "../domain/suspension.js";
import { tilt } from "../presentation/rider-head.js";
import { bodyLean } from "../simulation/body-lean.js";
import { passBy } from "../simulation/pass-by.js";
import { cabinSway } from "../simulation/cabin-sway.js";
import { jolt, roll } from "../simulation/rail-tremor.js";
import { offset, part, rejoin } from "../simulation/rejoin.js";
import { interpolate } from "../timeline.js";
import { roadAlong } from "../terrain.js";
import { layGround } from "../tools/ride-feel.js";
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

test("a bus without reports goes round one that stands in its way, and comes back", () => {
  const parked = { mode: "bus", x: 1, z: -60, angle: 0, pace: 0 }, reports = [{}];
  const drive = (others) => {
    const shown = { time: 0, pace: 8, late: 5 }, out = [];
    let turn = 0, last = 0;
    for (let i = 0; i < 60 * 16; i++) {
      shown.time = i / 60;
      const pose = { mode: "bus", x: 0, z: -8 * shown.time, angle: 0, pace: 8 };
      passBy({ shown, points: reports, cursor: 0 }, pose, others);
      const angle = (pose.angle + 180) % 360 - 180;
      turn = Math.max(turn, Math.abs(angle - last) * 60);
      last = angle;
      out.push(pose);
    }
    return { out, turn };
  };
  const { out, turn } = drive([parked]), beside = out.filter((p) => Math.abs(p.z - parked.z) < 12);
  assert(beside.length > 100 && beside.every((p) => Math.abs(p.x - parked.x) > 2.5), "drives through it");
  assert(turn < 40 && Math.abs(out.at(-1).x) < 0.05, `${turn} degrees/s, ends ${out.at(-1).x} m aside`);
  assert(drive([{ ...parked, pace: 5 }]).out.every((p) => p.x === 0), "gives way to one that drives");
});

test("vehicles keep to the deck where it bends and where they turn onto it", async () => {
  await layGround();
  const level = (x, z, heading, up) => roadAlong(Math.sin(-heading * Math.PI / 180), Math.cos(heading * Math.PI / 180))(x, z, up);
  // Naurissalmen silta, 9 m beside the axis at a bend of its deck.
  for (let i = 0; i <= 40; i++) assert(level(4339 - i * 0.4, -1760.4 + i * 0.26, 238) > 5.8, `falls through at ${i}`);
  // Pasilansilta: the nose of a tram that still heads across, and somebody below.
  const deck = level(-245.5, -2653.8, 239), nose = level(-254.8, -2648.2, 239, deck);
  assert(Math.abs(nose - deck) < 1 && deck - level(-254.8, -2648.2, 239, 27) > 1.5);
  const v = { mode: "tram", x: -245.5, z: -2653.8, angle: 239.4 }, yaw = -v.angle * Math.PI / 180, road = roadAlong(Math.sin(yaw), Math.cos(yaw));
  assert(coachGrade(v, yaw, 27.6, road, road(v.x, v.z)).slope > 0, "dips on the way up");
});

test("no house stands on the tracks at the end of the bridge", () => {
  const west = Math.floor(3963 / tileSize) * tileSize, north = Math.floor(466 / tileSize) * tileSize, corner = (x, z) => ({ x: x - west, y: z - north });
  assert(bridgePart(west, north, [corner(3953, 460), corner(3966, 457), corner(3972, 472), corner(3958, 475)]));
  assert(!bridgePart(west, north, [corner(3990, 460), corner(4000, 457), corner(3995, 472)]));
});

test("ground below the windows does not lift the view behind a vehicle, higher ground does", () => {
  const at = (rise) => clearView(0, 0, 0, 0.2, 36, true, () => -Infinity, {}, 1 / 60, (x, z) => z > 3 && z < 8 ? rise : 0, false, { ahead: { x: 0, z: -5 }, settle: (_, target) => target }).angle;
  assert(Math.abs(at(1.5) - 0.2) < 1e-6);
  assert(at(5) > 0.4);
});

test("a compass that jumps does not turn a tram, and a real bend still does", () => {
  // As tram 40-644 at Laajasalo: straight on, with a heading 40 to 56 degrees off now and then.
  const turning = (points, mode) => {
    const stream = { id: "t", mode, pose: {}, points };
    let last, most = 0;
    for (let t = points[0].time; t < points.at(-1).time; t += 1 / 60) {
      const { angle } = interpolate(stream, t, false);
      if (last !== undefined) most = Math.max(most, Math.abs((angle - last + 540) % 360 - 180) * 60);
      last = angle;
    }
    return most;
  };
  const way = (heading, speed = 10) => { let x = 0, z = 0; return Array.from({ length: 12 }, (_, i) => {
    const a = heading(i) * Math.PI / 180, p = { time: 1 + 3 * i, x, z, speed, headingKnown: true, line: "12", to: "East" };
    x += Math.sin(a) * speed * 3;
    z -= Math.cos(a) * speed * 3;
    return p;
  }); };
  const straight = way(() => 78), jumps = { 3: 134, 6: 118, 9: 25 };
  assert(turning(straight.map((p, i) => ({ ...p, angle: jumps[i] ?? 78 })), "tram") < 3);
  // A quarter circle of 40 m radius within 9 s at 7 m/s.
  const bend = (i) => Math.max(0, Math.min(90, (i - 3) * 30)), curve = way((i) => bend(i) + (i >= 3 && i < 6 ? 15 : 0), 7);
  assert(turning(curve.map((p, i) => ({ ...p, angle: bend(i) })), "tram") > 9);
  // A train that creeps into a station cannot swing its nose either.
  const creeping = way(() => 27, 1).map((p, i) => ({ ...p, angle: i % 2 ? 24 : 30 }));
  assert(turning(creeping, "train") < 1.5);
});
