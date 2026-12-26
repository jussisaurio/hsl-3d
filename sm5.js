import { doorTrim } from "./train-door.js";
import * as T from "three";
import { train } from "./domain/train.js";
import { coachFinish, vehicleFinish } from "./domain/vehicle-finishes.js";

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

// The metro passes its own colours and nose. It has no pantograph.
export function sm5({ box, part, near, furnish, layout = train, livery = {}, tag = () => 0 }) {
  const { white = "#ebedf4", paint = "#8147af", trim = paint, sill = white, nose } = livery;
  const carbon = "#202533",
    wind = "#193047",
    metal = "#a9b0ba";
  const half = layout.length / 2;
  for (const sign of [-1, 1]) {
    const cab = cabGeometry(near);
    if (sign < 0) cab.rotateY(Math.PI);
    if (nose) nose(cab, sign);
    else part(cab, 0, 0, sign * half, white, 8);
    box(0, 0.92, sign * (half - 0.47), 0.46, 0.32, 0.76, carbon);
    box(0, 0.94, sign * (half - 0.085), 0.49, 0.38, 0.16, "#424550");
    for (const side of [-1, 1]) {
      const lamp = new T.CylinderGeometry(0.098, 0.096, 0.065, 12).rotateX(
        Math.PI / 2,
      );
      // An offset marks the lens. The shader draws the reflector behind it.
      const { uv, normal } = lamp.attributes;
      for (let i = 0; i < uv.count; i++)
        if (near && normal.getZ(i) * sign > 0.9) uv.setX(i, uv.getX(i) + 2);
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
      box(side * 1.566, 1.24, sign * (half - 2.38), 0.044, 0.88, 1.18, paint);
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
  for (const car of layout.cars) {
    const { lo, hi, centre: z, doors, joint, windows } = car;
    const len = hi - lo;
    function layer(y, w, h, color, material = 0, omit) {
      box(0, y, z, w, h, len, color, 0, material, 0, 0, omit);
    }
    layer(0.507, 2.92, 0.454, carbon);
    if (furnish) {
      furnish({ box, part, car });
      layer(3.35, 3.18, 0.48, white);
      layer(3.64, 3.1, 0.1, trim, 0, "Yy");
      layer(3.83, 2.87, 0.28, metal, 0, "y");
      for (const s of [-1, 1])
        box(s * 1.432, 3.846, z, 0.31, 0.375, len, white, 0, 0, 0, s * 0.31, "y");
    } else {
      layer(1.11, 3.15, 0.76, paint);
      layer(1.58, 3.18, 0.18, sill);
      layer(2.39, 3.2, 1.44, wind, near ? 5 : 1);
      layer(3.35, 3.18, 0.48, white);
      layer(3.64, 3.1, 0.1, trim, 0, "Yy");
      layer(3.83, 2.87, 0.28, metal, 0, "y");
      if (joint != null) {
        box(0, 2.02, joint, 2.95, 3.35, 0.49, carbon);
        if (near)
          for (const t of [-0.14, 0, 0.14])
            box(0, 2.04, joint + t, 3.055, 3.39, 0.06, "#46505b");
      }
      for (const s of [-1, 1]) {
        box(s * 1.432, 3.846, z, 0.31, 0.375, len, white, 0, 0, 0, s * 0.31, "y");
        if (!near) continue;
        for (const opening of doors) {
          const { z: door, width, leaves, outerPanel, outerGlass } = opening;
          box(s * 1.593, 1.92, door, 0.038, 2.59, width, carbon);
          for (const leaf of leaves) {
            const slides = tag(s, leaf.side);
            box(s * 1.615, 1.916, leaf.z, 0.02, 2.51, outerPanel, paint, 0, slides);
            box(
              s * 1.629,
              2.267,
              leaf.z,
              0.014,
              1.55,
              outerGlass,
              wind,
              0,
              5 + slides,
            );
          }
          doorTrim(box, s, opening);
        }
        for (const { posts } of windows)
          for (const u of posts)
            box(s * 1.604, 2.39, u, 0.017, 1.44, 0.125, carbon);
        for (const y of [1.73, 3.055])
          box(s * 1.6, y, z, 0.014, 0.132, len, carbon);
        box(s * 1.39, 4.031, z, 0.082, 0.071, len, white);
      }
    }
    for (const k of [-1, 1]) {
      const a = z + k * (len * 0.27);
      box(0, 4.058, a, 2.38, 0.22, 3.21, "#818995", 0, 0, 0, 0, "y");
      if (!near) continue;
      box(0, 4.2, a, 2.26, 0.17, 3.08, "#bdc5cc", 0, 0, 0, 0, "y");
      if (Math.sign(z) === k) {
        for (const side of [-1, 1]) {
          box(0.49 * side, 4.323, a, 0.942, 0.085, 2.77, "#99a3b0", 0, 0, 0, 0, "y");
          box(0.49 * side, 4.373, a, 0.748, 0.018, 2.42, "#aeb5bd", 0, 0, 0, 0, "y");
        }
        box(0, 4.3, a + 1.32, 2.04, 0.062, 0.1, carbon, 0, 0, 0, 0, "y");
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
        box(side * 1.02, 4.31, a, 0.075, 0.05, 2.95, white, 0, 0, 0, 0, "y");
    }
    if (!near) continue;
    box(0, 3.993, z, 1.86, 0.05, len - 0.15, "#7a8391", 0, 0, 0, 0, "yZz");
  }
  if (!nose) collector(box, part, near);
  if (!near) return;
  const gear = (x, y, z, w, h, d, c, omit) =>
    box(x, y, z, w, h, d, c, 0, vehicleFinish.rubber, 0, 0, omit);
  for (const sign of [-1, 1]) {
    // Automatic coupler: chamfered head, faceplate cone and cable box.
    const z = sign * (half - 0.052);
    part(
      new T.CylinderGeometry(0.1, 0.13, 0.1, 8).rotateX((sign * Math.PI) / 2),
      -sign * 0.1, 0.9, z, "#8e9396", vehicleFinish.rubber,
    );
    gear(sign * 0.12, 0.88, sign * (half - 0.036), 0.13, 0.13, 0.07, "#0b0d10", sign < 0 ? "Z" : "z");
    gear(0, 1.18, z - sign * 0.09, 0.42, 0.11, 0.2, "#2b2f36", sign < 0 ? "Zy" : "zy");
    // Snow plough below the bumper.
    gear(0, 0.21, sign * (half - 0.78), 2.3, 0.2, 0.06, "#14171b", sign < 0 ? "ZYy" : "zYy");
  }
  if (furnish)
    // Rubber seals cover the cut ends of the inner walls at each joint.
    for (const { lo, hi, cab } of layout.cars)
      for (const [z, end] of [[lo, -1], [hi, 1]])
        if (cab !== end)
          for (const s of [-1, 1])
            gear(s * 1.52, 2.12, z + end * 0.012, 0.165, 2.95, 0.03, "#15181c", (end < 0 ? "Z" : "z") + (s < 0 ? "X" : "x") + "Yy");
  for (const z of layout.bogies) {
    for (const s of [-1, 1]) {
      // The skirt is cut away around the bogie. Each wheel face is one quad
      // whose tread, web and hub are shaded from its radius.
      const wheel = new T.PlaneGeometry(0.83, 0.83).rotateY((s * Math.PI) / 2);
      for (const k of [-1, 1])
        part(wheel, s * 1.396, 0.414, z + k * 1.35, "#5c646a", coachFinish.wheel);
      if (!furnish) continue;
      const side = s < 0 ? "X" : "x";
      gear(s * 1.4, 0.5, z, 0.05, 0.12, 1.9, "#3d444b", side + "yZz");
      gear(s * 1.38, 0.62, z, 0.1, 0.13, 0.46, "#0e1013", side + "YyZz");
      for (const k of [-1, 1]) {
        gear(s * 1.425, 0.415, z + k * 1.35, 0.05, 0.2, 0.27, "#59626a", side + "y");
        gear(s * 1.415, 0.59, z + k * 1.35, 0.05, 0.16, 0.13, "#8a6a2c", side + "YyZz");
      }
    }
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
    box(x, 4.344, -9, 0.115, 0.118, 2.77, steel, 0, 0, 0, 0, "y");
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
        [0.121, 0.064],
        [0.053, 0.091],
        [0.113, 0.15],
        [0.056, 0.187],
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
      box(x, 4.035, z, 0.269, 0.05, 0.27, steel, 0, 0, 0, 0, "y");
    }
    for (const [u, y, z] of [foot, elbow]) {
      part(
        new T.CylinderGeometry(0.098, 0.098, 0.159, 6).rotateZ(Math.PI / 2),
        u,
        y,
        z,
        zinc,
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
    box(0, 5.724, z, 1.716, 0.072, 0.067, zinc, 0, 0, 0, 0, "Y");
    box(0, 5.78, z, 1.69, 0.05, 0.049, graphite, 0, 0, 0, 0, "y");
    for (const s of [-1, 1]) {
      link([s * 0.831, 5.744, z], [s * 1.043, 5.682, z], 0.05, 0.065, zinc);
      link([s * 1.032, 5.69, z], [s * 1.174, 5.488, z], 0.048, 0.053, steel);
    }
  }
}
