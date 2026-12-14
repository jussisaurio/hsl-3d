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
  for (let i = 0; i < raw.length; i += 36) {
    const half = raw[i + 5];
    if (half < 2) continue;
    const x = (raw[i] + raw[i + 24]) * 0.5,
      z = (raw[i + 2] + raw[i + 26]) * 0.5;
    const u = (raw[i + 6] + raw[i + 12]) * 0.5,
      v = (raw[i + 8] + raw[i + 14]) * 0.5;
    const length = Math.hypot(u - x, v - z);
    if (length < 0.1) continue;
    const dx = (u - x) / length,
      dz = (v - z) / length;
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
          nearest.set(point, { cx, cz, dx, dz, half, error });
        }
      }
  }
  if (!nearest.size) return raw;
  const out = [],
    used = [];
  for (const { cx, cz, dx, dz, half } of nearest.values()) {
    if (used.some(([x, z]) => (cx - x) ** 2 + (cz - z) ** 2 < 3.6 ** 2))
      continue;
    used.push([cx, cz]);
    const width = half >= 5 ? 2.08 : 1.6;
    const span = half - 0.28;
    function vertex(side, long) {
      const s = span * side,
        l = width * long;
      out.push(cx - dz * s + dx * l, 0, cz + dx * s + dz * l, s, l, -20 - half);
    }
    vertex(1, -1);
    vertex(1, 1);
    vertex(-1, 1);
    vertex(-1, 1);
    vertex(-1, -1);
    vertex(1, -1);
  }
  const result = new Float32Array(raw.length + out.length);
  result.set(raw);
  result.set(out, raw.length);
  return result;
}
