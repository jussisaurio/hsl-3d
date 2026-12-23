import * as T from "three";
import { sculpt, ball, limb, slab, melt, carve } from "./sculpture.js";

// Low relief reconstruction of Wikström's Lyhdynkantajat. All lengths are
// in the station facade frame. +Z points into the square, Y is absolute.
const stone = [0.59, 0.44, 0.36, 6];
const catching = [0.655, 0.51, 0.428, 6];
const shadow = [0.425, 0.31, 0.258, 6];

const bronze = [0.16, 0.174, 0.153, 0];
const opal = [1, 0.82, 0.59, 14];

// Angular superellipses leave broad, nearly flat surfaces for light to catch.
// Profiles run heel to crown. The shoulder girdle, shaft and jaw have
// different cross sections but share the same faceted carving technique.
function relief(rows, count, power = 0.72, flute = 0) {
  const pos = [],
    uv = [],
    idx = [];
  const curve = (t) => Math.sign(t) * Math.pow(Math.abs(t), power);
  for (let j = 0; j < rows.length; j++) {
    const [y, width, deep, forward, sideways = 0] = rows[j];
    for (let k = 0; k < count; k++) {
      const t = (k * 2 * Math.PI) / count;
      const r = k % 3 === 0 ? 1 - flute : 1;
      pos.push(
        sideways + width * r * curve(Math.sin(t)),
        y,
        forward + deep * r * curve(Math.cos(t)),
      );
      uv.push(0, 0);
      const a = j * count + k,
        b = j * count + ((k + 1) % count);
      if (j > 0) idx.push(a - count, b - count, a, a, b - count, b);
    }
  }
  const top = (rows.length - 1) * count;
  for (let i = 1; i < count - 1; i++)
    idx.push(0, i + 1, i, top, top + i, top + i + 1);
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  if (flute === 0 && count <= 14) {
    g.computeVertexNormals();
    // Keep broad chisel planes visible across the rounded stone.
    const soft = g.toNonIndexed(),
      sharp = g.toNonIndexed();
    sharp.computeVertexNormals();
    const normals = soft.attributes.normal,
      a = new T.Vector3(),
      b = new T.Vector3();
    for (let i = 0; i < normals.count; i++) {
      a.fromBufferAttribute(normals, i)
        .lerp(b.fromBufferAttribute(sharp.attributes.normal, i), 0.34)
        .normalize();
      normals.setXYZ(i, a.x, a.y, a.z);
    }
    return soft;
  }
  const flat = g.toNonIndexed();
  flat.computeVertexNormals();
  return flat;
}

// Cross-sections in the facade frame. A single surface folds under the
// brow, over the closed oval of each eye and back under the nose. Pack shadow into unused U.
function portrait() {
  const pos = [],
    uv = [],
    idx = [];
  // Height, jaw width, front plane, nose, socket, lip and cheek relief.
  const rows = [
    [13.0, 0.211, 5.385],
    [13.045, 0.262, 5.472],
    [13.143, 0.329, 5.505],
    [13.25, 0.375, 5.483],
    [13.295, 0.393, 5.474, 0, 0, 0.033],
    [13.327, 0.406, 5.472, 0, 0, 0.051],
    [13.346, 0.412, 5.473, 0, 0, 0.008],
    [13.363, 0.416, 5.475, 0, 0, 0.05],
    [13.402, 0.426, 5.47, 0, 0, 0.036],
    [13.47, 0.438, 5.456, 0.008, 0, 0.014, 0.028],
    [13.517, 0.45, 5.456, 0.085, 0, 0, 0.043],
    [13.565, 0.46, 5.461, 0.203, 0, 0, 0.055],
    [13.63, 0.469, 5.462, 0.197, 0, 0, 0.059],
    [13.715, 0.475, 5.446, 0.181, -0.006, 0, 0.055],
    [13.768, 0.476, 5.436, 0.177, -0.004, 0, 0.026],
    [13.792, 0.477, 5.433, 0.168, 0.004, 0, 0.012],
    [13.812, 0.477, 5.426, 0.162, 0.002],
    [13.84, 0.477, 5.422, 0.15, 0.032],
    [13.868, 0.477, 5.424, 0.13, 0.027],
    [13.893, 0.478, 5.452, 0.1, -0.034],
    [13.935, 0.477, 5.508, 0.062, 0.02],
    [13.985, 0.474, 5.522, 0.024, 0.018],
    [14.06, 0.464, 5.49],
    [14.215, 0.442, 5.455],
    [14.35, 0.405, 5.405],
    [14.423, 0.311, 5.326],
  ];
  const half = [0, 0.095, 0.19, 0.27, 0.36, 0.49, 0.62, 0.73, 0.85, 0.96, 1];
  const cols = [
      ...half
        .slice(1)
        .reverse()
        .map((x) => -x),
      ...half,
    ],
    count = cols.length;
  const bell = (x, w) => Math.exp(-((x / w) ** 2));
  for (const [
    j,
    [y, w, base, nose = 0, socket = 0, lip = 0, cheek = 0],
  ] of rows.entries()) {
    for (const [i, t] of cols.entries()) {
      const x = w * t,
        a = Math.abs(x);
      const eye = bell(a - 0.235, 0.134);
      const nostril = bell(a - 0.091, 0.034) * bell(y - 13.517, 0.04);
      const corner = bell(a - 0.197, 0.035) * bell(y - 13.346, 0.046);
      const mouth = bell(y - 13.346, 0.017) * bell(a, 0.184);
      const depth =
        base -
        0.083 * t * t -
        0.247 * t ** 10 +
        nose * Math.max(0, 1 - (a / (j <= 12 ? 0.149 : 0.126)) ** 1.7) +
        0.047 * bell(a - 0.107, 0.039) * bell(y - 13.565, 0.058) +
        socket * eye +
        lip * Math.max(0, 1 - (a / 0.224) ** 3) +
        cheek * bell(a - 0.266, 0.139) -
        0.019 * corner -
        0.022 * nostril;
      // The lids meet in a point at either corner of the eye, and the
      // blank eyeball swells between them.
      const almond = Math.max(0, 1 - ((a - 0.235) / 0.128) ** 2);
      const lids = (y - 13.84) * (almond - 1) * bell(y - 13.84, 0.05) * bell(a - 0.235, 0.2) * 0.8;
      const arch =
        lids + bell(y - 13.9, 0.13) * (0.03 * eye + 0.022 * Math.abs(t));
      const bow =
        bell(y - 13.38, 0.074) *
        (0.011 * bell(a - 0.06, 0.04) - 0.019 * bell(a - 0.192, 0.051));
      pos.push(x, y + arch + bow, depth);
      uv.push(
        0.43 * mouth +
          0.23 * corner +
          0.35 * nostril +
          // Shade under the upper lid and a breath of it below the lower.
          0.3 * almond * bell(y - 13.893, 0.012) +
          0.1 * almond * bell(y - 13.812, 0.01) +
          0.12 * eye * bell(y - 13.893, 0.03),
        0,
      );
      const k = j * count + i;
      if (j && i)
        idx.push(k - count - 1, k - count, k, k - count - 1, k, k - 1);
    }
  }
  // Turn the cut edges of the jaw and temples back into the hair.
  for (const edge of [0, count - 1]) {
    for (let j = 0; j < rows.length; j++) {
      const k = j * count + edge,
        b = pos.length / 3;
      pos.push(pos[k * 3] * 0.87, pos[k * 3 + 1], 4.936);
      uv.push(0.18, 0);
      if (j)
        idx.push(
          ...(edge
            ? [k - count, b - 1, b, k - count, b, k]
            : [k - count, b, b - 1, k - count, k, b]),
        );
    }
  }
  for (const j of [0, rows.length - 1]) {
    const b = pos.length / 3;
    pos.push(0, rows[j][0], 4.925);
    uv.push(0.14, 0);
    for (let i = 1; i < count; i++) {
      const k = j * count + i;
      idx.push(...(j ? [b, k - 1, k] : [b, k, k - 1]));
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

// One finger lies along the globe from the palm to a rounded tip. The
// normals run smoothly over it, like stone rubbed down after carving.
function digit(side, angle, length) {
  const rings = [[0, 0.06, 0.05], [0.36, 0.064, 0.06], [0.6, 0.058, 0.054], [0.84, 0.05, 0.047], [0.97, 0.03, 0.03]], sides = 6;
  const pos = [], idx = [];
  for (const [t, wide, thick] of rings) for (let k = 0; k < sides; k++) {
    const a = k * 2 * Math.PI / sides, bend = 0.046 + t * length / 0.758;
    const across = angle - side * wide * Math.sin(a) / 0.77, radius = 0.704 + thick * (1 - Math.cos(a)), r = radius * Math.cos(bend);
    pos.push(side * r * Math.cos(across), -r * Math.sin(across), radius * Math.sin(bend));
  }
  const last = (rings.length - 1) * sides;
  for (let i = 0; i < last; i += sides) for (let k = 0; k < sides; k++) {
    const a = i + k, b = i + (k + 1) % sides;
    idx.push(a, a + sides, b, b, a + sides, b + sides);
  }
  for (let k = 1; k < sides - 1; k++) idx.push(last, last + k + 1, last + k);
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(new Float32Array(pos.length / 3 * 2), 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

function lantern(emit) {
  // The pane divisions are filtered in the shader. Keep the rounded
  // silhouette and the spun bronze end caps as geometry.
  emit(new T.SphereGeometry(0.704, 18, 12), 0, 11.85, 5.96, opal);
  emit(
    new T.CylinderGeometry(0.137, 0.169, 0.054, 12),
    0,
    12.554,
    5.96,
    bronze,
  );
  emit(
    new T.CylinderGeometry(0.276, 0.241, 0.087, 12),
    0,
    11.164,
    5.96,
    bronze,
  );
}

// Torso, arms and hair are one carved surface each, so muscles, sleeves
// and locks flow together. UV.x carries the shade held in the hollows
// and UV.y marks hair, whose grooves are cut in the shader.
function carving(field, min, max, cell, locks, hidden) {
  const g = sculpt(field, min, max, cell), { position, normal } = g.attributes, shade = [], kept = [];
  for (let i = 0; i < position.count; i++) {
    const out = field(position.getX(i) + normal.getX(i) * 0.24, position.getY(i) + normal.getY(i) * 0.24, position.getZ(i) + normal.getZ(i) * 0.24);
    shade.push(Math.min(0.6, Math.max(0, 0.9 - out / 0.24) * 0.8), locks);
  }
  // The back of the block disappears into the facade.
  const { array } = g.index;
  for (let i = 0; i < array.length; i += 3)
    if (![0, 1, 2].every((k) => {
      const p = array[i + k], z = position.getZ(p);
      return z < 4.42 || hidden(Math.abs(position.getX(p)), position.getY(p), z);
    })) kept.push(array[i], array[i + 1], array[i + 2]);
  g.setAttribute("uv", new T.Float32BufferAttribute(shade, 2));
  g.setIndex(kept);
  return g;
}
const torso = (X, y, z) => {
  const x = Math.abs(X);
  let d = slab(x, y, z, 0, 11.5, 4.68, 0.72, 1.1, 0.5, 0.3);
  d = melt(d, limb(x, y, z, [0, 12.36, 4.74], [0.72, 12.28, 4.82], 0.36, 0.34), 0.2);
  // Trapezius, breast plates and the hollow between them.
  d = melt(d, limb(x, y, z, [0.62, 12.5, 4.78], [0.12, 13, 4.8], 0.2, 0.3), 0.25);
  d = melt(d, limb(x, y, z, [0, 12.6, 4.8], [0, 13.4, 4.86], 0.4, 0.37), 0.12);
  d = melt(d, ball(x, y, z, 0.38, 12.16, 5.1, 0.42, 0.3, 0.25), 0.1);
  d = melt(d, ball(x, y, z, 0.2, 11.6, 5.1, 0.2, 0.24, 0.12), 0.08);
  d = melt(d, limb(x, y, z, [0.93, 12.22, 4.88], [0.98, 11.3, 5.02], 0.33, 0.27), 0.07);
  d = melt(d, limb(x, y, z, [0.97, 11.25, 5.04], [0.62, 11.16, 5.86], 0.28, 0.18), 0.1);
  d = melt(d, limb(x, y, z, [0.62, 11.16, 5.84], [0.72, 11.5, 5.98], 0.17, 0.1), 0.08);
  return carve(d, ball(x, y, z, 0, 11.85, 5.96, 0.765), 0.04);
};
const hair = (X, y, z) => {
  const x = Math.abs(X), angle = Math.atan2(x, z - 4.7);
  // Heavy locks: combed forward from a centre parting, cut square below.
  const lock = 0.03 * Math.sin(angle * 15 + 0.6) * Math.min(1, Math.max(0, 14.75 - y) * 3);
  let d = slab(x, y, z, 0, 13.92, 4.86, 0.63 - 0.05 * (y - 13.4), 0.74, 0.62, 0.3) + lock;
  d = Math.max(d, 13.2 - y - 0.08 * Math.cos(angle * 15));
  d += 0.05 * Math.exp(-((x / 0.05) ** 2)) * Math.max(0, y - 14.2);
  const brow = 14.42 - 0.5 * x * x + 0.02 * Math.sin(x * 34);
  return carve(d, Math.max(x - 0.455, y - brow, 5.02 - z), 0.05);
};

export function lanterns(put) {
  const body = carving(torso, [-1.5, 10.5, 4.2], [1.5, 13.5, 6.3], 0.216, 0, (x, y) => y > 13.36 || y < 10.7);
  const locks = carving(hair, [-0.8, 13.05, 4.2], [0.8, 14.8, 5.7], 0.147, 1, (x, y, z) => x < 0.36 && y < 14.4 && z < 5.25);
  for (const [x, side] of [
    [-16.35, 1],
    [-13.75, -1],
    [13.2, 1],
    [15.8, -1],
  ]) {
    const emit = (g, u, y, z, c = stone) =>
      put(g.index ? g.toNonIndexed() : g, x + u, y, z, c);
    const block = (u, y, z, w, h, d, c, tilt = 0, turn = 0) =>
      emit(new T.BoxGeometry(w, h, d).rotateZ(tilt).rotateY(turn), u, y, z, c);
    const form = (rows, n, c = stone, p, f) =>
      emit(relief(rows, n, p, f), 0, 0, 0, c);
    // Flat ashlar plinth, battered lower course and shadowed upper reveal.
    block(0, 4.228, 4.79, 2.597, 0.49, 1.32, shadow);
    block(0, 4.944, 4.77, 2.59, 0.927, 1.27);
    block(0, 5.844, 4.77, 2.59, 0.852, 1.27, catching);
    block(0, 6.279, 4.775, 2.594, 0.038, 1.282, shadow);
    form(
      [
        [6.29, 0.94, 0.694, 4.726],
        [6.36, 0.91, 0.67, 4.726],
        [10.78, 0.775, 0.58, 4.71],
        [11.52, 0.779, 0.558, 4.7],
      ],
      39,
      stone,
      0.83,
      0.095,
    );
    emit(body, 0, 0, 0);
    for (const s of [-1, 1]) {
      for (let d = 0; d < 4; d++) {
        const finger = digit(s, 0.414 + 0.146 * d, 0.425 - 0.019 * d);
        emit(finger, 0.045 * side, 11.85, 5.96, stone);
      }
    }
    // Bobbed locks frame a severe granite face.
    emit(locks, 0, 0, 0);
    emit(portrait(), 0, 0, 0, stone);
    // The pair of lamps draws slightly inward in each group.
    lantern((g, u, y, z, c) => emit(g, u + 0.045 * side, y, z, c));
  }
}
