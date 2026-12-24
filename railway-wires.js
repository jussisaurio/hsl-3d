import { localHeight, span } from "./surface.js";

// Infer portals on the north-south rail approach to Helsinki Central.
// Wire centres come directly from the rendered rails. Portal spacing,
// heights and the steelwork between them are illustrative.
export function approachWires(key, rail, grid, base, surface = (x, z) => localHeight(grid, x, z)) {
  if (!rail.length || !/^932[67]-474[01]$/.test(key)) return base;
  const lines = [],
    portals = new Map();
  // These tracks run north and south.
  const floor = (x, z) => surface(x, z, 0, 1);
  const emit = (a, b, w, kind = 0) => lines.push(...a, ...b, w, kind);
  const step = 52;
  for (let i = 0; i < rail.length; i += 4) {
    let [x, z, u, v] = rail.subarray(i, i + 4);
    if (v < z) {
      [x, z, u, v] = [u, v, x, z];
    }
    if (v - z < 0.01) continue;
    const slope = (u - x) / (v - z);
    const at = (y) => x + slope * (y - z);
    let first = Math.max(0, z),
      last = Math.min(span, v);
    if (Math.abs(slope) > 0.00001) {
      const a = z - x / slope,
        b = z + (span - x) / slope;
      first = Math.max(first, Math.min(a, b));
      last = Math.min(last, Math.max(a, b));
    } else if (x < 0 || x >= span) continue;
    if (last <= first) continue;
    const cuts = [first, last];
    for (let p = span - 36; p > first; p -= step) {
      if (p > last || p < 0) continue;
      const px = at(p);
      if (!portals.has(p)) portals.set(p, []);
      portals.get(p).push(px);
      cuts.push(p);
    }
    cuts.sort((a, b) => a - b);
    const wire = (p, h) => [at(p), floor(at(p), p) + 5.83 + h, p];
    const rise = (p) =>
      0.42 +
      0.44 * Math.pow(1 - (2 * ((span - 36 - p + step) % step)) / step, 2);
    for (let j = 1; j < cuts.length; j++) {
      const a = cuts[j - 1],
        b = cuts[j];
      const count = Math.ceil(Math.hypot(at(b) - at(a), b - a) / 13);
      for (let k = 0; k < count; k++) {
        const l = a + ((b - a) * k) / count,
          r = a + ((b - a) * (k + 1)) / count;
        emit(wire(l, 0), wire(r, 0), 0.035);
        emit(wire(l, rise(l)), wire(r, rise(r)), 0.025);
        if (k) emit(wire(l, 0), wire(l, rise(l)), 0.019);
      }
    }
  }
  for (const [z, xs] of portals) {
    xs.sort((a, b) => a - b);
    const sets = [];
    for (const x of xs) {
      if (!sets.length || x - sets.at(-1).at(-1) > 14) sets.push([]);
      if (!sets.at(-1).length || x - sets.at(-1).at(-1) > 0.45)
        sets.at(-1).push(x);
    }
    for (const group of sets) {
      const l = group[0] - 3.2,
        r = group.at(-1) + 3.2;
      const y = Math.max(...group.map((x) => floor(x, z))) + 8.23;
      const count = Math.ceil((r - l) / 1.65);
      for (const h of [0, 0.82]) emit([l, y + h, z], [r, y + h, z], 0.146, 1);
      for (let i = 0; i < count; i++) {
        const a = l + ((r - l) * i) / count,
          b = l + ((r - l) * (i + 1)) / count;
        emit(
          [a, y + 0.82 * (i % 2), z],
          [b, y + 0.82 * (1 - (i % 2)), z],
          0.073,
          1,
        );
      }
      function mast(x) {
        const h = floor(x, z);
        emit([x, h - 0.15, z], [x, y + 0.9, z], 0.26, 1);
        emit([x, h, z], [x, h + 0.65, z], 0.54, 2);
      }
      mast(l);
      mast(r);
      let last = l;
      for (let i = 0; i < group.length; i++) {
        const x = group[i],
          h = floor(x, z) + 5.83;
        if (i && x - last > 31 && x - group[i - 1] > 6) {
          last = (x + group[i - 1]) / 2;
          mast(last);
        }
        emit([x, y, z], [x, h, z], 0.046, 1);
        emit([x, y - 0.16, z], [x, y - 0.66, z], 0.152, 2);
        emit([x - 0.68, h + 0.31, z], [x + 0.68, h + 0.31, z], 0.068, 1);
      }
    }
  }
  const joined = new Float32Array(base.length + lines.length);
  joined.set(base);
  joined.set(lines, base.length);
  return joined;
}
