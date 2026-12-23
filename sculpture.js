import * as T from "three";

// Stone and bronze figures are carved from distance fields, so shoulders,
// drapery and faces flow into each other instead of meeting as primitives.
// Coordinates are metres with the feet at zero and the face towards +z.
export const ball = (x, y, z, a, b, c, r, s = r, t = r) => {
  const X = (x - a) / r, Y = (y - b) / s, Z = (z - c) / t;
  const l = Math.hypot(X, Y, Z);
  return l < 1e-4 ? -Math.min(r, s, t) : (l - 1) * l / Math.hypot(X / r, Y / s, Z / t);
};
export const limb = (x, y, z, a, b, r, q = r) => {
  const X = b[0] - a[0], Y = b[1] - a[1], Z = b[2] - a[2];
  const t = Math.min(1, Math.max(0, ((x - a[0]) * X + (y - a[1]) * Y + (z - a[2]) * Z) / (X * X + Y * Y + Z * Z)));
  return Math.hypot(x - a[0] - X * t, y - a[1] - Y * t, z - a[2] - Z * t) - r - (q - r) * t;
};
export const slab = (x, y, z, a, b, c, w, h, d, r) => {
  const X = Math.abs(x - a) - w + r, Y = Math.abs(y - b) - h + r, Z = Math.abs(z - c) - d + r;
  return Math.hypot(Math.max(X, 0), Math.max(Y, 0), Math.max(Z, 0)) + Math.min(0, Math.max(X, Y, Z)) - r;
};
export const melt = (a, b, k) => {
  const h = Math.max(0, k - Math.abs(a - b)) / k;
  return Math.min(a, b) - h * h * k * 0.25;
};
export const carve = (a, b, k) => -melt(-a, b, k);

// Surface nets over the cells near the surface only.
export function sculpt(field, min, max, cell) {
  const dims = min.map((a, i) => Math.ceil((max[i] - a) / cell) + 1), [w, h, d] = dims;
  const values = new Float32Array(w * h * d).fill(1), near = new Uint8Array(w * h * d);
  const block = 4, skip = block * cell * 1.5;
  for (let k = 0; k < d; k += block) for (let j = 0; j < h; j += block) for (let i = 0; i < w; i += block) {
    const c = block / 2, middle = field(min[0] + (i + c) * cell, min[1] + (j + c) * cell, min[2] + (k + c) * cell);
    if (Math.abs(middle) > skip) {
      if (middle < 0) for (let K = k; K < Math.min(d, k + block); K++) for (let J = j; J < Math.min(h, j + block); J++)
        values.fill(-1, i + w * (J + h * K), Math.min(w, i + block) + w * (J + h * K));
      continue;
    }
    for (let K = k; K < Math.min(d, k + block); K++) for (let J = j; J < Math.min(h, j + block); J++)
      for (let I = i; I < Math.min(w, i + block); I++) {
        const at = I + w * (J + h * K);
        values[at] = field(min[0] + I * cell, min[1] + J * cell, min[2] + K * cell);
        near[at] = 1;
      }
  }
  const points = [], normals = [], index = [], vertexAt = new Int32Array(w * h * d).fill(-1);
  for (let k = 0; k < d - 1; k++) for (let j = 0; j < h - 1; j++) for (let i = 0; i < w - 1; i++) {
    const at = i + w * (j + h * k);
    let x = 0, y = 0, z = 0, crossings = 0;
    for (let c = 0; c < 8; c++) for (let axis = 0; axis < 3; axis++) {
      if (c >> axis & 1) continue;
      const e = c | 1 << axis;
      const a = values[at + (c & 1) + w * ((c >> 1 & 1) + h * (c >> 2))];
      const b = values[at + (e & 1) + w * ((e >> 1 & 1) + h * (e >> 2))];
      if (a < 0 === b < 0) continue;
      const t = a / (a - b);
      x += (c & 1) + (axis === 0 ? t : 0);
      y += (c >> 1 & 1) + (axis === 1 ? t : 0);
      z += (c >> 2) + (axis === 2 ? t : 0);
      crossings++;
    }
    if (!crossings) continue;
    const X = min[0] + (i + x / crossings) * cell, Y = min[1] + (j + y / crossings) * cell, Z = min[2] + (k + z / crossings) * cell;
    vertexAt[at] = points.length / 3;
    points.push(X, Y, Z);
    const e = cell * 0.35;
    const n = [field(X + e, Y, Z) - field(X - e, Y, Z), field(X, Y + e, Z) - field(X, Y - e, Z), field(X, Y, Z + e) - field(X, Y, Z - e)];
    const l = Math.hypot(...n) || 1;
    normals.push(n[0] / l, n[1] / l, n[2] / l);
  }
  const step = [1, w, w * h];
  for (let k = 1; k < d - 1; k++) for (let j = 1; j < h - 1; j++) for (let i = 1; i < w - 1; i++) {
    const at = i + w * (j + h * k);
    for (let axis = 0; axis < 3; axis++) {
      const inside = values[at] < 0;
      if (inside === values[at + step[axis]] < 0) continue;
      const u = step[(axis + 1) % 3], v = step[(axis + 2) % 3];
      const [a, b, c, e] = [at, at - u, at - u - v, at - v].map((o) => vertexAt[o]);
      if (Math.min(a, b, c, e) < 0) continue;
      if (inside) index.push(a, b, c, a, c, e);
      else index.push(a, c, b, a, e, c);
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(points, 3));
  g.setAttribute("normal", new T.Float32BufferAttribute(normals, 3));
  g.setIndex(index);
  return g;
}

// A standing robed figure 1.8 m tall. `turn` twists the shoulders, `raise`
// lifts the right hand and `beard` varies the head.
export function robed({ turn = 0, raise = 0, beard = 1, book = true, cell = 0.05 } = {}) {
  const s = Math.sin(turn), c = Math.cos(turn);
  const shoulder = (side) => [side * 0.23 * c, 1.44, side * 0.23 * s];
  const right = [-0.33, 1.12 + raise * 0.2, 0.05 + raise * 0.05], left = [0.32, 1.12, 0.06];
  const hand = [-0.22 - raise * 0.12, 1.12 + raise * 0.55, 0.24], hold = [0.1, 1.16, 0.25];
  const R = shoulder(-1), L = shoulder(1);
  return sculpt((x, y, z) => {
    const angle = Math.atan2(x, z), lift = Math.max(0, 1 - y / 1.25);
    // Folds fall from the belt and from the raised cloak on one side.
    const fold = (0.022 * Math.sin(angle * 9 + y * 1.4) + 0.012 * Math.sin(angle * 17 - y * 3)) * Math.min(1, lift * 2.4);
    const width = 0.2 + 0.075 * lift;
    let d = Math.max(Math.hypot(x / 1.12, z / 0.86) - width - fold, -y, y - 1.3) * 0.8;
    d = melt(d, ball(x, y, z, 0, 1.24, 0, 0.235, 0.32, 0.165), 0.12);
    d = melt(d, limb(x, y, z, R, L, 0.085), 0.12);
    const sash = Math.abs((x * 0.8 + (y - 1.2) * 0.62) + 0.03 * Math.sin(z * 9)) - 0.045;
    d = melt(d, Math.max(sash, Math.hypot(x / 1.1, z / 0.8) - 0.235, Math.abs(y - 1.15) - 0.36), 0.05);
    d = melt(d, limb(x, y, z, R, right, 0.085, 0.09), 0.05);
    d = melt(d, limb(x, y, z, right, hand, 0.085, 0.05), 0.04);
    d = melt(d, limb(x, y, z, L, left, 0.085, 0.1), 0.05);
    d = melt(d, limb(x, y, z, left, hold, 0.09, 0.05), 0.04);
    if (book) d = Math.min(d, slab(x, y, z, 0.13, 1.25, 0.24, 0.1, 0.135, 0.04, 0.012));
    d = melt(d, limb(x, y, z, [0, 1.45, 0], [0, 1.6, 0.01], 0.062), 0.05);
    d = melt(d, ball(x, y, z, 0, 1.685, 0.012, 0.092, 0.122, 0.108), 0.03);
    d = melt(d, ball(x, y, z, 0, 1.72, -0.028, 0.112, 0.115, 0.115), 0.03);
    if (beard) d = melt(d, ball(x, y, z, 0, 1.59, 0.07, 0.06, 0.1 * beard, 0.05), 0.03);
    return melt(d, ball(x, y, z, 0, 1.675, 0.118, 0.017, 0.034, 0.022), 0.02);
  }, [-0.55, -0.02, -0.42], [0.55, 1.95, 0.48], cell);
}
