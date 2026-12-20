import { fleetBodies } from "./fleet.js";
import { train } from "./train.js";
import { coaches } from "./coach.js";
import { hingeLane, railShift } from "./rail-profile.js";

// Transform a world displacement to the local body at that longitudinal
// station. Walk uses square padded corners, boarding needs a radial gap.
export function bodyGap(v, dx, dz, c, s, half, width, radial = false) {
  let across = dx * c + dz * s;
  let along = -dx * s + dz * c;
  if (v.railOffsets) {
    across -= railShift(train.rail, v.railOffsets, along);
  } else if (
    v.hinges &&
    Math.abs(along) > coaches.tram.rail.anchors.rearJoint
  ) {
    const pivot = Math.sign(along) * coaches.tram.rail.anchors.rearJoint;
    const angle = v.hinges[along < 0 ? hingeLane.front : hingeLane.rear] || 0;
    const cos = Math.cos(angle),
      sin = Math.sin(angle),
      depth = along - pivot;
    along = pivot + depth * cos + across * sin;
    across = across * cos - depth * sin;
  }
  const end = Math.abs(along) - half;
  const side = Math.abs(across) - width;
  return radial
    ? Math.hypot(Math.max(0, end), Math.max(0, side))
    : Math.max(end, side);
}

export function vehicleClearance(v, x, z) {
  const { length, width } = fleetBodies[v.mode];
  const a = (v.angle * Math.PI) / 180;
  return bodyGap(
    v,
    x - v.x,
    z - v.z,
    Math.cos(a),
    Math.sin(a),
    length / 2,
    width / 2,
    true,
  );
}

// Conservative world-axis bound for a rigid or hinged body. A bent train
// can shift sideways past this envelope, so use its full profile directly.
export function nearBody(v, x, z, margin) {
  if (v.railOffsets) return true;
  const { length, width } = fleetBodies[v.mode];
  const extent = (length + width) / 2 + margin;
  return Math.abs(v.x - x) <= extent && Math.abs(v.z - z) <= extent;
}
