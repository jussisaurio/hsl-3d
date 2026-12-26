import test from "node:test";
import assert from "node:assert/strict";
import { PerspectiveCamera, Vector3 } from "three";
import { spring } from "../domain/spring.js";
import { voyage } from "../domain/voyage.js";
import { clearView } from "../domain/camera.js";
import { regionalStart } from "../domain/projection.js";
import { createCameraMotion } from "../application/camera-motion.js";
import { createRideMotion } from "../application/ride-motion.js";
import { createCameraInput } from "../application/camera-input.js";
import { WalkLens, RideLens } from "../application/camera-lens.js";
import { Session } from "../application/session.js";
import { createCameraBlend } from "../presentation/camera-blend.js";

const frame = 1000 / 60;
const near = (a, b, slack = 1e-6) => assert(Math.abs(a - b) <= slack, a + " differs from " + b);

function fixture({ still = false, distance = 500, wall = Infinity } = {}) {
  const session = new Session();
  let motion, hand = false, ship = false;
  const orbit = {
    x: 0, z: 0, yaw: 0.4, elevation: 0.7, distance, targetDistance: distance,
    shift(dx, dz) { this.x += dx; this.z += dz; },
  };
  const move = (right, back) => {
    orbit.x = Math.min(wall, orbit.x + right * Math.cos(orbit.yaw) + back * Math.sin(orbit.yaw));
    orbit.z += back * Math.cos(orbit.yaw) - right * Math.sin(orbit.yaw);
  };
  const input = createCameraInput({
    session, orbit, walk: new WalkLens(), ride: new RideLens(), fly: { zoom() {} },
    viewport: { width: 1200, height: 800, left: 0, top: 0, shiftX: 0, shiftY: 0, fov: 45 },
    shipTracked: () => ship, now: () => 0, moveGround: move, gestureWork() {}, zoomWork() {}, lookedAround() {},
    motion: () => motion,
  });
  motion = createCameraMotion({
    orbit, input, session, move, still, held: () => hand, tracked: () => ship,
    roof: () => -Infinity, ground: () => 0, zoomWork() {}, now: () => 0,
  });
  return { motion, orbit, input, session, press(on) { hand = on; } };
}
// Speed per frame of one reading, for as long as something moves.
function record({ motion }, read, frames = 200) {
  const speeds = [];
  let before = read();
  for (let i = 0; i < frames; i++) {
    motion.step(frame);
    const now = read();
    speeds.push(now - before);
    before = now;
  }
  return speeds;
}

test("a spring settles without overshoot, also after one very late frame", () => {
  for (const dt of [1 / 120, 1 / 60, 0.3]) {
    const s = { value: 0, speed: 0 };
    for (let i = 0; i < 6 / dt; i++) {
      const before = s.value;
      spring(s, 1, 9, dt);
      assert(s.value >= before && s.value <= 1);
    }
    near(s.value, 1);
  }
});

test("a flight rises, turns the short way, lands exactly and stays below the regional map", () => {
  const from = { x: 0, z: 0, distance: 900, elevation: 0.6, yaw: 3 };
  for (const to of [
    { x: 800, z: -300, distance: 70, elevation: 0.2, yaw: -3 },
    { x: 9000, z: 2000, distance: 400, elevation: 0.5, yaw: 1 },
    { x: 0, z: 0, distance: 60, elevation: 0.5, yaw: 3 },
  ]) {
    const flight = voyage(from, to), shot = {};
    let previous, pace = 0, peak = 0;
    for (let i = 0; i <= 400; i++) {
      const done = flight.sample(i / 400, shot);
      assert.equal(done, i === 400);
      assert(shot.distance < regionalStart);
      assert(Math.abs(shot.yaw - 3) <= Math.PI);
      if (previous) {
        const step = Math.hypot(shot.x - previous.x, shot.z - previous.z) / shot.distance +
          Math.abs(Math.log(shot.distance / previous.distance));
        assert(Math.abs(step - pace) < 0.006, "no kink");
        pace = step;
      }
      peak = Math.max(peak, shot.distance);
      previous = { ...shot };
    }
    near(shot.x, to.x);
    near(shot.z, to.z);
    near(shot.distance, to.distance);
    if (to.x > 5000) assert(peak > 2000);
  }
});

test("a released drag glides on at its own speed, and a resting hand leaves the city still", () => {
  for (const rest of [0, 8]) {
    const f = fixture();
    f.press(true);
    f.motion.step(frame);
    let x = 300, last;
    for (let i = 0; i < 12; i++) {
      const before = f.orbit.x;
      f.input.gestures.drag(x, 500, x - 9, 500);
      x -= 9;
      f.motion.step(frame);
      last = f.orbit.x - before;
    }
    for (let i = 0; i < rest; i++) f.motion.step(frame);
    f.press(false);
    const speeds = record(f, () => f.orbit.x);
    if (rest) {
      assert(speeds.every((v) => v === 0));
      continue;
    }
    near(speeds[0], last, 0.08 * Math.abs(last));
    for (let i = 1; i < speeds.length; i++) assert(Math.abs(speeds[i]) <= Math.abs(speeds[i - 1]) + 1e-12);
    assert.equal(speeds.at(-1), 0);
    assert(!f.motion.moving);
  }
});

test("touching the map stops every motion within the same frame", () => {
  for (const begin of [
    (f) => f.motion.voyage({ x: 400, z: 0, distance: 100, elevation: 0.3, yaw: 0 }),
    (f) => f.input.glide(0.3),
    (f) => f.input.nudge(1, 0),
  ]) {
    const f = fixture();
    begin(f);
    for (let i = 0; i < 6; i++) f.motion.step(frame);
    f.motion.stop();
    f.press(true);
    f.motion.step(frame);
    const before = { ...f.orbit };
    for (let i = 0; i < 5; i++) f.motion.step(frame);
    for (const key of ["x", "z", "yaw", "distance", "elevation"]) assert.equal(f.orbit[key], before[key]);
  }
});

test("wheel notches zoom on the point under the pointer in one motion", () => {
  const f = fixture();
  const at = () => {
    const [dx, dz] = f.input.offset(900, 250, f.orbit.distance);
    return [f.orbit.x + dx * f.orbit.distance, f.orbit.z + dz * f.orbit.distance];
  };
  const [x, z] = at();
  let speed = 0;
  for (let i = 0; i < 90; i++) {
    if (i < 30 && i % 6 === 0) f.input.gestures.zoom(0.8, 900, 250);
    const before = f.orbit.distance;
    f.motion.step(frame);
    if (i === 0) assert(f.orbit.distance < before, "answers on the next frame");
    const now = Math.log(before / f.orbit.distance);
    assert(now >= 0 && Math.abs(now - speed) < 0.03);
    speed = now;
    const [a, b] = at();
    near(a, x, 1e-6);
    near(b, z, 1e-6);
  }
  near(f.orbit.distance, 500 * 0.8 ** 5, 1e-6);
});

test("buttons turn and tilt the map smoothly by the exact amount, by the short way", () => {
  const f = fixture();
  f.orbit.yaw = 6;
  f.input.centre();
  const speeds = record(f, () => f.orbit.yaw);
  assert(speeds.every((v) => v >= 0));
  assert(Math.max(...speeds) < 0.06);
  near(f.orbit.yaw, 2 * Math.PI, 1e-3);
});

test("walking answers at once, reaches its speed, stops at a wall and never turns back", () => {
  const f = fixture({ wall: 1.2 });
  f.orbit.yaw = 0;
  f.session.navigate("walk");
  f.motion.step(frame);
  const speeds = [];
  for (let i = 0; i < 120; i++) {
    const before = f.orbit.x;
    if (i < 90) f.motion.push(1.7 * frame / 1000, 0);
    f.motion.step(frame);
    speeds.push((f.orbit.x - before) / (frame / 1000));
  }
  assert(speeds[0] > 0.2);
  assert(speeds[25] > 1.6);
  assert(speeds.every((v) => v >= 0 && v <= 1.7001));
  near(f.orbit.x, 1.2);
  assert(!f.motion.moving);
});

test("the head of a walker takes a kerb without a jump and rests when the walker does", () => {
  const f = fixture();
  const camera = new PerspectiveCamera(68, 1.5);
  let x = 0, last;
  const place = (y) => {
    camera.position.set(x, y + 1.7, 0);
    camera.rotation.set(0, 0, 0, "YXZ");
    f.motion.walk(camera, 0, frame / 1000);
  };
  for (let i = 0; i < 240; i++) {
    if (i > 10 && i < 180) x += 1.7 * frame / 1000;
    place(x > 2 ? 0.16 : 0);
    if (last !== undefined) assert(Math.abs(camera.position.y - last) < 0.022);
    last = camera.position.y;
  }
  near(camera.position.y, 1.86, 1e-3);
  near(camera.rotation.z, 0, 1e-4);
});

test("reduced motion cuts instead of flying and keeps the head level", () => {
  const f = fixture({ still: true });
  assert.equal(f.motion.voyage({ x: 1, z: 1, distance: 50, elevation: 0.3, yaw: 0 }), false);
  f.input.nudge(0.5, 0);
  near(f.orbit.yaw, 0.9);
  const camera = new PerspectiveCamera(68, 1.5);
  for (let i = 0; i < 60; i++) {
    camera.position.set(i * 0.05, 1.7, 0);
    camera.rotation.set(0, 0, 0, "YXZ");
    f.motion.walk(camera, 0, frame / 1000);
    near(camera.position.y, 1.7);
    assert.equal(camera.rotation.z, 0);
  }
});

test("a change of view carries position, direction, lens and speed over", () => {
  const camera = new PerspectiveCamera(45, 1.5);
  const blend = createCameraBlend(camera, () => -Infinity);
  const dt = frame / 1000, last = new Vector3(), look = new Vector3(), gaze = new Vector3();
  let speed, moving = true;
  for (let i = 0; i < 200; i++) {
    const seat = i >= 20;
    // From a camera drifting over the street into a tram at ten metres a second.
    camera.position.set(seat ? 40 + 10 * i * dt : 4 * i * dt, seat ? 3 : 30, 0);
    camera.fov = seat ? 74 : 45;
    camera.lookAt(camera.position.x + 10, seat ? 3 : 5, seat ? 10 : 0);
    moving = blend.apply(i === 20, dt, seat);
    assert.equal(blend.waiting, i === 20, "the old camera goes on for one picture only");
    camera.getWorldDirection(gaze);
    if (i > 1) {
      const now = camera.position.clone().sub(last).divideScalar(dt);
      if (speed) assert(now.distanceTo(speed) < 5.5, "jump at " + i);
      assert(gaze.distanceTo(look) < 0.06);
      speed = now;
    }
    last.copy(camera.position);
    look.copy(gaze);
  }
  assert(!moving);
  near(camera.position.y, 3);
  near(camera.fov, 74);
});

test("a change of view between street and tunnel never shows the rock in between", () => {
  const seat = new Vector3(60, -20, 0), street = new Vector3(0, 30, 40);
  for (const [from, to] of [[street, seat], [seat, street], [seat, new Vector3(260, -20, 0)]]) {
    const camera = new PerspectiveCamera(45, 1.5), blend = createCameraBlend(camera, () => 0, () => 0);
    let moving;
    for (let i = 0; i < 200; i++) {
      camera.position.copy(i >= 20 ? to : from);
      camera.quaternion.identity();
      moving = blend.apply(i === 20, frame / 1000, to.y < 0);
      if (i > 20) assert(camera.position.distanceTo(to) < 10, `in the rock at ${i}, ${camera.position.toArray()}`);
    }
    assert(!moving);
    near(camera.position.distanceTo(to), 0);
  }
});

test("a vehicle camera swings past a wall instead of snapping, and never stands inside it", () => {
  const ride = createRideMotion(() => -Infinity);
  let state = {}, height, rise = 0;
  // A row of houses comes up beside the axis of an orbit.
  for (let i = 0; i < 560; i++) {
    const x = i * 0.15;
    const roof = (a, b) => (x > 12 && x < 34 && b > 30 && b < 46 ? 28 : -Infinity);
    const limits = ride.clearance({}, 90, 90, 1 / 60);
    limits.ahead = undefined;
    state = clearView(x, 0, 0, 0.45, 90, true, roof, state, 1 / 60, () => 0, false, limits);
    const y = state.range * Math.sin(state.angle);
    if (height !== undefined) {
      assert(Math.abs(y - height) < 0.8, "step of " + (y - height));
      assert(Math.abs(y - height - rise) < 0.15, "kink at " + i + " of " + (y - height - rise));
      rise = y - height;
    }
    height = y;
  }
  near(state.angle, 0.45, 1e-2);
});

test("a chase camera leads into a steady curve and keeps up with it", () => {
  const ride = createRideMotion(() => -Infinity);
  let heading = 0, yaw = 0, speed = 0;
  for (let i = 0; i < 300; i++) {
    if (i > 60) heading += 0.25 / 60;
    ride.watch({ x: i * 0.15, z: 0 }, heading, 1 / 60);
    const step = ride.swing(heading - yaw, 1 / 60, "chase");
    if (i) assert(Math.abs(step - speed) < 0.001);
    speed = step;
    yaw += step;
  }
  assert(yaw > heading && yaw < heading + 0.15);
});

test("a flight or a zoom past a house rises over it without a step", () => {
  // Out of a street with houses of 28 metres behind the eye, and back in.
  const roof = (x, z) => (z > 9 && z < 40 ? 28 : 0);
  for (const [from, to] of [[6, 300], [300, 12]]) {
    const ride = createRideMotion(roof);
    let state = {}, height, rise, worst = 0;
    for (let i = 0; i < 160; i++) {
      const u = Math.min(1, i / 120), s = u * u * (3 - 2 * u);
      const distance = from * (to / from) ** s;
      state = clearView(0, 0, 0, 0.45, distance, false, roof, state, 1 / 60, () => 0, true,
        ride.clearance(undefined, distance, to, 1 / 60));
      const y = state.range * Math.sin(state.angle), out = state.range * Math.cos(state.angle);
      assert(y >= roof(0, out) + 0.59, "inside the roof");
      if (rise !== undefined) worst = Math.max(worst, Math.abs(y - height - rise));
      if (height !== undefined) rise = y - height;
      height = y;
    }
    assert(worst < 3, `${from} to ${to}: step of ${worst}`);
  }
});
