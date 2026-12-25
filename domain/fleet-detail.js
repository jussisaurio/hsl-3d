import { train } from "./train.js";
import { nearestRailPoint } from "./rail-profile.js";
import { hasBody, vehicleProfiles } from "./fleet-assets.js";
export const detail = Object.freeze({ distant: 0, exterior: 1, interior: 2 });
export const cabinRange = 105;
// A detail threshold is not a visibility threshold. Once a finer model
// is resident, give it extra room before dropping back to the cheaper one.
export function withinDetail(distance, enter, active, margin) {
  return distance < enter + (active ? margin : 0);
}

// How far the whole shell of a vehicle is worth its triangles, 30 to 40 times those of the
// distant one. Below six pixels a metre nobody can tell them apart: 126 m on a phone,
// 302 m from 1,500 rows on. `rows` is the height of the picture.
export const shellReach = (rows) => Math.min(302, (0.5 * rows) / Math.tan(Math.PI / 8) / 6);

// Measure apparent size relative to the standard 45-degree lens. The
// target may be a few metres away while the street extends for kilometres.
export function fleetTier(range, previous, cabinAvailable, selected, reach = 302) {
  if (
    cabinAvailable &&
    withinDetail(
      range,
      selected ? cabinRange : 63,
      previous === detail.interior,
      14,
    )
  )
    return detail.interior;
  return withinDetail(range, reach, previous > detail.distant, reach / 5)
    ? detail.exterior
    : detail.distant;
}

// The active camera is authoritative. A seat cannot share a frame with
// a closed shell, even during a camera cut or a change of lens.
export function vehicleTier({
  profile,
  range,
  previous,
  linked,
  selected,
  mount,
  closeTrain,
  reach,
}) {
  if (selected && profile.deck && mount) return detail.exterior;
  if (linked && profile.cabin && ((selected && mount?.interior) || closeTrain))
    return detail.interior;
  return fleetTier(
    range,
    previous,
    linked && profile.family === "coach",
    selected,
    selected ? undefined : reach,
  );
}

// A crowded batch may omit distant vehicles. Give the camera subject the
// first slot, including on the first frame after a remote ride is chosen.
export function visitFleet(vehicles, selected, draw) {
  if (selected && hasBody(selected.mode)) draw(selected);
  for (const v of vehicles) {
    if (v === selected) continue;
    if (hasBody(v.mode)) draw(v);
  }
}

// Reserve an interior for the mounted train, then rank carriages by
// distance to the eye. A vehicle inspection does not move the eye.
const isCarriage = (v) => vehicleProfiles[v?.mode]?.family === "rail";
export function detailedTrains(
  vehicles,
  { selected, eye, range, seated, forward },
) {
  if (range >= cabinRange) return [];
  const subject = isCarriage(selected) ? selected : undefined;
  const picks = [];
  if (
    subject &&
    (seated ||
      Math.hypot(subject.x - eye.x, subject.z - eye.z) < train.length / 2 + 30)
  )
    picks.push(subject);
  if (range >= 60) return picks;
  const sideRange = subject ? 20 : 26;
  const reach = train.length / 2 + sideRange;
  const point = {};
  let first,
    second,
    score = Infinity,
    runner = Infinity;
  for (const v of vehicles) {
    if (!isCarriage(v) || picks.includes(v)) continue;
    const dx = eye.x - v.x,
      dz = eye.z - v.z;
    if (!v.railOffsets && (Math.abs(dx) > reach || Math.abs(dz) > reach))
      continue;
    const a = (v.angle * Math.PI) / 180;
    const c = Math.cos(a),
      s = Math.sin(a);
    const x = c * dx + s * dz,
      z = -s * dx + c * dz;
    nearestRailPoint(train.rail, v.railOffsets, x, z, point);
    const u = point.x - x,
      w = point.z - z;
    let d = Math.hypot(u, w);
    if (d > sideRange) continue;
    // Prefer what the passenger can actually see after turning their head.
    if (
      seated &&
      forward &&
      (u * c - w * s) * forward.x + (u * s + w * c) * forward.z < 0
    )
      d += 6;
    if (d < score) {
      second = first;
      runner = score;
      first = v;
      score = d;
    } else if (d < runner) {
      second = v;
      runner = d;
    }
  }
  if (first) picks.push(first);
  if (second && picks.length < 2) picks.push(second);
  return picks;
}
