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
export function cabView(
  v,
  length,
  portrait,
  ground,
  seated = false,
  passenger = false,
) {
  const bus = v.mode === "bus",
    yaw = (-v.angle * Math.PI) / 180;
  const surface = ground(v.x, v.z);
  const { slope, bank, level } = coachGrade(v, yaw, length, ground, surface);
  const rotation = new Euler(slope, yaw, bank, "YXZ");
  const bend = bus ? 0 : (v.hinges?.[0] ?? 0),
    pivot = -length / 6;
  function point(x, y, z) {
    // Seat 12 is authored on -X and faces the curb after mirroring.
    // The driver and the exterior portrait remain on the opposite side.
    if (!passenger) x = -x;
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
  // Empty window seat in the first passenger bay (cabin.js, i=1,
  // row=1, negative side, seat 12). Keep lens and aim in the front section.
  const bay = bus ? (length - 0.46) / 9 : (length / 3 - 0.92) / 6;
  const row = nose + 0.23 + 1.75 * bay;
  const eye = passenger
    ? point(bus ? 0.9 : 0.82, 1.88, row - 0.035)
    : seated
      ? point(bus ? 0.614 : 0, 1.966, nose + 0.842)
      : point(bus ? 0.35 : 0.64, 2.035, -length / 2 - (portrait ? 2.16 : 1.55));
  const aim = passenger
    ? point(4.85, portrait ? 1.65 : 1.84, row - (portrait ? 3.86 : 3.48))
    : seated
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
export function deckView(v, time, surface, view = "deck", portrait = false) {
  const { level, slope, bank } = ferryPose(v, time);
  const rotation = new Euler(slope, (-v.angle * Math.PI) / 180, bank, "YXZ");
  function point(y, z, x = 0) {
    const p = new Vector3(x, y, z).applyEuler(rotation);
    p.y += level + 0.025 - surface;
    return p;
  }
  const bridge = view === "bridge",
    bench = view === "bench";
  const eye = bridge
    ? point(9.08, -3.86)
    : bench
      ? point(6.1, -8.3, -2.04)
      : point(6.51, -5.18);
  return {
    yaw: Math.atan2(eye.x, eye.z),
    pitch: Math.atan2(eye.y, Math.hypot(eye.x, eye.z)),
    distance: eye.length(),
    aim: bridge
      ? point(7.5, -23)
      : bench
        ? point(5.55, -15, -11.2)
        // See over the benches towards the skyline. Portrait has a
        // narrow horizontal field, so frame the starboard rail and city.
        : point(5.8, -21, portrait ? 6.4 : 1.8),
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
  if (view === "driver") {
    // The front bogie pair defines the nose tangent, even through switches.
    const tip = v.railOffsets?.[0] ?? 0;
    const endX = tip * c + 2 * z * s,
      endZ = 2 * z * c - tip * s;
    const endY = ground(v.x + endX, v.z + endZ) - ground(v.x, v.z);
    const forward = (m, h) => ({
      x: endX + ((endX - dx) * m) / -z,
      y: endY + ((endY - dh) * m) / -z + h + 0.025,
      z: endZ + ((endZ - dz) * m) / -z,
    });
    const eye = forward(0.18, 2.64);
    return {
      yaw: Math.atan2(eye.x, eye.z),
      pitch: Math.atan2(eye.y, Math.hypot(eye.x, eye.z)),
      distance: Math.hypot(eye.x, eye.y, eye.z),
      aim: forward(18, 1.3),
    };
  }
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
