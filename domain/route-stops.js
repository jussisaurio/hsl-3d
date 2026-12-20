import { railLeg, sameStop } from "./rail-network.js";

export function serviceLeg(v, stops, loop) {
  return v.mode === "train" ? railLeg(stops, v.to, loop) : undefined;
}

export function nearestStop(v, path, loop) {
  if (!path?.stops?.length || path.id !== v.id) return -1;
  const { stops } = path;
  const leg = serviceLeg(v, stops, loop);
  let index = -1,
    dist = Infinity;
  for (let i = leg?.first ?? 0; i <= (leg?.last ?? stops.length - 1); i++) {
    const [x, z] = stops[i];
    const d = (v.x - x) ** 2 + (v.z - z) ** 2;
    if (d < dist) {
      dist = d;
      index = i;
    }
  }
  return index;
}

// A dwell short of the platform marker still counts as a served call.
// Callers also disambiguate repeated names using the route occurrence.
export const dwellRange = 120;
export const passedMargin = 3;
export function atCall(point, name, remaining) {
  return (
    !!point && Math.abs(remaining) < dwellRange && sameStop(point.stop, name)
  );
}

export function measureRoute({ line, stops }) {
  if (line.length < 2 || stops.length < 2) return;
  const metres = new Float64Array(line.length);
  for (let i = 1; i < line.length; i++)
    metres[i] =
      metres[i - 1] +
      Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]);
  const total = metres.at(-1),
    shape = { line, metres, total, stops };
  if (!total) return;
  const marks = new Float64Array(stops.length);

  // On a loop the closest segment for one stop can be on the way back.
  // Minimize total squared error across the ordered sequence. A later
  // candidate that costs more can never improve the remaining stops.
  let frontier = [{ at: -1, cost: 0 }];
  for (let j = 0; j < stops.length; j++) {
    const [x, z] = stops[j],
      next = [];
    let k = -1;
    for (let i = 1; i < line.length; i++) {
      const [a, b] = line[i - 1],
        [u, w] = line[i],
        len = metres[i] - metres[i - 1];
      if (
        !len ||
        x < Math.min(a, u) - 100 ||
        x > Math.max(a, u) + 100 ||
        z < Math.min(b, w) - 100 ||
        z > Math.max(b, w) + 100
      )
        continue;
      const t = Math.max(
        0,
        Math.min(1, ((x - a) * (u - a) + (z - b) * (w - b)) / (len * len)),
      );
      const at = metres[i - 1] + t * len;

      while (k + 1 < frontier.length && frontier[k + 1].at < at) k++;
      if (k < 0) continue;
      const error = (x - a - (u - a) * t) ** 2 + (z - b - (w - b) * t) ** 2;
      if (error > 100 ** 2) continue;
      const prev = frontier[k],
        cost = prev.cost + error;
      if (!next.length || next.at(-1).cost > cost)
        next.push({ at, cost, prev });
    }
    if (!next.length) return;
    frontier = next;
  }
  let best = frontier.at(-1);
  for (let j = stops.length - 1; j >= 0; j--) {
    marks[j] = best.at;
    best = best.prev;
  }
  shape.marks = marks;
  return shape;
}
