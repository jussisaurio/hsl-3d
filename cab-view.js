import { Euler, Vector3 } from "three";
// Shared rigid-body pose for the coach model and its close-up camera.
export function coachGrade(v, yaw, length, ground, level) {
  const half = length * 0.39,
    dx = Math.sin(yaw),
    dz = Math.cos(yaw);
  const front = ground(v.x - dx * half, v.z - dz * half);
  const back = ground(v.x + dx * half, v.z + dz * half);
  return {
    slope: Math.atan2(front - back, half * 2),
    bank: Math.atan2(
      ground(v.x + dz, v.z - dx) - ground(v.x - dz, v.z + dx),
      2,
    ),
    level: Math.max(level, (front + back) * 0.5),
  };
}
// Apply the same front articulation as the vertex shader before pitching
// the whole vehicle onto the road. Return an orbit so roof clearance and
// terrain lifting still work when the tram turns at a junction.
export function cabView(v, length, portrait, ground, seated = false) {
  const bus = v.mode === "bus",
    yaw = (-v.angle * Math.PI) / 180;
  const surface = ground(v.x, v.z);
  const { slope, bank, level } = coachGrade(v, yaw, length, ground, surface);
  const rotation = new Euler(slope, yaw, bank, "YXZ");
  const bend = bus ? 0 : (v.hinges?.[0] ?? 0),
    pivot = -length / 6;
  function point(x, y, z) {
    const c = Math.cos(bend),
      s = Math.sin(bend);
    const p = new Vector3(
      c * x + s * (z - pivot),
      y,
      pivot + c * (z - pivot) - s * x,
    ).applyEuler(rotation);
    p.y += level - surface + 0.025;
    return p;
  }
  // Place the lens just in front of the face. Both eye and gaze follow
  // the leading section through turns rather than the centre bogie.
  const nose = -length * 0.5 + (bus ? 0 : 0.23);
  const eye = seated
    ? point(bus ? 0.614 : 0, 1.966, nose + 0.842)
    : point(bus ? 0.35 : 0.64, 2.035, -length / 2 - (portrait ? 2.16 : 1.55));
  const aim = seated
    ? point(bus ? 0.614 : 0, portrait ? 0.344 : -0.48, nose - 7.5)
    : point(bus ? 0.56 : 0, 1.935, -length / 2 + (bus ? 0.91 : 1.14));
  return {
    yaw: Math.atan2(eye.x, eye.z),
    pitch: Math.atan2(eye.y, Math.hypot(eye.x, eye.z)),
    distance: eye.length(),
    aim,
  };
}

import { ferryPose } from "./ferry-motion.js";
// On the centre aisle just forward of the stair tower, 1.66m above deck.
export function deckView(v, time, surface) {
  const { level, slope, bank } = ferryPose(v, time);
  const rotation = new Euler(slope, (-v.angle * Math.PI) / 180, bank, "YXZ");
  function point(y, z) {
    const p = new Vector3(0, y, z).applyEuler(rotation);
    p.y += level + 0.025 - surface;
    return p;
  }
  const eye = point(6.51, -5.18);
  return {
    yaw: Math.atan2(eye.x, eye.z),
    pitch: Math.atan2(eye.y, Math.hypot(eye.x, eye.z)),
    distance: eye.length(),
    aim: point(5.1, -21),
  };
}

// Mount on the second coach. Match the two bogie offsets interpolated by
// the EMU vertex shader, so the collector stays framed through switches.
export function roofView(v, length, ground, portrait = false, view = "roof") {
  const yaw = (-v.angle * Math.PI) / 180;
  const s = Math.sin(yaw),
    c = Math.cos(yaw);
  const x = v.railOffsets?.[1] ?? 0,
    z = -length / 4;
  const dx = x * c + z * s,
    dz = z * c - x * s;
  const dh = ground(v.x + dx, v.z + dz) - ground(v.x, v.z);
  const at = (depth, side, h) => {
    const t = -depth / z;
    return {
      x: t * dx + c * side,
      y: t * dh + h + 0.025,
      z: t * dz - s * side,
    };
  };
  const angles = {
    side: [at(2.2, 4.8, 2.15), at(5.8, 1.5, 2.04)],
    seat: [at(3.67, 0.23, 2.126), at(9.4, portrait ? -0.75 : 0.18, 2.22)],
    window: [at(4.65, 1.01, 2.05), at(5.48, 2.4, 2.015)],
    roof: [
      at(portrait ? 1.04 : 2.94, 1.14, 5.34),
      at(8.35, portrait ? 0.24 : 0.04, portrait ? 4.35 : 5.14),
    ],
  };
  const [eye, aim] = angles[view];
  return {
    yaw: Math.atan2(eye.x, eye.z),
    pitch: Math.atan2(eye.y, Math.hypot(eye.x, eye.z)),
    distance: Math.hypot(eye.x, eye.y, eye.z),
    aim,
  };
}
