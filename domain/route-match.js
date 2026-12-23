// Distance to a polyline changes by at most the vehicle's displacement.
// The score gap bounds how far we can travel before two patterns could
// switch places. Keep a point on the winner to prove it's still in range.
const reach = 100,
  destinationPenalty = 60;
function separation(line, x, z, closest) {
  let nearest = Infinity;
  for (let i = 1; i < line.length; i++) {
    const from = line[i - 1], to = line[i];
    const a = from[0], b = from[1], dx = to[0] - a, dz = to[1] - b;
    const t = Math.max(
      0,
      Math.min(1, ((x - a) * dx + (z - b) * dz) / (dx * dx + dz * dz || 1)),
    );
    const u = a + dx * t,
      w = b + dz * t;
    const d = (u - x) ** 2 + (w - z) ** 2;
    if (d < nearest) {
      nearest = d;
      closest.x = u;
      closest.z = w;
    }
  }
  return Math.sqrt(nearest);
}

export function routeMatcher(key, patterns) {
  let result = null,
    radius = -1,
    x,
    z,
    hitX,
    hitZ;
  const closest = {};
  return function match(v) {
    const same = result && result.id === v.id && result.to === v.to;
    const moved = Math.hypot(v.x - x, v.z - z);
    if (moved === 0 || moved < radius) {
      if (!result) return null;
      if (same && (v.x - hitX) ** 2 + (v.z - hitZ) ** 2 < reach ** 2)
        return result;
    }

    let score = Infinity,
      runnerUp = Infinity,
      distance = Infinity;
    let winner, line;
    for (const pattern of patterns) {
      const shape = pattern.line;
      const nearest = separation(shape, v.x, v.z, closest);
      distance = Math.min(distance, nearest);
      const rank = nearest + (pattern.to === v.to ? 0 : destinationPenalty);
      if (nearest < reach && rank < score) {
        runnerUp = Math.min(runnerUp, score);
        score = rank;
        winner = pattern;
        line = shape;
        hitX = closest.x;
        hitZ = closest.z;
      } else runnerUp = Math.min(runnerUp, rank);
    }
    x = v.x;
    z = v.z;
    if (!winner) {
      radius = distance - reach;
      result = null;
      return null;
    }
    radius = (runnerUp - score) / 2;
    if (!same || result.line !== line || result.stops !== winner.stops)
      result = { id: v.id, key, to: v.to, line, stops: winner.stops };
    return result;
  };
}
