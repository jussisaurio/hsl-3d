import { carriage } from "./carriage.js";
import * as T from "three";
import { trainLength } from "./station.js";

// Coordinates are metres above the rail, depth behind the coupler,
// half-width. The closing return down each side joins the first coach.
const rings = [
  [0.29, 0.81, 1.3],
  [0.53, 0.61, 1.42],
  [0.79, 0.61, 1.47],
  [1.02, 0.52, 1.51],
  [1.32, 0.42, 1.56],
  [1.57, 0.43, 1.58],
  [1.77, 0.5, 1.59],
  [2.12, 0.66, 1.6],
  [2.98, 1.15, 1.59],
  [3.43, 1.44, 1.56],
  [3.71, 1.63, 1.5],
  [3.93, 1.91, 1.4],
  [4.02, 2.24, 1.23],
  [4.025, 2.97, 1.23],
];
export function cabGeometry(near = true) {
  const xyz = [],
    uv = [],
    indices = [];
  const columns = near
    ? [
        -1, -0.999, -0.975, -0.935, -0.87, -0.76, -0.55, -0.26, 0, 0.26, 0.55,
        0.76, 0.87, 0.935, 0.975, 0.999, 1,
      ]
    : [-1, -0.94, -0.76, 0, 0.76, 0.94, 1];
  for (const [y, depth, r] of near
    ? rings
    : rings.filter((_, i) => i % 2 === 0 || i === 13)) {
    for (const f of columns) {
      const a = Math.abs(f);
      const z =
        a === 1
          ? 3.04
          : depth +
            0.24 * a * a +
            Math.pow(a, 12) * Math.min(0.62, (3 - depth) * 0.6);
      const i = xyz.length / 3,
        prev = i - columns.length;
      xyz.push(f * r, y, -z);
      uv.push(0.5 + 0.5 * f, (y - 0.29) / 3.735);
      if (prev > 0 && f !== -1)
        indices.push(prev - 1, prev, i, prev - 1, i, i - 1);
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(xyz, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}

// Alpha distinguishes windscreen, lights and painted composite panels.
export function cabPaint(g) {
  g.scale(0.768, 0.768);
  const band = g.createLinearGradient(0, 0, 0, 1200);
  for (const [at, col] of [
    [0, "#d4d7de"],
    [0.09, "#f6fbff"],
    [0.46, "#edf3fc"],
    [0.54, "#e0e1ec"],
    [0.55, "#894cbe"],
    [0.72, "#753aa7"],
    [0.86, "#5b278c"],
    [0.864, "#363746"],
    [1, "#191f2c"],
  ])
    band.addColorStop(at, col);
  g.fillStyle = band;
  g.fillRect(0, 0, 1000, 1200);
  function path(s, fill, edge, width = 4) {
    const p = new Path2D(s);
    g.fillStyle = fill;
    g.fill(p);
    if (edge) {
      g.lineWidth = width;
      g.strokeStyle = edge;
      g.stroke(p);
    }
    return p;
  }
  function rect(x, y, w, h, r, c) {
    g.beginPath();
    g.roundRect(x, y, w, h, r);
    g.fillStyle = c;
    g.fill();
  }
  const bezel =
    "M 141 134 Q 146 84 219 76 Q 502 50 781 76 Q 854 84 859 134 L 902 603 Q 906 657 822 662 Q 495 698 178 662 Q 94 657 98 603 Z";
  path(bezel, "#0b111c", "#384250", 7);
  const glass = path(
    "M 166 232 Q 500 214 834 232 L 871 573 Q 876 609 815 613 Q 500 640 185 613 Q 124 609 129 573 Z",
    "#2d4356",
    "#445363",
    5,
  );
  g.save();
  g.clip(glass);
  g.globalCompositeOperation = "copy";
  g.fillStyle = "rgba(39,57,76,0.706)";
  g.fillRect(90, 180, 820, 490);
  g.restore();
  rect(262, 109, 476, 97, 10, "#101a23");
  for (const x of [278, 624]) {
    path("M " + x + " 623 l -40 -224 l 8 -1 l 45 226 Z", "#0a111c");
    rect(x - 49, 307, 12, 199, 5, "#0b1220");
  }
  g.font = "bold 34px Arial";
  g.textAlign = "center";
  g.fillStyle = "#ece7fa";
  g.fillText("HSL  HRT", 500, 755);
  rect(345, 855, 310, 302, 47, "#202433");
  rect(368, 875, 264, 224, 31, "#080f17");
  for (const s of [-1, 1]) {
    g.save();
    g.translate(500, 0);
    g.scale(s, 1);
    path(
      "M 0 830 Q 280 797 450 648 L 500 604 L 500 657 Q 350 832 0 863 Z",
      "#e6ebf0",
    );
    path(
      "M 241 796 Q 328 787 404 730 Q 437 707 444 739 L 439 849 Q 438 877 390 881 L 273 887 Q 227 884 241 796 Z",
      "#171923",
      "#474557",
      6,
    );
    for (const [x, y, r] of [
      [295, 839, 32],
      [386, 807, 41],
    ]) {
      for (const [scale, c] of [
        [1, "#808491"],
        [0.84, "#222433"],
        [0.68, "#c6cdd6"],
      ]) {
        g.beginPath();
        g.arc(x, y, r * scale, 0, Math.PI * 2);
        g.fillStyle = c;
        g.fill();
      }
    }
    rect(281, 986, 134, 25, 9, "#101721");
    for (let j = 0; j < 4; j++) rect(250, 1074 + j * 16, 167, 6, 2, "#111823");
    g.restore();
  }
}

export function sm5({ box, part, near, open = false }) {
  const white = "#ebedf4",
    purple = "#8147af",
    carbon = "#202533",
    wind = "#193047",
    metal = "#a9b0ba";
  const half = trainLength / 2,
    d = trainLength / 4;
  for (const sign of [-1, 1]) {
    const cab = cabGeometry(near);
    if (sign < 0) cab.rotateY(Math.PI);
    part(cab, 0, 0, sign * half, white, 8);
    box(0, 0.92, sign * (half - 0.47), 0.46, 0.32, 0.76, carbon);
    box(0, 0.94, sign * (half - 0.085), 0.49, 0.38, 0.16, "#424550");
    for (const side of [-1, 1]) {
      const lamp = new T.CylinderGeometry(0.098, 0.096, 0.065, 12).rotateX(
        Math.PI / 2,
      );
      part(
        lamp,
        side * 0.89,
        1.415,
        sign * (half - 0.46),
        sign > 0 ? "#ff2521" : "#fff7d4",
        2,
      );
      if (!near) continue;
      box(
        side * 1.573,
        2.66,
        sign * (half - 2.58),
        0.046,
        1.01,
        0.81,
        wind,
        0,
        1,
      );
      box(side * 1.566, 1.24, sign * (half - 2.38), 0.044, 0.88, 1.18, purple);
      box(
        side * 0.163,
        1.08,
        sign * (half - 0.036),
        0.098,
        0.091,
        0.07,
        "#ccc9bb",
      );
    }
  }
  for (let j = 0; j < 4; j++) {
    const lo = -half + j * d + (j === 0 ? 2.91 : 0.21),
      hi = -half + (j + 1) * d - (j === 3 ? 2.91 : 0.21);
    const z = (hi + lo) / 2,
      len = hi - lo;
    function layer(y, w, h, color, material = 0) {
      box(0, y, z, w, h, len, color, 0, material);
    }
    layer(0.507, 2.92, 0.454, carbon);
    if (open) {
      const doors =
        j === 0 ? [lo + 4.85, hi - 2.6] : j === 3 ? [lo + 2.6, hi - 4.85] : [z];
      carriage({ box, part, lo, hi, j, doors });
      layer(3.35, 3.18, 0.48, white);
      layer(3.64, 3.1, 0.1, purple);
      layer(3.83, 2.87, 0.28, metal);
      for (const s of [-1, 1])
        box(s * 1.432, 3.846, z, 0.31, 0.375, len, white, 0, 0, 0, s * 0.31);
    } else {
      layer(1.11, 3.15, 0.76, purple);
      layer(1.58, 3.18, 0.18, white);
      layer(2.39, 3.2, 1.44, wind, near ? 5 : 1);
      layer(3.35, 3.18, 0.48, white);
      layer(3.64, 3.1, 0.1, purple);
      layer(3.83, 2.87, 0.28, metal);
      if (j) {
        const joint = lo - 0.21;
        box(0, 2.02, joint, 2.95, 3.35, 0.49, carbon);
        if (near)
          for (const t of [-0.14, 0, 0.14])
            box(0, 2.04, joint + t, 3.055, 3.39, 0.06, "#46505b");
      }
      for (const s of [-1, 1]) {
        box(s * 1.432, 3.846, z, 0.31, 0.375, len, white, 0, 0, 0, s * 0.31);
        if (!near) continue;
        const doors =
          j === 0
            ? [lo + 4.85, hi - 2.6]
            : j === 3
              ? [lo + 2.6, hi - 4.85]
              : [z];
        for (const door of doors) {
          box(s * 1.593, 1.92, door, 0.038, 2.59, 1.62, carbon);
          for (const k of [-1, 1]) {
            box(s * 1.615, 1.916, door + k * 0.395, 0.02, 2.51, 0.755, purple);
            box(
              s * 1.629,
              2.267,
              door + k * 0.395,
              0.014,
              1.55,
              0.563,
              wind,
              0,
              5,
            );
          }
          box(s * 1.608, 0.64, door, 0.074, 0.074, 1.56, "#ffd964");
          box(s * 1.621, 3.265, door, 0.046, 0.069, 1.6, "#98a2aa");
        }
        for (let u = lo + 0.23; u < hi; u += 1.72) {
          if (doors.some((p) => Math.abs(p - u) < 0.95)) continue;
          box(s * 1.604, 2.39, u, 0.017, 1.44, 0.125, carbon);
        }
        for (const y of [1.73, 3.055])
          box(s * 1.6, y, z, 0.014, 0.132, len, carbon);
        box(s * 1.39, 4.031, z, 0.082, 0.071, len, white);
      }
    }
    for (const k of [-1, 1]) {
      const a = z + k * (len * 0.27);
      box(0, 4.058, a, 2.38, 0.22, 3.21, "#818995");
      if (!near) continue;
      box(0, 4.2, a, 2.26, 0.17, 3.08, "#bdc5cc");
      if (j < 2 === k < 0) {
        for (const side of [-1, 1]) {
          box(0.49 * side, 4.323, a, 0.942, 0.085, 2.77, "#99a3b0");
          box(0.49 * side, 4.373, a, 0.748, 0.018, 2.42, "#aeb5bd");
        }
        box(0, 4.3, a + 1.32, 2.04, 0.062, 0.1, carbon);
      } else
        part(
          new T.PlaneGeometry(1.9, 2.69).rotateX(-Math.PI / 2),
          0,
          4.295,
          a,
          white,
          4,
        );
      for (const side of [-1, 1])
        box(side * 1.02, 4.31, a, 0.075, 0.05, 2.95, white);
    }
    if (!near) continue;
    box(0, 3.993, z, 1.86, 0.05, len - 0.15, "#7a8391");
  }
  collector(box, part, near);
  if (!near) return;
  for (const z of [-half + 3.06, -d, 0, d, half - 3.06]) {
    box(0, 0.453, z, 2.67, 0.49, 3.65, carbon);
    for (const k of [-1, 1])
      for (const s of [-1, 1]) {
        part(
          new T.CylinderGeometry(0.407, 0.407, 0.22, 9).rotateZ(Math.PI / 2),
          s * 1.28,
          0.414,
          z + k * 1.35,
          "#363b41",
        );
      }
  }
}

// All moving parts share the coach's grade and lateral deformation.
// Build the links between common joint centres, including the distant mesh.
function collector(box, part, near) {
  const graphite = "#282c32",
    zinc = "#8b9094",
    enamel = "#a44232",
    steel = "#42494e";
  function link(a, b, width, depth, paint) {
    const axis = new T.Vector3(...b).sub(new T.Vector3(...a));
    const g = new T.BoxGeometry(width, depth, axis.length());
    g.applyQuaternion(
      new T.Quaternion().setFromUnitVectors(
        new T.Vector3(0, 0, 1),
        axis.normalize(),
      ),
    );
    part(g, ...a.map((v, i) => (v + b[i]) / 2), paint);
  }
  for (const s of [-1, 1]) {
    const x = 0.56 * s;
    const foot = [x, 4.411, -7.95],
      elbow = [x, 5.02, -10.51],
      head = [0.41 * s, 5.635, -8.25];
    box(x, 4.344, -9, 0.115, 0.118, 2.77, steel);
    link(foot, elbow, 0.081, 0.099, enamel);
    link(elbow, head, 0.056, 0.067, steel);
    box(head[0], 5.657, -8.25, 0.083, 0.086, 0.416, zinc);
    if (!near) {
      box(x, 4.13, -9, 0.12, 0.32, 2.53, graphite);
      continue;
    }
    for (const z of [-7.93, -10.07]) {
      const profile = [
        [0.084, 0],
        [0.063, 0.043],
        [0.121, 0.064],
        [0.053, 0.091],
        [0.113, 0.121],
        [0.051, 0.15],
        [0.107, 0.187],
        [0.056, 0.213],
        [0.066, 0.27],
      ];
      part(
        new T.LatheGeometry(
          profile.map(([r, y]) => new T.Vector2(r, y)),
          6,
        ),
        x,
        4.026,
        z,
        "#744235",
      );
      box(x, 4.035, z, 0.269, 0.05, 0.27, steel);
    }
    for (const [u, y, z] of [foot, elbow]) {
      part(
        new T.CylinderGeometry(0.098, 0.098, 0.159, 8).rotateZ(Math.PI / 2),
        u,
        y,
        z,
        zinc,
      );
      part(
        new T.CylinderGeometry(0.051, 0.051, 0.041, 6).rotateZ(Math.PI / 2),
        u + s * 0.088,
        y,
        z,
        graphite,
      );
    }
    link([x, 4.354, -9.6], [0.26 * s, 5.021, -10.51], 0.037, 0.044, zinc);
    link(
      [0.26 * s, 5.021, -10.51],
      [0.41 * s, 5.635, -8.25],
      0.03,
      0.032,
      zinc,
    );
  }
  box(0, 4.42, -7.95, 1.22, 0.077, 0.091, graphite);
  box(0, 5.02, -10.51, 1.2, 0.073, 0.072, steel);
  box(0, 5.635, -8.25, 0.95, 0.072, 0.077, steel);
  for (const z of [-8.421, -8.079]) {
    box(0, 5.724, z, 1.716, 0.072, 0.067, zinc);
    box(0, 5.78, z, 1.69, 0.05, 0.049, graphite);
    for (const s of [-1, 1]) {
      link([s * 0.831, 5.744, z], [s * 1.043, 5.682, z], 0.05, 0.065, zinc);
      link([s * 1.032, 5.69, z], [s * 1.174, 5.488, z], 0.048, 0.053, steel);
    }
  }
}
