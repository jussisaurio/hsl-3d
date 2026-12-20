// Intersect each surveyed platform polygon with a plane perpendicular
// to grid north.
export function section(points, z) {
  let left = Infinity,
    right = -Infinity;
  for (let i = 1; i < points.length; i++) {
    const [x, a] = points[i - 1],
      [y, b] = points[i];
    if (a <= z === b <= z) continue;
    const u = x + ((y - x) * (z - a)) / (b - a);
    left = Math.min(left, u);
    right = Math.max(right, u);
  }
  return right > left ? [left, right] : null;
}

// The vector rails are simplified. Resolve local disagreements (notably
// platform 4) at the coping, retaining the registered track centreline.
export function platformSpan(points, z, t, east) {
  const span = section(points, z);
  if (span && t && z >= 0 && z <= t.z + 3) {
    const centre = t.x + ((z - t.z) * t.ux) / t.uz;
    if (east) span[1] = Math.min(span[1], centre - 1.72);
    else span[0] = Math.max(span[0], centre + 1.72);
  }
  return span;
}
