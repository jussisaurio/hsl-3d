import { spring } from "../domain/spring.js";
import { voyage } from "../domain/voyage.js";

// What the camera does while no hand is on it. A finger, a mouse button or a
// trackpad still moves the city directly and at once. This takes over when it
// lets go, and turns wheel notches, buttons and keys into motion with weight.
// `still` leaves out all travel that nobody steers, for reduced motion.
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const shortWay = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const channels = 5;
const X = 0, Z = 1, YAW = 2, PITCH = 3, ZOOM = 4;

export function createCameraMotion({ orbit, input, session, held, tracked, move, turn, roof, ground, still }) {
  const { targets } = input;
  let view = session.view, wasHeld = false, time = 0;

  // Release. The speed is taken over the last few frames of the gesture, so a
  // hand that rests before it lifts leaves the city where it is.
  const rows = Array.from({ length: 12 }, () => new Float64Array(channels + 1));
  const speed = new Float64Array(channels), pose = new Float64Array(channels);
  const glide = [0.32, 0.32, 0.17, 0.17, 0.2];
  let filled = 0, coasting = false, coastX, coastZ;
  function read(out) {
    const lens = session.chasing ? targets.ride : null;
    out[X] = orbit.x;
    out[Z] = orbit.z;
    out[YAW] = lens ? lens.yaw : orbit.yaw;
    out[PITCH] = lens ? -lens.pitch : session.walking ? -targets.walk.pitch : orbit.elevation;
    out[ZOOM] = Math.log(orbit.distance);
  }
  function record() {
    const row = rows[filled++ % rows.length];
    read(row);
    row[channels] = time;
  }
  function release() {
    record();
    // The finger often lifts a frame after its last movement.
    const back = (i) => rows[(filled - i + rows.length) % rows.length];
    if (filled > 2 && back(1).every((v, i) => i === channels || v === back(2)[i])) filled--;
    const last = back(1);
    let first = last;
    for (let i = 2; i <= Math.min(filled, rows.length); i++) {
      const row = back(i);
      if (last[channels] - row[channels] > 0.07) break;
      first = row;
    }
    const dt = last[channels] - first[channels];
    filled = 0;
    if (!(dt > 0.012)) return;
    for (let i = 0; i < channels; i++) speed[i] = (last[i] - first[i]) / dt;
    const map = !session.steering && !session.follow && !tracked();
    if (!map) speed[X] = speed[Z] = speed[ZOOM] = 0;
    const pace = Math.hypot(speed[X], speed[Z]) / orbit.distance;
    const drift = pace < 0.1 ? 0 : Math.min(1, 4 / pace);
    speed[X] *= drift;
    speed[Z] *= drift;
    for (const [i, least, most] of [[YAW, 0.12, 4], [PITCH, 0.12, 2], [ZOOM, 0.2, 5]])
      speed[i] = Math.abs(speed[i]) < least ? 0 : clamp(speed[i], -most, most);
    coasting = speed.some(Boolean);
    coastX = orbit.x;
    coastZ = orbit.z;
  }
  function coast(dt) {
    // A wall or the edge of the map has the last word.
    if (Math.abs(orbit.x - coastX) + Math.abs(orbit.z - coastZ) > 1e-4 * orbit.distance)
      speed[X] = speed[Z] = 0;
    for (let i = 0; i < channels; i++) {
      const k = Math.exp(-dt / glide[i]);
      pose[i] = speed[i] * glide[i] * (1 - k);
      speed[i] *= k;
    }
    if (pose[X] || pose[Z]) input.slide(pose[X], pose[Z]);
    if (pose[ZOOM]) input.scaleTo(orbit.distance * Math.exp(pose[ZOOM]));
    if (pose[YAW] || pose[PITCH]) input.turnView(pose[YAW], -pose[PITCH]);
    coastX = orbit.x;
    coastZ = orbit.z;
    coasting = Math.hypot(speed[X], speed[Z]) > 0.004 * orbit.distance ||
      Math.hypot(speed[YAW], speed[PITCH]) > 0.004 || Math.abs(speed[ZOOM]) > 0.004;
    if (!coasting) speed.fill(0);
  }

  // Wheel notches come in lumps. The picture answers on the next frame and has
  // no step in its speed. Buttons take a little longer.
  const scale = { value: 0, speed: 0 }, lens = { value: 0, speed: 0 };
  let anchor = null, zoomPace = 13;
  function zoomMap(dt) {
    const gap = Math.log(orbit.targetDistance / orbit.distance);
    if (Math.abs(gap) < 4e-4 && Math.abs(scale.speed) < 0.02) {
      scale.speed = 0;
      if (gap) input.scaleTo(orbit.targetDistance, anchor);
      anchor = null;
      return;
    }
    scale.value = -gap;
    input.scaleTo(orbit.targetDistance * Math.exp(spring(scale, 0, zoomPace, dt)), anchor);
  }
  function drain(s, pace, dt) {
    const before = s.value;
    spring(s, 0, pace, dt);
    if (Math.abs(s.value) < 2e-4 && Math.abs(s.speed) < 2e-3) s.value = s.speed = 0;
    return before - s.value;
  }

  const left = { value: 0, speed: 0 }, down = { value: 0, speed: 0 };

  // Keys and the thumb stick ask for a speed. A body needs a moment to reach
  // it and to come to rest.
  const want = [0, 0, 0, 0], pace = [0, 0, 0, 0];
  let going = false;
  function gait(dt) {
    if (!dt) return;
    const flying = session.view === "fly";
    going = false;
    for (let i = 0; i < 4; i++) {
      const goal = want[i] / dt;
      const tau = i > 1 ? (goal ? 0.05 : 0.07) : flying ? (goal ? 0.13 : 0.24) : goal ? 0.085 : 0.1;
      pace[i] += (goal - pace[i]) * (1 - Math.exp(-dt / tau));
      if (!goal && Math.abs(pace[i]) < (i > 1 ? 0.004 : flying ? 0.004 * orbit.distance : 0.02)) pace[i] = 0;
      if (pace[i]) going = true;
      want[i] = 0;
    }
    if (pace[2] || pace[3]) turn(pace[2] * dt, pace[3] * dt);
    if (!pace[0] && !pace[1]) return;
    const { x, z } = orbit;
    move(pace[0] * dt, pace[1] * dt);
    if (!session.walking) return;
    // Nobody keeps running on the spot against a wall.
    const share = Math.hypot(orbit.x - x, orbit.z - z) / (Math.hypot(pace[0], pace[1]) * dt);
    if (share < 0.5) pace[0] *= 0.6, pace[1] *= 0.6;
  }

  let flight = null, flown = 0, landed, moored, handover = 1;
  const shot = {};
  function fly(dt) {
    flown += dt;
    const done = flight.sample(flown / flight.seconds, shot);
    // A ship sails on while the camera is on its way.
    if (moored) {
      shot.x += (moored.x - flight.to.x) * shot.share;
      shot.z += (moored.z - flight.to.z) * shot.share;
    }
    orbit.shift(shot.x - orbit.x, shot.z - orbit.z);
    orbit.distance = orbit.targetDistance = shot.distance;
    orbit.elevation = shot.elevation;
    orbit.yaw = shot.yaw;
    if (!done && flown < handover * flight.seconds) return;
    flight = moored = null;
    const next = landed;
    landed = undefined;
    next?.();
  }

  // The eye of a walker rises and falls with each step, twice as often as it
  // sways from foot to foot. Kerbs and stairs are taken in a short stride.
  const head = { x: 0, y: 0, z: 0, roll: 0, pitch: 0, lens: 1 };
  const floor = { value: 0, speed: 0 };
  let stepX, stepZ, stride = 0, brisk = 0, side = 0;
  function walk(x, z, ground, yaw, dt) {
    const dx = x - stepX, dz = z - stepZ;
    const gone = Math.hypot(dx, dz);
    stepX = x;
    stepZ = z;
    if (!(gone < 1.5) || Math.abs(ground - floor.value) > 1.2) {
      floor.value = ground;
      floor.speed = brisk = side = 0;
    } else spring(floor, ground, 16, dt);
    head.x = head.z = head.roll = head.pitch = 0;
    head.y = floor.value;
    head.lens = 1;
    if (still || !dt || !(gone < 1.5)) return head;
    const blend = 1 - Math.exp(-dt / 0.16);
    brisk += (gone / dt - brisk) * blend;
    side += ((dx * Math.cos(yaw) - dz * Math.sin(yaw)) / dt - side) * blend;
    const run = clamp((brisk - 1.7) / 3.3, 0, 1);
    stride += (gone / (0.74 + 0.86 * run)) * Math.PI;
    const weight = Math.min(1, brisk / 1.5);
    const sway = Math.sin(stride) * weight * (0.011 + 0.006 * run);
    head.x = sway * Math.cos(yaw);
    head.z = -sway * Math.sin(yaw);
    head.y += (Math.cos(2 * stride) - 1) * 0.5 * weight * (0.022 + 0.026 * run);
    head.roll = -Math.sin(stride) * weight * 0.0016 - clamp(side, -5, 5) * 0.0022;
    head.pitch = Math.sin(2 * stride) * weight * 0.0011;
    head.lens = 1 + 0.06 * run;
    return head;
  }

  // A chasing camera falls back as the vehicle pulls away and closes up as it
  // brakes, like a car with a driver of its own.
  const slack = { value: 0, speed: 0 };
  let tailX, tailZ, tailSpeed;
  function trail(v, dt) {
    const gone = Math.hypot(v.x - tailX, v.z - tailZ);
    tailX = v.x;
    tailZ = v.z;
    if (still || !(dt > 0) || !(gone < 45 * dt)) {
      tailSpeed = undefined;
      return (slack.value = slack.speed = 0);
    }
    const now = gone / dt, before = tailSpeed ?? now;
    tailSpeed = before + (now - before) * (1 - Math.exp(-dt / 0.5));
    return spring(slack, clamp(((tailSpeed - before) / dt) * 1.7, -2, 2.6), 1.6, dt);
  }

  function stop() {
    flight = moored = null;
    landed = undefined;
    coasting = false;
    speed.fill(0);
    left.value = left.speed = down.value = down.speed = 0;
  }
  return {
    stop, walk, trail,
    get flying() {
      return flight !== null;
    },
    get moving() {
      return flight !== null || coasting || going || !!(left.value || down.value || lens.value);
    },
    follow(target) {
      moored = target;
    },
    // Where to come down for a walk: facing the longest open view near the
    // present direction, which is along the street.
    landing({ x, z }, yaw) {
      let best = -Infinity, angle = yaw;
      for (let i = -9; i <= 9; i++) {
        const a = yaw + (i * Math.PI) / 18, s = Math.sin(a), c = Math.cos(a);
        let open = 4;
        while (open < 90 && !(roof(x - s * open, z - c * open) > ground(x, z) + 2.5)) open += 3;
        const worth = open - 2.2 * Math.abs(i);
        if (worth > best) (best = worth), (angle = a);
      }
      // Look at the pavement a few steps ahead, from high over the street.
      const view = { x: x - Math.sin(angle) * 6, z: z - Math.cos(angle) * 6, distance: 34, elevation: 1.05, yaw: angle };
      return { x, z, yaw: angle, view };
    },
    push(right, back) {
      want[0] += right;
      want[1] += back;
    },
    spin(a, b) {
      want[2] += a;
      want[3] += b;
    },
    zoom(factor, target, x, y) {
      if (target !== targets.map) {
        lens.value += Math.log(factor);
        return;
      }
      target.zoom(factor);
      anchor = x === undefined ? null : { x, y };
      zoomPace = anchor ? 26 : 13;
    },
    turn(a, b) {
      if (still) return input.turnView(a, b);
      left.value += shortWay(a);
      down.value += b;
    },
    // `then` may take over before the end, and carries the speed on.
    voyage(to, then, share = 1) {
      if (still) return false;
      handover = share;
      stop();
      view = session.view;
      const from = { x: orbit.x, z: orbit.z, distance: orbit.distance, elevation: orbit.elevation, yaw: orbit.yaw };
      flight = voyage(from, to);
      flown = 0;
      landed = then;
      return true;
    },
    step(ms) {
      const dt = clamp(ms, 0, 50) / 1000;
      time += dt;
      if (view !== session.view) {
        view = session.view;
        stop();
        pace.fill(0);
        filled = 0;
        wasHeld = false;
      }
      gait(dt);
      if (flight) return fly(dt);
      const hand = held();
      if (hand) {
        if (!wasHeld) {
          stop();
          orbit.targetDistance = orbit.distance;
          lens.value = lens.speed = scale.speed = 0;
        }
        record();
      } else if (wasHeld) release();
      wasHeld = hand;
      if (coasting && !hand) coast(dt);
      if (left.value || down.value) input.turnView(drain(left, 12, dt), drain(down, 12, dt));
      if (lens.value) input.zoom(Math.exp(drain(lens, 22, dt)));
      if (orbit.targetDistance !== orbit.distance || scale.speed) zoomMap(dt);
    },
  };
}
