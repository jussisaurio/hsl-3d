import { hash } from "./wall-frames.js";
import { edges, kinds, kitRanges, parts, reachOf } from "./roof-kinds.js";

// Rooftop equipment placed by rule on the measured planes: chimneys along
// ridges, dormers and skylights on attic slopes, plant on flat roofs. It is
// illustrative, not an inventory. Everything is a box, so one tile needs one
// instanced draw. The shader reads the kind and draws louvres, glass or
// rungs on it.
// Landmarks keep their own silhouettes: west, north, east and south edges.
const listed = [
  [2598, 2917, 2648, 2967], [-95, -560, 266, 414], [640, 310, 830, 526], [1090, 478, 1296, 740],
  [-835, -1640, -485, -1270], [-416, -110, -153, 165], [-521, -817, -154, -206], [-179, -301, 65, 75],
  [-504, -268, -257, -41], [180, 400, 336, 538], [210, 150, 360, 342], [-1090, -141, -909, 56],
  [19, 827, 142, 956], [672, 522, 1020, 767], [108, 455, 196, 474],
];
export const excluded = (x, z) => listed.some(([a, b, c, d]) => x > a && x < c && z > b && z < d);

export function roofKit(planes, { vertices: v, indices }) {
  const items = [];
  const metal = [0.52, 0.54, 0.55], dark = [0.20, 0.21, 0.225], pale = [0.69, 0.70, 0.69];
  for (const plane of planes) {
    const { width, length, cos, tx, tz, dx, dz, nx, ny, nz, seed, kind } = plane;
    if (plane.area < 14 || kind === kinds.glass || cos < 0.4 || plane.y0 < 4) continue;
    const centre = [plane.x + (width / 2) * tx + (length / 2) * cos * dx, plane.z + (width / 2) * tz + (length / 2) * cos * dz];
    if (excluded(...centre)) continue;
    const o = indices[plane.members[0] * 3] * 5, sin = Math.sqrt(1 - cos * cos);
    const at = (u, w) => {
      const x = plane.x + u * tx + w * cos * dx, z = plane.z + u * tz + w * cos * dz;
      return [x, v[o + 1] - ((x - v[o]) * nx + (z - v[o + 2]) * nz) / ny, z];
    };
    let shape;
    const inside = (u, w, margin) => {
      shape ??= plane.members.map((i) => [0, 1, 2].map((k) => {
        const q = indices[i * 3 + k] * 5, x = v[q] - plane.x, z = v[q + 2] - plane.z;
        return [x * tx + z * tz, (x * dx + z * dz) / cos];
      }));
      if (!shape.some(([a, b, c]) => {
        const s = (p, q) => (q[0] - p[0]) * (w - p[1]) - (q[1] - p[1]) * (u - p[0]);
        const i = s(a, b), j = s(b, c), k = s(c, a);
        return (i >= 0 && j >= 0 && k >= 0) || (i <= 0 && j <= 0 && k <= 0);
      })) return false;
      return plane.edges.every(({ p, q, length: l }) => {
        const t = Math.max(0, Math.min(1, ((u - p[0]) * (q[0] - p[0]) + (w - p[1]) * (q[1] - p[1])) / (l * l)));
        return Math.hypot(u - p[0] - t * (q[0] - p[0]), w - p[1] - t * (q[1] - p[1])) > margin;
      });
    };
    // Keep the frame right handed, whichever way the slope faces.
    const s = dz * tx - dx * tz < 0 ? -1 : 1;
    const busy = [];
    const free = (u, w, r) => busy.every(([a, b, c]) => Math.hypot(u - a, w - b) > r + c) && inside(u, w, r);
    // An upright box centred on (u, w), or one lying on the slope.
    const add = (part, [x, y, z], w, h, d, color, lying = false, tilt = 0) => {
      const c = lying ? cos : Math.cos(tilt), f = lying ? sin : Math.sin(tilt);
      items.push({ reach: reachOf(w, h, d, part), paint: [...color, part], matrix: [
        s * tx * w, 0, s * tz * w, 0, lying || tilt ? dx * f * h : 0, lying || tilt ? c * h : h, lying || tilt ? dz * f * h : 0, 0,
        dx * c * d, -f * d, dz * c * d, 0, x, y, z, 1] });
    };
    const roll = (n) => hash(centre[0] * 0.37 + n * 1.71, centre[1] * 0.53 + n * 2.93);
    const drop = length * sin, pitch = Math.acos(cos);

    if (plane.flat) {
      const { area } = plane;
      if (kind === kinds.deck) {
        for (const e of plane.edges) if (e.type === edges.verge && e.length > 1.5) terrace(e);
        for (let n = 0; n < 3; n++) {
          const u = width * roll(n), w = length * roll(n + 9);
          if (!free(u, w, 0.75)) continue;
          busy.push([u, w, 0.8]);
          const p = at(u, w);
          add(parts.plain, [p[0], p[1] - 0.02, p[2]], 1.3, 0.5, 0.45, [0.36, 0.27, 0.19]);
          add(parts.shrub, [p[0], p[1] + 0.44, p[2]], 1.2, 0.42 + 0.3 * roll(n + 4), 0.38, [0.21, 0.31, 0.13]);
        }
        continue;
      }
      if (area < 45) continue;
      if (area > 220 && seed * 5.3 % 1 > 0.58 && kind !== kinds.sedum) {
        const half = seed * 9.1 % 1 > 0.5 ? 1 : 0.6;
        let left = 70;
        for (let w = 2.2; w < length - 1.5; w += 1.75) for (let u = 4.3; u < width * half - 3 && left; u += 6.2)
          if (inside(u, w, 1.1) && inside(u - 2.9, w, 1.1) && inside(u + 2.9, w, 1.1)) {
            const p = at(u, w);
            add(parts.solar, [p[0], p[1] + 0.2, p[2]], 6, 0.05, 1.05, [0.06, 0.08, 0.13], false, 0.2);
            busy.push([u - 1.7, w, 1.9], [u + 1.7, w, 1.9]);
            left--;
          }
      }
      const count = Math.min(12, Math.ceil(area / 95));
      for (let n = 0; n < count; n++) {
        const u = width * roll(n * 3 + 1), w = length * roll(n * 3 + 2), pick = roll(n * 3 + 3), p = at(u, w);
        const place = (r) => { if (!free(u, w, r)) return false; busy.push([u, w, r + 0.3]); return true; };
        if (pick < 0.30 && area > 160) {
          const size = 0.85 + 0.4 * roll(n + 40);
          if (!place(1.9 * size)) continue;
          add(parts.plain, [p[0], p[1] - 0.05, p[2]], 3.1 * size, 0.28, 1.5 * size, dark);
          add(parts.plant, [p[0], p[1] + 0.2, p[2]], 3 * size, 1.45 * size, 1.55 * size, pale);
          if (free(u + 3.6 * size, w, 0.6)) {
            const q = at(u + 2.9 * size, w);
            add(parts.plain, [q[0], q[1] + 0.35, q[2]], 2.9 * size, 0.5, 0.55, metal);
          }
        } else if (pick < 0.52) {
          if (!place(0.8)) continue;
          add(parts.plain, [p[0], p[1] - 0.05, p[2]], 0.95, 0.4, 0.95, metal);
          add(parts.plant, [p[0], p[1] + 0.33, p[2]], 0.8, 0.5, 0.8, pale);
        } else if (pick < 0.76) {
          for (let k = 0; k < 4; k++) {
            if (!free(u + k * 2.3, w, 0.85)) break;
            busy.push([u + k * 2.3, w, 0.9]);
            const q = at(u + k * 2.3, w);
            add(parts.glass, [q[0], q[1] - 0.05, q[2]], 1.35, 0.42, 1.35, pale);
          }
        } else if (pick < 0.88) {
          if (!place(0.8)) continue;
          add(parts.plain, [p[0], p[1] - 0.05, p[2]], 1.05, 0.55, 1.05, metal);
          add(parts.plain, [p[0], p[1] + 0.48, p[2]], 1.2, 0.07, 1.2, dark);
        } else if (place(0.4)) pipe(p, 0.8);
      }
      continue;
    }

    // Pitched roofs. Work down from the ridge.
    for (const e of plane.edges) {
      if (e.type !== edges.ridge || e.length < 3 || Math.abs(e.p[1] - e.q[1]) > 0.1 * e.length) continue;
      const u0 = Math.min(e.p[0], e.q[0]), top = (e.p[1] + e.q[1]) / 2, line = at(u0 + e.length / 2, top);
      // The two slopes of a ridge take turns.
      const mine = nx + 0.31 * nz > 0;
      if (mine && e.length > 5 && seed * 3.1 % 1 < 0.62) {
        const p = at(u0 + e.length / 2, top + 0.55);
        add(parts.plain, [p[0], p[1] + 0.2, p[2]], e.length - 1.6, 0.06, 0.36, dark);
      }
      for (let u = u0 + 1.6 + 4 * roll(Math.round(u0) + 60), n = 0; u < u0 + e.length - 1.2; u += 8 + 6 * roll(n + 61), n++) {
        if (roll(n + 70) < 0.5 !== mine) continue;
        const wide = 0.8 + 1.7 * roll(n + 62) ** 2, w = top + 0.5 + 1.1 * roll(n + 63);
        if (!inside(u, w, 0.42)) continue;
        busy.push([u, w, wide / 2 + 0.4]);
        const p = at(u, w), high = line[1] + 0.75 + 0.5 * roll(n + 64), base = p[1] - 0.75;
        const clad = seed * 17 % 1;
        const stack = clad < 0.45 ? [0.47, 0.25, 0.19] : clad < 0.7 ? [0.68, 0.62, 0.53] : plane.color.map((c) => c * 0.72 + 0.02);
        add(clad < 0.7 ? parts.brick : parts.plain, [p[0], base, p[2]], wide, high - base, 0.62, stack);
        add(parts.plain, [p[0], high - 0.02, p[2]], wide - 0.16, 0.2, 0.46, [0.07, 0.07, 0.075]);
        add(parts.plain, [p[0], high + 0.17, p[2]], wide + 0.16, 0.07, 0.8, dark);
        if (roll(n + 65) < 0.2) antenna(p, high);
        if (n % 2 === 0 && length > 3 && length < 13 && free(u + wide / 2 + 0.7, w + length * 0.3, 0.3)) {
          const m = at(u + wide / 2 + 0.7, top + length / 2);
          add(parts.rungs, [m[0], m[1] + 0.05, m[2]], 0.42, 0.05, length - 1.1, dark, true);
        }
      }
    }
    if (width > 5 && drop > 2.7 && pitch > 0.28 && pitch < 1.15) {
      const attic = seed * 11.3 % 1, step = 2.7 + 2.2 * (seed * 23 % 1);
      const count = Math.floor((width - 2.4) / step), start = (width - (count - 1) * step) / 2;
      const dormers = attic < 0.34 && pitch > 0.42 && drop > 2.9;
      if (dormers || attic < 0.72) for (let n = 0; n < count; n++) {
        const u = start + n * step, w = length * (dormers ? 0.66 : 0.5);
        if (!free(u, w, 0.95)) continue;
        busy.push([u, w, 1]);
        const p = at(u, w);
        if (dormers) {
          const gable = seed * 7.7 % 1 > 0.5, tall = Math.min(1.4, drop * 0.6 - (gable ? 0.55 : 0.1)), deep = tall / Math.tan(pitch);
          const mid = [p[0] - (dx * deep) / 2, p[1] - 0.12, p[2] - (dz * deep) / 2];
          const face = seed * 31 % 1 > 0.5 ? [0.83, 0.81, 0.75] : plane.color.map((c) => c * 0.85 + 0.12);
          add(parts.dormer, mid, 1.3, tall + 0.12, deep, face);
          const over = gable ? 0.55 / Math.tan(pitch) : 0.1;
          add(gable ? parts.gable : parts.plain, [mid[0] - (dx * (over - 0.18)) / 2, p[1] + tall, mid[2] - (dz * (over - 0.18)) / 2],
            1.56, gable ? 0.55 : 0.09, deep + 0.18 + over, plane.color.map((c) => c * 0.92));
        } else add(parts.glass, [p[0], p[1] - 0.03, p[2]], 0.86, 0.13, 1.25, dark, true);
      }
    }
    for (let n = 0; n < Math.min(5, width / 13); n++) {
      const u = width * roll(n + 80), w = length * (0.12 + 0.3 * roll(n + 81));
      if (free(u, w, 0.35)) pipe(at(u, w), 0.55 + 0.3 * roll(n + 82));
    }

    function pipe([x, y, z], tall) {
      add(parts.plain, [x, y - 0.12, z], 0.19, tall, 0.19, metal);
      add(parts.plain, [x, y + tall - 0.1, z], 0.34, 0.12, 0.34, dark);
    }
    function antenna([x, , z], y) {
      add(parts.plain, [x, y, z], 0.05, 2.7, 0.05, metal);
      for (let k = 0; k < 4; k++) add(parts.plain, [x, y + 1.75 + k * 0.24, z], 1 - k * 0.14, 0.03, 0.03, metal);
    }
    function terrace({ p, q, length: l }) {
      const a = at(p[0], p[1]), b = at(q[0], q[1]), x = (b[0] - a[0]) / l, z = (b[2] - a[2]) / l;
      // Rungs run along the third axis, so the railing lies on its side.
      items.push({ reach: reachOf(1.05, 0.05, l, parts.rungs), paint: [0.16, 0.17, 0.18, parts.rungs], matrix: [
        0, 1.05, 0, 0, -z * 0.05, 0, x * 0.05, 0, x * l, 0, z * l, 0, (a[0] + b[0]) / 2, a[1] + 0.5, (a[2] + b[2]) / 2, 1] });
    }
  }
  const kept = items.filter(({ matrix }) => !excluded(matrix[12], matrix[14])).sort((a, b) => b.reach - a.reach);
  const matrix = new Float32Array(kept.length * 16), paint = new Float32Array(kept.length * 4);
  for (const [i, item] of kept.entries()) { matrix.set(item.matrix, i * 16); paint.set(item.paint, i * 4); }
  return { matrix, paint, counts: kitRanges.map((range) => kept.filter((item) => item.reach > range).length) };
}
