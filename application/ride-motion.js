import { spring } from "../domain/spring.js";
import { chaseBearing, roofFloor } from "../domain/camera.js";

// The camera behind a vehicle: it swings round with weight, looks into the
// curve, and starts to avoid a wall before the wall is there.
const pace = 4.2;
const lookout = 0.75;
// The view from ahead stands beside the axis, on either hand, or straight in
// front between two walls.
const beside = [0.152, -0.152, 0.08, -0.08, 0];
// Clearance swings in quickly and out slowly.
const corrections = { excess: [4.5, 1.8], lift: [14, 5], retraction: [11, 5] };
const clamp = (v, a) => Math.min(a, Math.max(-a, v));
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

export function createRideMotion(roof) {
  const ahead = { x: 0, z: 0 }, eased = {}, turn = { value: 0, speed: 0 };
  let hopped = false;
  let x, z, heading, rate = 0, vx = 0, vz = 0;
  const tight = (px, pz) => roofFloor(px, pz, roof, undefined, undefined, 1.4) > -Infinity;
  function settle(name, target, previous, dt) {
    const s = (eased[name] ??= { value: 0, speed: 0, goal: 0 });
    if (previous[name] === undefined) s.speed = 0;
    else {
      // On a ride it is seen in time, so the arm sets off gently.
      s.goal = boom ? s.goal + (target - s.goal) * (1 - Math.exp(-dt / 0.2)) : target;
      spring(s, s.goal, corrections[name][target > s.value ? 0 : 1], dt);
      // An angle of half a thousandth is 2 cm at the end of the arm.
      if (Math.abs(s.value - target) > 1e-5 || Math.abs(s.speed) > 1e-4) return s.value;
      s.speed = 0;
    }
    return (s.value = s.goal = target);
  }
  // A zoom past roofs: begin to rise now for the ones the eye meets within the
  // next moment, the more the closer they are in time.
  const warning = 0.5;
  let nearing, range, zooming = 0;
  function foresee(clearance, offset, y, distance) {
    if (Math.abs(zooming) < 0.05) return 0;
    // A wheel that turns fast will turn on, past the notches known so far.
    const end = (nearing / distance) * Math.exp(zooming * 0.35);
    let lift = 0;
    for (let i = 1; i <= 10; i++) {
      const k = Math.exp((zooming * warning * i) / 10);
      if (zooming < 0 ? k < end : k > end) break;
      const due = Math.min(1, 2 * (1 - i / 11));
      lift = Math.max(lift, (clearance(offset * k) - y * k) * due);
    }
    return lift;
  }
  // How much the arm gives way to a wall across it, here or a moment ahead.
  let boom = 0;
  function pull(x, z, dx, dz, distance, pitch, roof) {
    const full = distance * Math.cos(pitch);
    for (let d = 4; d < full; d += 1.5) {
      const least = d * Math.tan(pitch);
      if (d > boom && (roof(x + dx * d, z + dz * d) > least || roof(ahead.x + dx * d, ahead.z + dz * d) > least))
        return full - Math.max(boom, d - 2);
    }
    return 0;
  }
  const limits = { ahead, settle, foresee, wall: undefined };
  return {
    // Behind a vehicle the arm may shorten at a wall, still clear of the body.
    clearance(ride, distance, target, dt) {
      const rate = dt > 0 && range ? clamp(Math.log(distance / range) / dt, 4) : 0;
      zooming += (rate - zooming) * (1 - Math.exp(-dt / 0.05));
      range = distance;
      boom = ride?.bearing ? distance * (ride.bearing === "front" ? 0.86 : 0.55) : 0;
      limits.wall = boom ? pull : undefined;
      nearing = target;
      return limits;
    },
    // It moves over by some metres when its route arrives.
    get hopped() {
      return hopped;
    },
    // The recorded track is a chain of straight pieces, so smooth over them.
    watch(v, direction, dt) {
      const gone = Math.hypot(v.x - x, v.z - z);
      hopped = dt > 0 && gone > Math.max(1, 45 * dt);
      if (!(dt > 0 && gone < 45 * dt)) rate = vx = vz = turn.speed = 0;
      else {
        const blend = 1 - Math.exp(-dt * 3.5);
        rate += (clamp(wrap(direction - heading) / dt, 1) - rate) * blend;
        vx += ((v.x - x) / dt - vx) * blend;
        vz += ((v.z - z) / dt - vz) * blend;
      }
      x = v.x;
      z = v.z;
      heading = direction;
      ahead.x = x + lookout * vx;
      ahead.z = z + lookout * vz;
    },
    front(yaw, range) {
      return chaseBearing(heading + Math.PI, yaw, range, [], (dx, dz) =>
        Math.hypot(dx, dz) > range - 5 && (tight(x + dx, z + dz) || tight(ahead.x + dx, ahead.z + dz)), beside);
    },
    // The lead makes up for the lag of the spring, and behind a vehicle for a
    // little more than that.
    swing(gap, dt, bearing) {
      turn.value = 0;
      const lead = clamp(rate * (2 / pace + (bearing === "chase" ? 0.3 : 0)), 0.3);
      return clamp(spring(turn, gap + lead, pace, dt), 1.7 * dt);
    },
  };
}
