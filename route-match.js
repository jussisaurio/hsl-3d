let cache, miss, x, z, radius;
export function matchRoute(v, key, patterns) {
  if (cache?.id === v.id && cache.key === key && cache.to === v.to)
    return cache;
  // Distance to a polyline cannot fall faster than displacement. Avoid
  // rescanning every segment until a rejected point can be in range.
  if (miss === patterns && Math.hypot(v.x - x, v.z - z) < radius) return null;
  let score = Infinity,
    distance = Infinity;
  cache = null;
  for (let p of patterns) {
    const line = p.line;
    let nearest = Infinity;
    for (let j = 1; j < line.length; j++) {
      const [a, b] = line[j - 1],
        dx = line[j][0] - a,
        dz = line[j][1] - b;
      const f = Math.max(
        0,
        Math.min(
          1,
          ((v.x - a) * dx + (v.z - b) * dz) / (dx * dx + dz * dz || 1),
        ),
      );
      nearest = Math.min(
        nearest,
        Math.hypot(a + dx * f - v.x, b + dz * f - v.z),
      );
    }
    distance = Math.min(distance, nearest);
    const rank = nearest + (p.to === v.to ? 0 : 60);
    if (nearest < 100 && rank < score) {
      score = rank;
      cache = {
        id: v.id,
        key,
        to: v.to,
        line,
        stops: p.stops,
      };
    }
  }
  miss = cache ? null : patterns;
  x = v.x;
  z = v.z;
  radius = distance - 100;
  return cache;
}
