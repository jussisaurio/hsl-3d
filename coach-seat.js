import { coachFinish } from "./domain/vehicle-finishes.js";
import * as T from "three";

// Build each variant once per worker. The assembler copies these immutable
// templates into the existing carriage batch. Reverse rows use the same trim.
// Flat panels carry normals that lean outwards at their corners, so a pair
// of triangles shades like a stuffed cushion.
export function surface(points, normals, uv) {
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(points, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  if (normals) g.setAttribute("normal", new T.Float32BufferAttribute(normals, 3));
  else g.computeVertexNormals();
  return g;
}

// A rounded slab in the XY plane, `depth` thick. The rim shares its normals
// with both caps, and a centre vertex keeps the middle of each cap flat.
export function pillow(outline, depth, { puff = 0.8, base = true } = {}) {
  const pos = [], norm = [], uv = [];
  const count = outline.length;
  const cx = outline.reduce((a, p) => a + p[0], 0) / count;
  const cy = outline.reduce((a, p) => a + p[1], 0) / count;
  const xs = outline.map((p) => p[0]), ys = outline.map((p) => p[1]);
  const x0 = Math.min(...xs), w = Math.max(...xs) - x0;
  const y0 = Math.min(...ys), h = Math.max(...ys) - y0;
  // Mean of the two edge normals at every corner, for an anticlockwise loop.
  const rim = outline.map(([x, y], i) => {
    const [a, b] = outline[(i + count - 1) % count], [c, d] = outline[(i + 1) % count];
    const u = new T.Vector2(y - b, a - x).normalize().add(new T.Vector2(d - y, x - c).normalize());
    return u.normalize();
  });
  function add(x, y, z, nx, ny, nz) {
    const s = 1 / Math.hypot(nx, ny, nz);
    pos.push(x, y, z);
    norm.push(nx * s, ny * s, nz * s);
    uv.push((x - x0) / w, (y - y0) / h);
  }
  for (let i = 0; i < count; i++) {
    const j = (i + 1) % count;
    const corner = (k, s) =>
      add(outline[k][0], outline[k][1], (s * depth) / 2, rim[k].x, rim[k].y, s * puff);
    for (const s of [-1, 1]) {
      add(cx, cy, (s * depth) / 2, 0, 0, s);
      corner(s > 0 ? i : j, s);
      corner(s > 0 ? j : i, s);
    }
    // The bottom of a pad is buried in the part that carries it.
    if (!base && outline[i][1] === y0 && outline[j][1] === y0) continue;
    corner(i, -1);
    corner(j, -1);
    corner(j, 1);
    corner(i, -1);
    corner(j, 1);
    corner(i, 1);
  }
  return surface(pos, norm, uv);
}

// Rounded rectangle, anticlockwise from the lower left.
export function rounded(w, h, r, steps = 1) {
  const points = [];
  for (const [sx, sy, from] of [[-1, -1, 2], [1, -1, 3], [1, 1, 0], [-1, 1, 1]])
    for (let i = 0; i <= steps; i++) {
      const a = ((from + i / steps) * Math.PI) / 2;
      points.push([
        sx * (w / 2 - r) + r * Math.cos(a),
        sy * (h / 2 - r) + r * Math.sin(a),
      ]);
    }
  return points;
}

// Straight tube runs between explicit joints. Equal arc steps would cut
// across the bends of a short handle.
class Bends extends T.Curve {
  constructor(points) {
    super();
    this.points = points.map((p) => new T.Vector3(...p));
  }
  getPointAt(t) {
    const { points } = this, k = t * (points.length - 1);
    const i = Math.min(points.length - 2, Math.floor(k + 1e-6));
    return points[i].clone().lerp(points[i + 1], k - i);
  }
  getTangentAt(t) {
    const { points } = this, k = Math.round(t * (points.length - 1));
    return points[Math.min(points.length - 1, k + 1)].clone()
      .sub(points[Math.max(0, k - 1)]).normalize();
  }
}
export function pipe(points, radius, sides) {
  return new T.TubeGeometry(new Bends(points), points.length - 1, radius, sides);
}

// A continuous L profile joins the cushion and shell. The top seam is
// buried inside the head pad. The side cheeks close the two ends.
function templates(facing, mate) {
  const profile = [
    [0.225, -0.1],
    [-0.235, -0.105],
    [-0.292, 0.61],
    [-0.212, 0.61],
    [-0.158, 0.012],
    [0.206, 0.016],
  ];
  const shell = { pos: [], norm: [], uv: [] },
    fabric = { pos: [], norm: [], uv: [] };
  const half = 0.211;
  // Wind each triangle to agree with its own shading normals.
  function triangle(out, corners) {
    const [a, b, c] = corners.map(({ p }) => new T.Vector3(...p));
    const face = b.sub(a).cross(c.sub(a));
    const n = corners[0].n;
    if (face.x * n[0] + face.y * n[1] + face.z * n[2] < 0) corners.reverse();
    for (const { p, n, st } of corners) {
      out.pos.push(...p);
      out.norm.push(...n);
      out.uv.push(...st);
    }
  }
  // The underside is never in view.
  for (const i of [1, 3, 4, 5]) {
    const next = (i + 1) % profile.length;
    const [za, ya] = profile[i], [zb, yb] = profile[next];
    const l = Math.hypot(zb - za, yb - ya);
    const tz = (zb - za) / l, ty = (yb - ya) / l;
    const lean = i < 2 ? 0.3 : 0.4;
    // Outward from a clockwise loop in the (z, y) plane, leaning away
    // from the middle of the panel.
    const corner = (sx, along) => ({
      p: [sx * half, along < 0 ? ya : yb, (along < 0 ? za : zb) * facing],
      n: [sx * lean, tz + along * ty * lean, (along * tz * lean - ty) * facing],
      st: [(sx + 1) / 2, (along + 1) / 2],
    });
    const out = i < 2 ? shell : fabric;
    triangle(out, [corner(-1, -1), corner(1, -1), corner(1, 1)]);
    triangle(out, [corner(-1, -1), corner(1, 1), corner(-1, 1)]);
  }
  // Paired seats hide the two cheeks that face each other.
  for (const side of [-1, 1]) {
    if (side === mate) continue;
    for (const cheek of [[0, 1, 4], [4, 5, 0], [1, 2, 3], [3, 4, 1]])
      triangle(shell, cheek.map((k) => {
        const [z, y] = profile[k];
        return { p: [side * half, y, z * facing], n: [side, 0, 0], st: [(z + 0.3) * 2, y] };
      }));
  }
  const pad = pillow(
    [[-0.2175, -0.066], [0.2175, -0.066], [0.2175, 0.002], [0.202, 0.036],
     [0.166, 0.052], [-0.166, 0.052], [-0.202, 0.036], [-0.2175, 0.002]],
    0.112, { base: false },
  );
  const grip = pipe(
    [[-0.139, 0.66, 0], [-0.121, 0.726, 0], [0.121, 0.726, 0], [0.139, 0.66, 0]],
    0.0118, 3,
  );
  const make = ({ pos, norm, uv }) => surface(pos, norm, uv);
  return { shell: make(shell), panel: make(fabric), pad, grip };
}
const variants = new Map();
export function addSeat(part, { x, y, z, facing }, style) {
  const mate = (Math.abs(x) > 0.5 ? -1 : 1) * Math.sign(x), key = facing + "/" + mate;
  if (!variants.has(key)) variants.set(key, templates(facing, mate));
  const { shell, panel, pad, grip } = variants.get(key);
  const back = z - 0.253 * facing;
  part(shell, x, y, z, style.shell, coachFinish.moulding);
  part(panel, x, y, z, style.fabric, coachFinish.upholstery);
  part(pad, x, y + 0.624, back, style.pad, coachFinish.pad);
  part(grip, x, y, back, "#aeb6ba", coachFinish.grip);
}
