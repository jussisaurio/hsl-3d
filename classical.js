import * as T from "three";

// Orders, mouldings and roof ornament shared by the modelled monuments.
export function classical(kit) {
  const { at, detail, box, lathe, sweep, add, prism, rod } = kit;

  // One acanthus leaf: a tapered strip that climbs the bell and rolls over.
  function leaf(x, z, y, angle, r, h, w, mat) {
    const spine = [[0, 0, 1], [0.03, 0.45, 1], [0.12, 0.8, 0.86], [0.32, 1, 0.5], [0.42, 0.9, 0.12]];
    const points = [], normals = [], index = [];
    for (const [out, rise, span] of spine) for (const s of [-1, 0, 1]) {
      points.push(s * w * span / 2, rise * h, r + out * h * 0.9 - (s ? 0.05 * w : 0));
      normals.push(s * 0.55, 0.12, 0.83);
    }
    for (let i = 0; i < spine.length - 1; i++) for (const s of [0, 1]) {
      const o = i * 3 + s;
      index.push(o, o + 1, o + 3, o + 1, o + 4, o + 3);
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(points, 3));
    g.setAttribute("normal", new T.Float32BufferAttribute(normals, 3));
    g.setIndex(index);
    add(g.rotateY(angle), x, y, z, mat);
  }
  function corinthian(x, z, y, r, h, mat, half = false) {
    lathe(x, z, [[r, y], [r * 0.98, y + h * 0.5], [r * 1.22, y + h * 0.86]], mat, 10);
    detail(() => {
      lathe(x, z, [[r * 1.07, y], [r * 1.12, y + h * 0.05], [r, y + h * 0.09]], mat, 14);
      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 4;
        if (half && Math.cos(a) < -0.1) continue;
        leaf(x, z, y + h * 0.08, a, r * 0.97, h * 0.42, r * 0.72, mat);
        if (!half || Math.cos(a + 0.39) > -0.1) leaf(x, z, y + h * 0.2, a + Math.PI / 8, r * 0.97, h * 0.55, r * 0.66, mat);
      }
      for (let i = 0; i < 4; i++) {
        const a = Math.PI / 4 + i * Math.PI / 2, s = Math.sin(a), c = Math.cos(a);
        if (half && c < 0) continue;
        const g = new T.TorusGeometry(r * 0.19, r * 0.085, 3, 5);
        add(g.rotateY(a + Math.PI / 2), x + s * r * 1.42, y + h * 0.77, z + c * r * 1.42, mat);
      }
    });
    box(x, y + h * 0.94, z, r * 2.62, h * 0.12, r * 2.62, mat);
  }
  // A full column: plinth, torus base, swelling shaft and capital.
  function column(x, z, y0, y1, r, mat, { sides = 14, order = "corinthian", half } = {}) {
    const head = order === "corinthian" ? r * 2.25 : r * 0.9, foot = r;
    box(x, y0 + foot * 0.2, z, r * 2.75, foot * 0.4, r * 2.75, mat);
    const y = y0 + foot * 0.4, top = y1 - head, h = top - y0 - foot;
    lathe(x, z, [[r * 1.02, y], [r * 0.99, y0 + foot + h * 0.33], [r * 0.93, y0 + foot + h * 0.7], [r * 0.85, top]], mat, sides);
    detail(() => lathe(x, z, [[r * 1.34, y], [r * 1.38, y + r * 0.14], [r * 1.3, y + r * 0.27], [r * 1.1, y + r * 0.33],
      [r * 1.2, y + r * 0.5], [r * 1.02, y + r * 0.6]], mat, sides));
    if (order === "corinthian") corinthian(x, z, top, r * 0.86, head, mat, half);
    else {
      lathe(x, z, [[r * 0.85, top], [r * 0.93, top + r * 0.06], [r * 0.85, top + r * 0.14], [r * 0.87, top + r * 0.3], [r * 1.22, top + r * 0.58], [r * 1.22, top + r * 0.62]], mat, sides);
      box(x, top + r * 0.76, z, r * 2.7, r * 0.28, r * 2.7, mat);
    }
  }
  function pilaster(x, z, y0, y1, w, mat, { proud = 0.22, capital = true } = {}) {
    const head = capital ? w * 1.05 : w * 0.35;
    box(x, (y0 + y1 - head) / 2, z, w, y1 - y0 - head, proud * 2, mat);
    detail(() => {
      box(x, y0 + 0.3, z, w * 1.25, 0.6, proud * 2 + 0.24, mat);
      box(x, y1 - head * 0.06, z, w * 1.36, head * 0.12, proud * 2 + 0.36, mat);
    });
    box(x, y1 - head * 0.53, z, w * 1.02, head * 0.82, proud * 2 + 0.03, mat);
    if (capital) detail(() => {
      for (const i of [-1, 0, 1]) leaf(x + i * w * 0.33, z, y1 - head * 0.94, 0, proud, head * 0.45, w * 0.36, mat);
      for (const i of [-0.5, 0.5]) leaf(x + i * w * 0.72, z, y1 - head * 0.8, 0, proud, head * 0.58, w * 0.36, mat);
    });
  }
  // Architrave, frieze and cornice. Heights are fractions of the total.
  function entablature(points, y, h, mat, { closed = true, out = 0.34, shade = mat } = {}) {
    const row = (o, t) => [o * h * out, y + t * h];
    sweep(points, [row(-1.4, 0), row(0, 0), row(0, 0.13), row(0.12, 0.13), row(0.12, 0.27), row(0.3, 0.3), row(0.3, 0.33), row(0.02, 0.34)], mat, closed);
    sweep(points, [row(0.02, 0.34), row(0.02, 0.66)], shade, closed);
    sweep(points, [row(0.02, 0.66), row(0.2, 0.69), row(0.2, 0.77), row(0.44, 0.79), row(0.9, 0.81), row(0.9, 0.9), row(1.02, 0.92), row(1.14, 0.985), row(1.14, 1), row(-1.4, 1.02)], mat, closed);
    detail(() => {
      const count = points.length;
      for (let i = 0; i < (closed ? count : count - 1); i++) {
        const [ax, az] = points[i], [bx, bz] = points[(i + 1) % count];
        const l = Math.hypot(bx - ax, bz - az), dx = (bx - ax) / l, dz = (bz - az) / l;
        const size = h * 0.085, n = Math.floor(l / (size * 2.3));
        at(ax, 0, az, Math.atan2(-dz, dx), () => {
          for (let k = 0; k < n; k++)
            box((k + 0.5) * l / n, y + h * 0.735, h * out * 0.32, size, h * 0.075, h * out * 0.26, mat);
        });
      }
    });
  }
  // Pediment above an entablature, front plane at z.
  function pediment(half, y, rise, z, depth, mat, roof, field = mat) {
    prism([[-half, 0], [half, 0], [0, rise]], depth, field, 0, y, z);
    const slope = Math.atan2(rise, half), length = Math.hypot(rise, half);
    for (const s of [-1, 1]) {
      const beam = (up, thick, out, deep, m) => box(s * (half / 2 + Math.sin(slope) * up), y + rise / 2 + Math.cos(slope) * up,
        z + out - deep / 2, length + 0.35, thick, deep, m, 0, -s * slope);
      beam(-0.24, 0.3, 0.24, 0.5, mat);
      beam(0.06, 0.32, 0.62, 0.9, mat);
      beam(0.3, 0.16, 0.8, 1.1, mat);
      beam(0.4, 0.09, 0.84, depth + 0.84, roof);
    }
  }
  function balustrade(x0, z0, x1, z1, y, h, mat, { gap = 0.42, pier = 5 } = {}) {
    const l = Math.hypot(x1 - x0, z1 - z0);
    at(x0, y, z0, Math.atan2(-(z1 - z0), x1 - x0), () => {
      box(l / 2, h * 0.08, 0, l, h * 0.16, 0.34, mat);
      box(l / 2, h * 0.93, 0, l, h * 0.14, 0.38, mat);
      const bays = Math.max(1, Math.round(l / pier));
      for (let i = 0; i <= bays; i++) box(l * i / bays, h * 0.52, 0, 0.42, h * 1.04, 0.44, mat);
      detail(() => {
        const n = Math.floor(l / gap);
        for (let i = 0; i < n; i++) lathe((i + 0.5) * l / n, 0, [[0.07, h * 0.16], [0.11, h * 0.34], [0.05, h * 0.62], [0.08, h * 0.86]], mat, 5);
      });
    });
  }
  // Greek cross on a gilded ball.
  function cross(x, y, z, h, mat) {
    lathe(x, z, [[0.02, y], [h * 0.12, y + h * 0.05], [h * 0.16, y + h * 0.15], [h * 0.12, y + h * 0.25], [0.02, y + h * 0.31]], mat, 12);
    box(x, y + h * 0.64, z, h * 0.06, h * 0.72, h * 0.06, mat);
    box(x, y + h * 0.72, z, h * 0.42, h * 0.06, h * 0.06, mat);
    for (const s of [-1, 1]) box(x + s * h * 0.21, y + h * 0.72, z, h * 0.05, h * 0.12, h * 0.07, mat);
    box(x, y + h, z, h * 0.12, h * 0.05, h * 0.07, mat);
  }
  function star(x, y, z, pitch, yaw, r, mat) {
    const points = [0, 0, r * 0.28], normals = [0, 0, 1], index = [];
    for (let i = 0; i < 10; i++) {
      const a = i * Math.PI / 5, l = i % 2 ? r * 0.42 : r;
      points.push(Math.sin(a) * l, Math.cos(a) * l, 0);
      normals.push(Math.sin(a) * 0.5, Math.cos(a) * 0.5, 0.7);
      index.push(0, 1 + (i + 1) % 10, 1 + i);
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(points, 3));
    g.setAttribute("normal", new T.Float32BufferAttribute(normals, 3));
    g.setIndex(index);
    add(g.rotateX(-pitch).rotateY(yaw), x, y, z, mat);
  }
  return { ...kit, column, corinthian, pilaster, entablature, pediment, balustrade, cross, star, rod };
}
