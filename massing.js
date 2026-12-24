import * as T from "three";

// Buildings raised from a mapped outline: walls with openings on every side,
// flat or tilted roofs, and rows of windows.
const area = (points) => points.reduce((sum, [x, z], i) => {
  const [u, w] = points[(i + 1) % points.length];
  return sum + x * w - u * z;
}, 0);
// The kit wants outlines anticlockwise seen from above.
export const turned = (points) => area(points) < 0 ? points : [...points].reverse();

// Evenly spaced openings along a wall of length l. Rows are
// [sill, height, arch rise, width].
export const bays = (l, pitch, rows, { w = 1.3, from = 0, to = l, ...rest } = {}) => {
  const n = Math.max(0, Math.floor((to - from) / pitch + 0.01)), edge = (to - from - n * pitch) / 2;
  return Array.from({ length: n }, (_, i) => rows.map(([v, h, arch = 0, wide = w]) =>
    ({ u: from + edge + (i + 0.5) * pitch, v, h, w: wide, arch, ...rest }))).flat();
};

// A convex outline moved inwards by d.
export const inset = (points, d) => points.map((b, i) => {
  const a = points[(i + points.length - 1) % points.length], c = points[(i + 1) % points.length];
  const n = ([x, z], [u, w]) => { const l = Math.hypot(u - x, w - z); return [(z - w) / l, (u - x) / l]; };
  const [p, q] = [n(a, b), n(b, c)], k = d / (1 + p[0] * q[0] + p[1] * q[1]);
  return [b[0] - (p[0] + q[0]) * k, b[1] - (p[1] + q[1]) * k];
});

export function massing(kit) {
  const { at, add, skin, box } = kit;
  // Draw on the side from a to b: x runs along it and z looks outwards.
  const side = (a, b, draw) => {
    const dx = b[0] - a[0], dz = b[1] - a[1];
    at(a[0], 0, a[1], Math.atan2(-dz, dx), () => draw(Math.hypot(dx, dz)));
  };
  // Walls round a turned outline. `holes` gets the length and number of a
  // side; null leaves that side open.
  function walls(points, y0, y1, mat, holes = () => [], options = {}) {
    points.forEach((a, i) => side(a, points[(i + 1) % points.length], (l) => {
      const cut = l > 0.05 ? holes(l, i) : null;
      if (cut) skin(0, l, y0, y1, cut, mat, { cell: 4, ...options });
    }));
  }
  // A roof over an outline. `y` is a height or a function of the place.
  function cap(points, y, mat, reach = 9) {
    const height = typeof y === "function" ? y : () => y;
    const flat = points.map(([x, z]) => new T.Vector2(x, z)), out = [];
    const split = (a, b, c) => {
      const sides = [[a, b, c], [b, c, a], [c, a, b]].sort((p, q) => q[0].distanceTo(q[1]) - p[0].distanceTo(p[1]));
      const [p, q, r] = sides[0];
      if (p.distanceTo(q) < reach) { out.push(a, b, c); return; }
      const mid = p.clone().add(q).multiplyScalar(0.5);
      split(p, mid, r);
      split(mid, q, r);
    };
    for (const [i, j, k] of T.ShapeUtils.triangulateShape(flat, [])) {
      const [a, b, c] = [flat[i], flat[j], flat[k]];
      if ((b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x) > 0) split(a, c, b); else split(a, b, c);
    }
    const g = new T.BufferGeometry().setFromPoints(out.map((p) => new T.Vector3(p.x, height(p.x, p.y), p.y)));
    g.computeVertexNormals();
    g.setAttribute("uv", new T.Float32BufferAttribute(out.flatMap((p) => [p.x, p.y]), 2));
    add(g, 0, 0, 0, mat);
  }
  // Any flat face from its corners, anticlockwise seen from the front.
  function face(corners, mat) {
    const [o] = corners.map((p) => new T.Vector3(...p)), list = [];
    const p = corners.map((c) => new T.Vector3(...c));
    for (let i = 1; i < p.length - 1; i++) list.push(o, p[i], p[i + 1]);
    const g = new T.BufferGeometry().setFromPoints(list);
    g.computeVertexNormals();
    const along = new T.Vector3().subVectors(p[1], p[0]).normalize(), up = new T.Vector3().crossVectors(new T.Vector3().fromBufferAttribute(g.attributes.normal, 0), along);
    g.setAttribute("uv", new T.Float32BufferAttribute(list.flatMap((q) => [q.dot(along), q.dot(up)]), 2));
    add(g, 0, 0, 0, mat);
  }
  // Hipped or gabled roof on a rectangle, ridge along the longer side. `hip`
  // moves the ridge ends inwards, both alike or each its own way.
  function pitched(x0, z0, x1, z1, eave, ridge, mat, { hip = 0, gable = mat, turn = x1 - x0 < z1 - z0, over = 0.4 } = {}) {
    const [l, d] = turn ? [z1 - z0, x1 - x0] : [x1 - x0, z1 - z0], fall = (ridge - eave) / (d / 2) * over;
    at((x0 + x1) / 2, 0, (z0 + z1) / 2, turn ? Math.PI / 2 : 0, () => {
      const hips = Array.isArray(hip) ? hip : [hip, hip], w = d / 2 + over, y = eave - fall;
      const u = hips.map((h) => l / 2 + (h ? over : 0)), r = hips.map((h) => l / 2 - h);
      const n = Math.max(1, Math.ceil(l / 9)), at = (t, [a, b]) => -a + (a + b) * t;
      for (const s of [-1, 1]) for (let i = 0; i < n; i++) {
        const [a, b] = [i / n, (i + 1) / n].map((t) => s > 0 ? t : 1 - t);
        face([[at(a, u), y, s * w], [at(b, u), y, s * w], [at(b, r), ridge, 0], [at(a, r), ridge, 0]], mat);
      }
      for (const s of [-1, 1]) {
        const e = s > 0 ? 1 : 0;
        if (hips[e]) face([[s * u[e], y, s * w], [s * u[e], y, -s * w], [s * r[e], ridge, 0]], mat);
        else face([[s * l / 2, eave, s * d / 2], [s * l / 2, eave, -s * d / 2], [s * l / 2, ridge, 0]], gable);
      }
    });
  }
  // Parapet or eaves board: a band standing proud of the walls.
  const band = (points, y, h, out, mat) => kit.sweep(points, [[0, y], [out, y], [out, y + h], [-0.5, y + h]], mat);
  return { side, walls, cap, face, pitched, band, box };
}
