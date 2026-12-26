import { boards, cells, lines, shutDoors, walls } from "../domain/west-passage.js";
import { light, pack, sheet } from "../indoor-sheets.js";
import { finish } from "../metro-way-meshes.js";

// The passage west to Sokos and Forum (domain/west-passage.js) as triangles, with the line of light
// under its ceiling. Its walls run at any angle, so each side is built from its two corners.
const { floor, wall, ceiling, steel, dark, glass, lamp } = finish;
const texel = { [lamp]: 1e9, [glass]: 1e9, [floor]: 0.35, [ceiling]: 0.5, [wall]: 0.35 };

export function westMeshes() {
  const solid = sheet(texel, 0.25), lamps = [], signs = [], { quad } = solid;
  const at = ([u, w], y) => [u, y, w], along = (p, q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), d = [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; return { l, d, spot: (s, out = 0) => [p[0] + d[0] * s - d[1] * out, p[1] + d[1] * s + d[0] * out] }; };
  for (const { points, floor: low, ceiling: high } of cells) {
    // Fans, for some have five corners.
    for (let i = 1; i < points.length - 1; i += 2) {
      const four = [points[0], points[i], points[i + 1], points[i + 2] ?? points[i + 1]];
      if (four[2] === four[3]) { const [a, b, c] = four, half = [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2]; four.splice(0, 4, a, b, c, half); }
      quad(...four.map((p) => at(p, high(...p))), ceiling);
      // The other way round from the same corner: a face takes its direction from the sides there.
      quad(...[0, 3, 2, 1].map((k) => at(four[k], low(...four[k]))), floor);
    }
  }
  // A face between two corners that shows to the right of the way from p to q.
  for (const { p, q, cell, holes } of walls) {
    const { l, spot } = along(p, q), low = (s) => cell.floor(...spot(s)), high = (s) => cell.ceiling(...spot(s));
    const face = (s, t, y0, y1) => { if (t > s + 0.02) quad(at(spot(s), y0(s)), at(spot(t), y0(t)), at(spot(t), y1(t)), at(spot(s), y1(s)), wall); };
    let from = 0;
    for (const { gate, from: s, to } of holes) {
      face(from, s, low, high); face(s, to, () => gate.floor + gate.high, high); from = to;
      // The reveal up to the wall that the stairs bring with them.
      const y = gate.floor, top = y + gate.high, [a, b, c, d] = [spot(s), spot(to), spot(to, -0.1), spot(s, -0.1)];
      quad(at(a, y), at(b, y), at(c, y), at(d, y), floor); quad(at(d, top), at(c, top), at(b, top), at(a, top), steel);
      quad(at(a, y), at(d, y), at(d, top), at(a, top), steel); quad(at(c, y), at(b, y), at(b, top), at(c, top), steel);
    }
    face(from, l, low, high);
  }
  // One line of light, a hand wide, a little under the ceiling.
  const lid = (p) => { let best = Infinity; for (const { points, ceiling: high } of cells) if (points.every(([u, w], i) => { const [a, b] = points[(i + 1) % points.length]; return (a - u) * (p[1] - w) - (b - w) * (p[0] - u) >= -0.01; })) best = Math.min(best, high(...p)); return best; };
  for (const [p, q] of lines) {
    const { l, spot } = along(p, q), n = Math.max(1, Math.round((l - 0.6) / 3)), step = (l - 0.6) / n;
    for (let i = 0; i < n; i++) {
      const s = 0.3 + step * i + 0.15, t = 0.3 + step * (i + 1) - 0.15, y = (v) => lid(spot(v)) - 0.03, [a, b] = [s, t].map(y), c = [spot(s, -0.07), spot(t, -0.07), spot(t, 0.07), spot(s, 0.07)];
      quad(at(c[0], a), at(c[1], b), at(c[2], b), at(c[3], a), lamp);
      const m = Math.max(1, Math.round((t - s) / 0.7));
      for (let k = 0; k < m; k++) { const v = s + (t - s) * (k + 0.5) / m, [u, w] = spot(v); lamps.push([u, y(v) - 0.06, w, 1.75 * (t - s) / m, 0, -1]); }
    }
  }
  // Plates that stand before a wall, seen by whoever looks along d.
  const plate = (middle, d, back, half, y0, y1, id) => { const right = [-d[1], d[0]], p = (s) => [middle[0] - d[0] * back + right[0] * s, middle[1] - d[1] * back + right[1] * s]; quad(at(p(-half), y0), at(p(half), y0), at(p(half), y1), at(p(-half), y1), id); };
  for (const { at: middle, d, floor: y } of shutDoors) {
    const right = [-d[1], d[0]], part = (s) => [middle[0] + right[0] * s, middle[1] + right[1] * s];
    for (const s of [-0.62, 0.62]) plate(part(s), d, 0.035, 0.605, y + 0.02, y + 2.28, steel);
    // The joints between leaves of steel.
    plate(middle, d, 0.02, 1.25, y, y + 2.3, dark);
    plate(middle, d, 0.035, 1.29, y + 2.3, y + 2.4, steel);
  }
  // Boards that hang across the way, with a dark back.
  for (const { at: middle, d, floor: y, row } of boards) {
    const wide = 3, high = wide / 8, right = [-d[1], d[0]], from = [middle[0] - right[0] * wide / 2, middle[1] - right[1] * wide / 2];
    signs.push({ at: [from[0], y + 2.35, from[1]], way: right, size: [wide, high], row });
    plate(middle, d, -0.012, wide / 2 + 0.03, y + 2.32, y + 2.38 + high, dark); plate(middle, d.map((v) => -v), 0.05, wide / 2 + 0.03, y + 2.32, y + 2.38 + high, dark);
  }
  return { ...light(solid), solid: pack(solid), lamps, signs, treads: [] };
}
