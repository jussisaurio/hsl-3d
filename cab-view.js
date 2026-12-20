import { hingeLane, railGrades, railShift } from "./domain/rail-profile.js";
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
  const bend = bus ? 0 : (v.hinges?.[hingeLane.front] ?? 0),
    pivot = layout.rail?.anchors.frontJoint ?? 0;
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

// Chase the centreline at the actual framing point inside the last car.
export function trainChase(v, layout = train) {
  const yaw = (-v.angle * Math.PI) / 180;
  const z = layout.chaseZ;
  const x = railShift(layout.rail, v.railOffsets, z);
  return {
    x: v.x + Math.sin(yaw) * z + Math.cos(yaw) * x,
    z: v.z + Math.cos(yaw) * z - Math.sin(yaw) * x,
  };
}

// Camera coordinates are relative to the pose origin, matching the
// instanced carriage shader on both curves and gradients.
const grades = train.rail.stations.map(() => 0);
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
  const { rail, seat, window } = layout;
  railGrades(rail, v, ground, ground(v.x, v.z), s, c, grades);
  const at = (z, side, h) => {
    const x = side + railShift(rail, v.railOffsets, z);
    return {
      x: x * c + z * s,
      y: h + 0.025 + railShift(rail, grades, z),
      z: z * c - x * s,
    };
  };
  let eye, aim;
  switch (view) {
    case "driver":
      eye = at(rail.anchors.nose - 0.18, 0, 2.64);
      aim = at(rail.anchors.nose - 18, 0, 1.3);
      break;
    case "side":
      eye = at(-2.2, 4.8, 2.15);
      aim = at(-5.8, 1.5, 2.04);
      break;
    case "seat":
      eye = at(seat.z, seat.x, seat.y);
      aim = at(layout.saloon.centre, portrait ? -0.75 : 0.18, 2.22);
      break;
    case "window":
      eye = at(window.z, window.x, window.y);
      aim = at(window.z - 0.83, window.x + 1.39, window.y - 0.035);
      break;
    default:
      eye = at(portrait ? -1.04 : -2.94, 1.14, 5.34);
      aim = at(-8.35, portrait ? 0.24 : 0.04, portrait ? 4.35 : 5.14);
  }
  return {
    yaw: Math.atan2(eye.x, eye.z),
    pitch: Math.atan2(eye.y, Math.hypot(eye.x, eye.z)),
    distance: Math.hypot(eye.x, eye.y, eye.z),
    aim,
  };
}
