import { roll } from "./rail-tremor.js";

// Suspension: a body leans out of a curve, dips while braking and rocks
// a little at speed. Inferred from the displayed pose only. The reported
// position, heading and speed stay as they are.
const states = new WeakMap();
const clamp = (x, a) => Math.min(a, Math.max(-a, x));

export function bodyLean(v, yaw, time) {
  let s = states.get(v);
  if (!s) states.set(v, s = { x: v.x, z: v.z, yaw, time, pace: 0, way: 0, roll: 0, pitch: 0 });
  const dt = time - s.time;
  if (!dt) return s;
  const pace = v.pace ?? Math.hypot(v.x - s.x, v.z - s.z) / dt;
  const turn = Math.atan2(Math.sin(yaw - s.yaw), Math.cos(yaw - s.yaw)) / dt;
  // Late frames, map-matching snaps and seeks are not manoeuvres.
  if (!(dt > 0 && dt < 0.4 && pace < 45 && Math.abs(turn) < 1)) s.pace = s.roll = s.pitch = 0;
  else {
    const before = s.pace, blend = 1 - Math.exp(-3 * dt);
    s.pace += (pace - before) * blend;
    s.way += s.pace * dt;
    const rock = 0.0022 * roll(s.way, s.pace);
    s.roll += (clamp(-0.016 * s.pace * turn, 0.032) + rock - s.roll) * blend;
    s.pitch += (clamp(0.006 * (s.pace - before) / dt, 0.011) - s.pitch) * blend;
  }
  s.x = v.x;
  s.z = v.z;
  s.yaw = yaw;
  s.time = time;
  return s;
}
