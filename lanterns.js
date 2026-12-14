import * as T from "three";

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
// brow, over the lids and back under the nose. Pack shadow into unused U.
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
    [13.72, 0.475, 5.443, 0.181, -0.012, 0, 0.057],
    [13.764, 0.476, 5.426, 0.179, -0.023, 0, 0.028],
    [13.801, 0.477, 5.425, 0.166, 0.012, 0, 0.012],
    [13.829, 0.477, 5.417, 0.162, -0.035],
    [13.857, 0.477, 5.423, 0.143, -0.052],
    [13.897, 0.478, 5.511, 0.057, 0.036],
    [13.967, 0.474, 5.524, 0.022, 0.021],
    [14.06, 0.464, 5.49],
    [14.215, 0.442, 5.455],
    [14.35, 0.405, 5.405],
    [14.423, 0.311, 5.326],
  ];
  const half = [0, 0.09, 0.16, 0.235, 0.31, 0.405, 0.53, 0.69, 0.84, 0.96, 1];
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
      const arch =
        bell(y - 13.846, 0.155) * (0.036 * eye + 0.024 * Math.abs(t));
      const bow =
        bell(y - 13.38, 0.074) *
        (0.011 * bell(a - 0.06, 0.04) - 0.019 * bell(a - 0.192, 0.051));
      pos.push(x, y + arch + bow, depth);
      uv.push(
        0.43 * mouth +
          0.23 * corner +
          0.35 * nostril +
          0.33 * eye * bell(y - 13.845, 0.045) +
          0.21 * eye * bell(y - 13.771, 0.04),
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

export function lanterns(put) {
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
      54,
      stone,
      0.83,
      0.095,
    );
    form(
      [
        [10.74, 0.711, 0.556, 4.697],
        [11.36, 0.78, 0.545, 4.744],
        [11.88, 0.831, 0.61, 4.806],
        [12.15, 0.924, 0.627, 4.812],
        [12.42, 1.021, 0.61, 4.783],
        [12.59, 0.943, 0.553, 4.744],
        [12.83, 0.636, 0.476, 4.742],
        [13.06, 0.431, 0.41, 4.784],
        [13.46, 0.372, 0.393, 4.82],
      ],
      14,
    );
    for (const s of [-1, 1]) {
      // Broad breast plane, deltoid and upper arm.
      form(
        [
          [11.89, 0.279, 0.145, 5.2, 0.382 * s],
          [12.08, 0.424, 0.17, 5.24, 0.438 * s],
          [12.39, 0.445, 0.158, 5.255, 0.45 * s],
          [12.58, 0.381, 0.137, 5.172, 0.457 * s],
          [12.73, 0.251, 0.129, 5.1, 0.453 * s],
        ],
        8,
      );
      form(
        [
          [11.03, 0.236, 0.21, 5.087, s * 0.891],
          [11.22, 0.325, 0.31, 5.037, s * 0.885],
          [11.65, 0.298, 0.34, 4.943, s * 0.9],
          [12.09, 0.301, 0.411, 4.915, s * 0.902],
          [12.391, 0.304, 0.398, 4.868, s * 0.898],
          [12.564, 0.198, 0.257, 4.861, s * 0.841],
          [12.634, 0.09, 0.199, 4.837, s * 0.791],
        ],
        9,
      );
      // The arms extend from the facade. Rotate the profile so the local
      // vertical becomes the longitudinal axis of a bent forearm.
      const forearm = relief(
        [
          [4.88, 0.198, 0.216, 0.012, 0.942 * s],
          [5.16, 0.313, 0.318, 0.04, 0.875 * s],
          [5.41, 0.295, 0.317, 0.011, 0.819 * s],
          [5.827, 0.201, 0.231, -0.022, 0.628 * s],
          [6.003, 0.166, 0.196, -0.072, 0.53 * s],
        ],
        9,
      ).rotateX(Math.PI / 2);
      emit(forearm, 0, 11.264, 0);
      form(
        [
          [11.095, 0.148, 0.182, 5.89, 0.491 * s],
          [11.244, 0.213, 0.232, 5.985, 0.514 * s],
          [11.518, 0.14, 0.196, 5.964, 0.628 * s],
          [11.677, 0.063, 0.071, 5.961, 0.659 * s],
        ],
        8,
      );
      for (let d = 0; d < 4; d++) {
        // Sweep across the lower hemisphere from the palm to the
        // fingertip. Rotate the cross-section with each knuckle.
        const finger = relief(
          [
            [0, 0.061, 0.07, 0],
            [0.17, 0.064, 0.082, 0.009],
            [0.331 - d * 0.016, 0.055, 0.067, 0.002],
            [0.408 - d * 0.019, 0.041, 0.045, -0.012],
          ],
          5,
          0.81,
        );
        const pos = finger.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          const length = pos.getY(i);
          const angle = 0.414 + 0.146 * d - (s * pos.getX(i)) / 0.77;
          const bend = 0.046 + length / 0.758;
          const radius = 0.765 + pos.getZ(i);
          const r = radius * Math.cos(bend);
          pos.setXYZ(
            i,
            s * r * Math.cos(angle),
            -r * Math.sin(angle),
            radius * Math.sin(bend),
          );
        }
        finger.computeVertexNormals();
        emit(finger, 0.045 * side, 11.85, 5.96, stone);
      }
    }
    // Rectangular bob and grooved side locks framing a severe granite face.
    form(
      [
        [13.19, 0.48, 0.393, 4.797],
        [13.318, 0.592, 0.438, 4.814],
        [14.278, 0.536, 0.527, 4.891],
        [14.536, 0.437, 0.441, 4.91],
        [14.653, 0.257, 0.293, 4.909],
      ],
      12,
      shadow,
      0.57,
    );
    emit(portrait(), 0, 0, 0, stone);
    for (const side of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        const d = 5.213 - 0.154 * i;
        form(
          [
            [13.206 + 0.03 * i, 0.042, 0.063, d, side * (0.525 + i * 0.04)],
            [13.26, 0.072, 0.089, d, side * (0.523 + i * 0.04)],
            [13.91, 0.068, 0.093, d + 0.014, side * (0.491 + i * 0.045)],
            [14.303, 0.086, 0.117, d, side * (0.454 + i * 0.05)],
            [14.49, 0.058, 0.081, d - 0.1, side * (0.34 + i * 0.046)],
          ],
          6,
          stone,
          0.54,
        );
      }
      form(
        [
          [14.22, 0.184, 0.078, 5.37, 0.246 * side],
          [14.278, 0.234, 0.114, 5.366, 0.247 * side],
          [14.41, 0.223, 0.126, 5.34, 0.235 * side],
          [14.554, 0.169, 0.105, 5.21, 0.179 * side],
          [14.618, 0.123, 0.092, 5.088, 0.129 * side],
        ],
        10,
        stone,
        0.61,
      );
    }
    // The pair of lamps draws slightly inward in each group.
    lantern((g, u, y, z, c) => emit(g, u + 0.045 * side, y, z, c));
  }
}
