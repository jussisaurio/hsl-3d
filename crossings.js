import {
  kerbed,
  strip,
  stripCode,
  stripAxis,
  stripType,
  stripStride,
} from "./domain/street-strips.js";
// Project surveyed crossing nodes onto the actual road strips. The encoded
// band is appended after the catenary pass so it cannot change pole placement.
export function markCrossings(raw, points) {
  if (!points?.length) return raw;
  const buckets = new Map(),
    cell = (x, z) => Math.floor(x / 32) + 128 * Math.floor(z / 32);
  for (const point of points) {
    const k = cell(...point);
    if (!buckets.has(k)) buckets.set(k, []);
    buckets.get(k).push(point);
  }
  const nearest = new Map();
  const axis = {};
  for (let i = 0; i < raw.length; i += stripStride) {
    if (stripType(raw[i + 5]) !== strip.road || !stripAxis(raw, i, axis))
      continue;
    const { x, z, u, v, length, dx, dz, width: half } = axis;
    for (
      let a = Math.floor((Math.min(x, u) - 2) / 32);
      a <= Math.floor((Math.max(x, u) + 2) / 32);
      a++
    )
      for (
        let b = Math.floor((Math.min(z, v) - 2) / 32);
        b <= Math.floor((Math.max(z, v) + 2) / 32);
        b++
      ) {
        const candidates = buckets.get(a + 128 * b);
        if (!candidates) continue;
        for (const point of candidates) {
          const [px, pz] = point;
          const t = Math.max(
            0,
            Math.min(length, (px - x) * dx + (pz - z) * dz),
          );
          const cx = x + t * dx,
            cz = z + t * dz;
          const error = (cx - px) ** 2 + (cz - pz) ** 2;
          if (
            error > 1.8 ** 2 ||
            error >= (nearest.get(point)?.error ?? Infinity)
          )
            continue;
          nearest.set(point, { cx, cz, dx, dz, half, error, base: raw[i + 1] });
        }
      }
  }
  if (!nearest.size) return raw;
  const paved = pavingOf(raw);
  const out = [],
    used = [];
  for (const { cx, cz, dx, dz, half, base } of nearest.values()) {
    if (used.some(([x, z]) => (cx - x) ** 2 + (cz - z) ** 2 < 3.6 ** 2))
      continue;
    used.push([cx, cz]);
    const width = half >= 5 ? 2.08 : 1.6;
    const span = half - 0.28;
    const code = stripCode(strip.zebra, half);
    function vertex(side, long) {
      const s = span * side,
        l = width * long;
      out.push(cx - dz * s + dx * l, base, cz + dx * s + dz * l, s, l, code);
    }
    vertex(1, -1);
    vertex(1, 1);
    vertex(-1, 1);
    vertex(-1, 1);
    vertex(-1, -1);
    vertex(1, -1);
    // A lowered kerb and a field of warning studs at either end.
    if (kerbed(half)) for (const side of [-1, 1]) {
      if (!paved(cx - dz * side * (half + 0.5), cz + dx * side * (half + 0.5))) continue;
      const ramp = stripCode(strip.tactile, half);
      const edge = (reach, long) => {
        const s = side * (half + reach), l = width * long;
        out.push(cx - dz * s + dx * l, base, cz + dx * s + dz * l, s, l, ramp);
      };
      edge(-0.28, -1);
      edge(-0.28, 1);
      edge(1.02, 1);
      edge(1.02, 1);
      edge(1.02, -1);
      edge(-0.28, -1);
    }
  }
  const result = new Float32Array(raw.length + out.length);
  result.set(raw);
  result.set(out, raw.length);
  return result;
}

// Whether a kerb and its setts are drawn at a point.
function pavingOf(raw) {
  const cells = new Map(), cell = 16;
  for (let i = 0; i < raw.length; i += 18) {
    const kind = stripType(raw[i + 5]);
    if (kind !== strip.pavement && kind !== strip.kerb) continue;
    const x = [raw[i], raw[i + 6], raw[i + 12]], z = [raw[i + 2], raw[i + 8], raw[i + 14]];
    for (let a = Math.floor(Math.min(...x) / cell); a <= Math.max(...x) / cell; a++)
      for (let b = Math.floor(Math.min(...z) / cell); b <= Math.max(...z) / cell; b++) {
        const key = a * 4096 + b, list = cells.get(key);
        if (list) list.push([x, z]); else cells.set(key, [[x, z]]);
      }
  }
  return (px, pz) => !!cells.get(Math.floor(px / cell) * 4096 + Math.floor(pz / cell))?.some(([x, z]) => {
    const side = (a, b) => (x[b] - x[a]) * (pz - z[a]) - (z[b] - z[a]) * (px - x[a]);
    const s = [side(0, 1), side(1, 2), side(2, 0)];
    return s.every((v) => v >= 0) || s.every((v) => v <= 0);
  });
}
