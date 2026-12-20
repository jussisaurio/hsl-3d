import { ferryPose } from "./ferry-motion.js";
import { ferryLayout } from "./domain/ferry.js";
import { train } from "./domain/train.js";
import { coachGrade } from "./domain/coach-grade.js";
import { coaches } from "./domain/coach.js";
import { Euler, Vector3 } from "three";
// Apply the same front articulation as the vertex shader before pitching
// the whole vehicle onto the road. Return an orbit so roof clearance and
// terrain lifting still work when the tram turns at a junction.
export function cabView(
  v,
  portrait,
  ground,
  seated = false,
  passenger = false,
  layout = coaches[v.mode],
) {
  const { length } = layout;
  const bus = v.mode === "bus",
    yaw = (-v.angle * Math.PI) / 180;
  const surface = ground(v.x, v.z);
  const { slope, bank, level } = coachGrade(v, yaw, length, ground, surface);
  const rotation = new Euler(slope, yaw, bank, "YXZ");
  const bend = bus ? 0 : (v.hinges?.[0] ?? 0),
    pivot = layout.cars[0].centre + layout.segment / 2;
  function point(x, y, z) {
    // The reserved window faces the curb after mirroring.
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
  const { nose, eye: windowEye, driver, windowSeat } = layout;
  const eye = passenger
    ? point(windowEye.x, windowEye.y, windowEye.z)
    : seated
      ? point(driver.x, 1.966, nose + 0.842)
      : point(bus ? 0.35 : 0.64, 2.035, -length / 2 - (portrait ? 2.16 : 1.55));
  const aim = passenger
    ? point(
        4.85,
        portrait ? 1.65 : 1.84,
        windowSeat.z - (portrait ? 3.86 : 3.48),
      )
    : seated
      ? point(driver.x, portrait ? 0.344 : -0.48, nose - 7.5)
      : point(bus ? 0.56 : 0, 1.935, -length / 2 + (bus ? 0.91 : 1.14));
  return {
    yaw: Math.atan2(eye.x, eye.z),
    pitch: Math.atan2(eye.y, Math.hypot(eye.x, eye.z)),
    distance: eye.length(),
    aim,
  };
}

// On the centre aisle just forward of the stair tower, 1.66m above deck.
export function deckView(
  v,
  time,
  surface,
  view = "deck",
  portrait = false,
  layout = ferryLayout,
) {
  const { level, slope, bank } = ferryPose(v, time);
  const rotation = new Euler(slope, (-v.angle * Math.PI) / 180, bank, "YXZ");
  function point({ x, y, z }) {
    const p = new Vector3(x, y, z).applyEuler(rotation);
    p.y += level + 0.025 - surface;
    return p;
  }
  const mount = layout.views[view];
  const eye = point(mount.eye);
  return {
    yaw: Math.atan2(eye.x, eye.z),
    pitch: Math.atan2(eye.y, Math.hypot(eye.x, eye.z)),
    distance: eye.length(),
    aim: point(
      portrait && mount.portraitX != null
        ? { ...mount.aim, x: mount.portraitX }
        : mount.aim,
    ),
  };
}

// Mount on the second coach. Match the two bogie offsets interpolated by
// the EMU vertex shader, so the collector stays framed through switches.
export function roofView(
  v,
  ground,
  portrait = false,
  view = "roof",
  layout = train,
) {
  const yaw = (-v.angle * Math.PI) / 180;
  const s = Math.sin(yaw),
    c = Math.cos(yaw);
  const x = v.railOffsets?.[1] ?? 0,
    z = -layout.segment;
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
  const { seat, window } = layout;
  const angles = {
    side: [at(2.2, 4.8, 2.15), at(5.8, 1.5, 2.04)],
    seat: [
      at(-seat.z, seat.x, seat.y),
      at(-layout.saloon.centre, portrait ? -0.75 : 0.18, 2.22),
    ],
    window: [
      at(-window.z, window.x, window.y),
      at(-window.z + 0.83, window.x + 1.39, window.y - 0.035),
    ],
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
