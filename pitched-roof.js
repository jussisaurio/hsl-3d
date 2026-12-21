import { facade } from "./building-style.js";

// Pick a ridge along the long axis of the tightest enclosing rectangle.
// Avoid inventing roofs over courtyards, broad halls and clipped fragments.
export function pitch(points, height, family) {
  // A missing family is normal on streamed vector tiles outside Helsinki.
  // For those, use footprint proportions as the only evidence of a house.
  const timber = family === facade.timber;
  if (
    family === facade.glazed ||
    family === facade.factory ||
    family === facade.modernBrick
  )
    return;
  if (points.length > 40 || height < 3.8 || height > (timber ? 14 : 11)) return;
  let best = Infinity,
    axis;
  for (let i = 0; i < points.length; i++) {
    const a = points[i],
      b = points[(i + 1) % points.length];
    const d = Math.hypot(b.x - a.x, b.y - a.y);
    if (d < 3) continue;
    const x = (b.x - a.x) / d,
      z = (b.y - a.y) / d;
    let u = Infinity,
      v = Infinity,
      r = -Infinity,
      t = -Infinity;
    for (const p of points) {
      const along = p.x * x + p.y * z,
        across = p.y * x - p.x * z;
      u = Math.min(u, along);
      r = Math.max(r, along);
      v = Math.min(v, across);
      t = Math.max(t, across);
    }
    const w = r - u,
      h = t - v;
    if (w * h < best) {
      best = w * h;
      axis =
        w < h
          ? { x, z, mid: (r + u) / 2, width: w }
          : { x: -z, z: x, mid: (v + t) / 2, width: h };
    }
  }
  if (!axis || axis.width < 4 || axis.width > 22) return;
  if (!timber) {
    const length = best / axis.width;
    if (axis.width > 15 || length > 31 || best > 340 || best < 38) return;
    let twiceArea = 0;
    for (let i = 0; i < points.length; i++) {
      const a = points[i],
        b = points[(i + 1) % points.length];
      twiceArea += a.x * b.y - b.x * a.y;
    }
    if (Math.abs(twiceArea) < 1.34 * best) return;
  }
  // Keep the mapped ridge height and leave enough wall for the ground floor.
  const rise = Math.min(
    height - 2.7,
    height * 0.38,
    axis.width * (timber ? 0.36 : 0.29),
    4.1,
  );
  const slope = (rise * 2) / axis.width;
  return { ...axis, rise, slope };
}
function at(p, r) {
  return p.x * r.x + p.y * r.z - r.mid;
}
function slope(r, side) {
  return side < 0 && r.negativeSlope ? r.negativeSlope : r.slope;
}
function intersect(a, b, da, db) {
  const t = da / (da - db);
  return { x: a.x + t * (b.x - a.x), y: a.y + t * (b.y - a.y) };
}
// Clip each roof triangle to the two planes. Adjacent triangles and
// the end walls use the same height at the shared ridge intersection.
export function slopes(a, b, c, r, emit) {
  const points = [a, b, c];
  for (const sign of [-1, 1]) {
    const half = [],
      gradient = slope(r, sign);
    for (let i = 0; i < 3; i++) {
      const p = points[i],
        q = points[(i + 1) % 3],
        u = at(p, r) * sign,
        v = at(q, r) * sign;
      if (u >= 0) half.push(p);
      if (u * v < 0) half.push(intersect(p, q, u, v));
    }
    for (let j = 2; j < half.length; j++)
      for (const p of [half[0], half[j - 1], half[j]])
        emit(p, -Math.abs(at(p, r)) * gradient, sign, gradient);
  }
}
export function gable(a, b, r, emit) {
  const x = at(a, r),
    z = at(b, r);
  function side(p, q, u, v) {
    const h = r.rise - Math.abs(u) * slope(r, u),
      k = r.rise - Math.abs(v) * slope(r, v);
    if (h > 0.0001) {
      emit(p, 0);
      emit(p, h);
      emit(q, k);
    }
    if (k > 0.0001) {
      emit(q, k);
      emit(q, 0);
      emit(p, 0);
    }
  }
  if (x * z < 0) {
    const m = intersect(a, b, x, z);
    side(a, m, x, 0);
    side(m, b, 0, z);
  } else side(a, b, x, z);
}

// A ridge can leave and re-enter an L-shaped footprint. Find its longest
// continuous section and keep the flue away from the exposed ends.
export function flue(points, r) {
  const along = [];
  for (let i = 0; i < points.length; i++) {
    const a = points[i],
      b = points[(i + 1) % points.length],
      u = at(a, r),
      v = at(b, r);
    if (u >= 0 === v >= 0) continue;
    const p = intersect(a, b, u, v);
    along.push(p.x * r.z - p.y * r.x);
  }
  along.sort((a, b) => a - b);
  let longest = 7,
    mid;
  for (let j = 1; j < along.length; j += 2) {
    const d = along[j] - along[j - 1];
    if (d > longest) {
      longest = d;
      mid = along[j - 1] + 0.39 * d;
    }
  }
  if (mid === undefined) return;
  const x = r.x * r.mid + mid * r.z,
    z = r.z * r.mid - mid * r.x;
  return [
    [-0.31, -0.42],
    [0.31, -0.42],
    [0.31, 0.42],
    [-0.31, 0.42],
  ].map(([u, v]) => ({ x: x + u * r.x - v * r.z, y: z + u * r.z + v * r.x }));
}

// Municipal fits store the cross-ridge bearing in degrees and rise in dm.
// Recompute the centre on the rendered polygon so walls meet both eaves.
// Higher blocks encode ridge displacement as a fraction of the full span.
export const offsets = [0, -0.06, 0.06, -0.12, 0.12];
export function measuredRoof(points, height, code) {
  if (!code) return;
  const offset = offsets[Math.floor(code / 18000)];
  if (offset === undefined) return;
  const angle = (Math.floor((code % 18000) / 100) * Math.PI) / 180,
    x = Math.cos(angle),
    z = Math.sin(angle);
  let min = Infinity,
    max = -Infinity;
  for (const p of points) {
    const d = p.x * x + p.y * z;
    min = Math.min(min, d);
    max = Math.max(max, d);
  }
  const width = max - min,
    rise = Math.min(height - 2.5, (code % 100) / 10);
  if (width < 4 || rise <= 0) return;
  const mid = min + width * (0.5 + offset);
  return {
    x,
    z,
    width,
    mid,
    rise,
    slope: rise / (max - mid),
    negativeSlope: rise / (mid - min),
  };
}
