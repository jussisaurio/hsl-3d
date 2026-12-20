import { train } from "./train.js";
import { vehicleProfiles } from "./fleet-assets.js";
export const detail = Object.freeze({ distant: 0, exterior: 1, interior: 2 });
export const cabinRange = 105;
// A detail threshold is not a visibility threshold. Once a finer model
// is resident, give it extra room before dropping back to the cheaper one.
export function withinDetail(distance, enter, active, margin) {
  return distance < enter + (active ? margin : 0);
}

// Measure apparent size relative to the standard 45-degree lens. The
// target may be a few metres away while the street extends for kilometres.
export function fleetTier(range, previous, cabinAvailable, selected) {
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
  return withinDetail(
    range,
    302,
    previous > detail.distant,
    60,
  )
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
}) {
  if (selected && profile.deck && mount) return detail.exterior;
  if (linked && profile.cabin && ((selected && mount?.interior) || closeTrain))
    return detail.interior;
  return fleetTier(
    range,
    previous,
    linked && profile.family === "coach",
    selected,
  );
}

function drawable(vehicle) {
  const profile = vehicleProfiles[vehicle.mode];
  return profile?.cabin || profile?.deck;
}

// A crowded batch may omit distant vehicles. Give the camera subject the
// first slot, including on the first frame after a remote ride is chosen.
export function visitFleet(vehicles, filter, selected, draw) {
  if (selected && drawable(selected)) draw(selected);
  for (const v of vehicles) {
    if (v === selected || (filter && v.mode !== filter)) continue;
    if (drawable(v)) draw(v);
  }
}

// The centre of a 75 m train can be well outside a window camera's
// normal culling radius. Rank the nearest point on its centreline.
export function detailedTrains(vehicles, selected, x, z, range, seated) {
  if (range >= cabinRange || (selected && selected.mode !== "train")) return [];
  const picks = [];
  const sideRange = selected ? 20 : 26;
  const reach = train.length / 2 + sideRange;
  if (
    selected &&
    (seated ||
      Math.hypot(selected.x - x, selected.z - z) < train.length / 2 + 30)
  )
    picks.push(selected);
  if (range >= 60) return picks;
  const heading = selected ? (-selected.angle * Math.PI) / 180 : 0;
  let first,
    second,
    score = Infinity,
    runner = Infinity;
  for (const v of vehicles) {
    if (v.mode !== "train" || v === selected) continue;
    const dx = v.x - x,
      dz = v.z - z;
    if (Math.abs(dx) > reach || Math.abs(dz) > reach) continue;
    const a = (-v.angle * Math.PI) / 180;
    const along = Math.max(
      -train.length / 2,
      Math.min(train.length / 2, dx * Math.sin(a) + dz * Math.cos(a)),
    );
    const u = dx - along * Math.sin(a),
      w = dz - along * Math.cos(a);
    let d = Math.hypot(u, w);
    if (d > sideRange) continue;
    // The window camera looks towards the positive local X side.
    if (seated && selected && u * Math.cos(heading) - w * Math.sin(heading) < 0)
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
