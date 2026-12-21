import { bodyLift } from "./domain/vehicle-datum.js";
import { hingeLane, railGrades, railShift } from "./domain/rail-profile.js";
import { ferryPose } from "./simulation/ferry-motion.js";
import { ferryLayout } from "./domain/ferry.js";
import { train } from "./domain/train.js";
import { coachGrade } from "./domain/coach-grade.js";
import { coaches } from "./domain/coach.js";
import { Euler, Vector3 } from "three";

// Each family transforms local coordinates differently, but camera selection,
// portrait overrides and conversion to an orbit are shared.
function mountedOrbit(layout, view, portrait, point) {
  const mount = layout.views[view];
  if (!mount?.eye || !mount.aim) throw Error("Unknown camera mount " + view);
  const override = portrait ? mount.portrait : null;
  const eye = point(override?.eye ?? mount.eye);
  return {
    yaw: Math.atan2(eye.x, eye.z),
    pitch: Math.atan2(eye.y, Math.hypot(eye.x, eye.z)),
    distance: Math.hypot(eye.x, eye.y, eye.z),
    aim: point(override?.aim ?? mount.aim),
  };
}

// Apply the same front articulation as the vertex shader before pitching
// the whole vehicle onto the road. Return an orbit so roof clearance and
// terrain lifting still work when the tram turns at a junction.
export function cabView(
  v,
  portrait,
  ground,
  view = "windscreen",
  layout = coaches[v.mode],
) {
  const { length } = layout;
  const yaw = (-v.angle * Math.PI) / 180;
  const surface = ground(v.x, v.z);
  const { slope, bank, level } = coachGrade(v, yaw, length, ground, surface);
  const rotation = new Euler(slope, yaw, bank, "YXZ");
  const bend = layout.rail ? (v.hinges?.[hingeLane.front] ?? 0) : 0,
    pivot = layout.rail?.anchors.frontJoint ?? 0;
  function point({ x, y, z }) {
    const c = Math.cos(bend),
      s = Math.sin(bend);
    const p = new Vector3(
      c * x + s * (z - pivot),
      y,
      pivot + c * (z - pivot) - s * x,
    ).applyEuler(rotation);
    p.y += level - surface + bodyLift;
    return p;
  }
  return mountedOrbit(layout, view, portrait, point);
}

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
    p.y += level + bodyLift - surface;
    return p;
  }
  return mountedOrbit(layout, view, portrait, point);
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
  const { rail } = layout;
  railGrades(rail, v, ground, ground(v.x, v.z), s, c, grades);
  const at = ({ z, x: side, y: h }) => {
    const x = side + railShift(rail, v.railOffsets, z);
    return {
      x: x * c + z * s,
      y: h + bodyLift + railShift(rail, grades, z),
      z: z * c - x * s,
    };
  };
  return mountedOrbit(layout, view, portrait, at);
}
