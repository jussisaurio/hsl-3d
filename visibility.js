// A detail threshold is not a visibility threshold. Once a finer model
// is resident, give it extra room before dropping back to the cheaper one.
export function withinDetail(distance, enter, active, margin) {
  return distance < enter + (active ? margin : 0);
}

// Bound every possible terrain height before sampling it. The elevation
// grid is 0..118.4 m. Include bridge offsets for walkers and roundoff.
// The precise sphere test still runs on survivors.
export function outsideView(planes, x, z, raise, radius) {
  for (let i = 0; i < 4; i++) {
    const { normal, constant } = planes[i];
    const y = raise + (normal.y > 0 ? 121 : 0);
    if (normal.x*x + normal.y*y + normal.z*z + constant < -radius - .001)
      return true;
  }
  return false;
}

// Measure apparent size relative to the standard 45-degree lens. The
// target may be a few metres away while the street extends for kilometres.
export function fleetTier(range, previous, cabinAvailable, selected) {
  if (
    cabinAvailable &&
    withinDetail(range, selected ? 105 : 63, previous === 2, 14)
  )
    return 2;
  return withinDetail(range, 302, previous > 0, 60) ? 1 : 0;
}

// A tile centre can be almost 860 m from a camera touching its corner.
export function tileDistance(eye, tile, size) {
  const x = eye.x - tile.x * size,
    z = eye.z - tile.y * size;
  return Math.hypot(Math.max(-x, x - size, 0), Math.max(-z, z - size, 0));
}

// Retire outgoing resources only when their slots are needed. The caller
// binds replacements and restores all displaced base geometry in one turn.
export function retireSurplus(resident, wanted, remove) {
  let extra = resident.size - wanted.size;
  if (extra <= 0) return;
  for (const key of resident.keys()) {
    if (wanted.has(key)) continue;
    remove(key);
    if (--extra === 0) break;
  }
}

// A low, oblique camera can be a whole block away from its orbit centre.
// Move the street simulation towards the eye at grazing angles.
export function streetFocus(out, x, z, range, eye) {
  const horizontal = Math.hypot(eye.x - x, eye.z - z);
  const height = Math.sqrt(
    Math.max(0, range * range - horizontal * horizontal),
  );
  const k = Math.min(
    1,
    Math.max(0, (horizontal / Math.max(1, range) - 0.78) / 0.2),
  );
  const blend = k * k * (3 - 2 * k);
  out.x = x + (eye.x - x) * blend;
  out.z = z + (eye.z - z) * blend;
  out.range = range + (Math.min(range, height * 2 + 35) - range) * blend;
  return out;
}
