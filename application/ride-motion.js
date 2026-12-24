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
    const s = (eased[name] ??= { value: 0, speed: 0 });
    if (previous[name] === undefined) s.speed = 0;
    else {
      spring(s, target, corrections[name][target > s.value ? 0 : 1], dt);
      if (Math.abs(s.value - target) > 5e-4) return s.value;
      s.speed = 0;
    }
    return (s.value = target);
  }
  // Zooming in over roofs: begin to rise for a higher one now.
  let nearing;
  function foresee(clearance, offset, y, distance) {
    let lift = 0;
    if (nearing < distance * 0.995 && clearance(offset) > 5)
      for (let k = 0.95; k > Math.max(nearing / distance, 0.65); k -= 0.05)
        lift = Math.max(lift, clearance(offset * k) - y * k);
    return lift;
  }
  const limits = { ahead, settle, foresee, boom: 0 };
  return {
    // Behind a vehicle the arm may shorten at a wall, still clear of the body.
    clearance(ride, distance, target) {
      limits.boom = ride?.bearing ? distance * (ride.bearing === "front" ? 0.86 : 0.55) : 0;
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
