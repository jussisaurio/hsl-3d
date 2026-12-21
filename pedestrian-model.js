import { indexVehicle } from "./fleet-buffers.js";
import { wardrobe } from "./wardrobe.js";
import { head } from "./pedestrian-head.js";
import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

// Each figure is one instanced mesh. Joint centre and segment type are
// packed into vertex attributes so the gait requires no per-person draw.
export function person(close = false) {
  const g = assemblePerson(close);
  if (!close) return g;
  // Closed rings terminate at a point. Remove collapsed triangles only
  // after normals are baked. The skinning shader moves vertices by rest
  // position and joint, independently of their shading normals.
  const ids = g.index.array;
  const {
    position: { array: p },
    joint: { array: j },
  } = g.attributes;
  function same(a, b) {
    return (
      p[3 * a] === p[3 * b] &&
      p[3 * a + 1] === p[3 * b + 1] &&
      p[3 * a + 2] === p[3 * b + 2] &&
      j[2 * a] === j[2 * b] &&
      j[2 * a + 1] === j[2 * b + 1]
    );
  }
  let end = 0;
  for (let i = 0; i < ids.length; i += 3) {
    const a = ids[i],
      b = ids[i + 1],
      c = ids[i + 2];
    if (same(a, b) || same(a, c) || same(b, c)) continue;
    ids[end++] = a;
    ids[end++] = b;
    ids[end++] = c;
  }
  g.setIndex(new T.BufferAttribute(ids.slice(0, end), 1));
  return indexVehicle(g);
}

export function assemblePerson(close) {
  const parts = [];
  function add(g, x, y, z, part, side = 0) {
    g.translate(x, y, z);
    g.deleteAttribute("uv");
    const joints = new Float32Array(g.attributes.position.count * 2);
    for (let i = 0; i < joints.length; i += 2) {
      joints[i] = part;
      joints[i + 1] = side;
    }
    g.setAttribute("joint", new T.BufferAttribute(joints, 2));
    if (close && !g.index) {
      const ids = new Uint16Array(g.attributes.position.count);
      for (let i = 0; i < ids.length; i++) ids[i] = i;
      g.setIndex(new T.BufferAttribute(ids, 1));
    }
    parts.push(g);
  }
  function oval(x, y, z, w, h, d, id, side = 0) {
    add(new T.IcosahedronGeometry(1, 0).scale(w, h, d), x, y, z, id, side);
  }
  function tube(x, y, z, r, s, h, id, side = 0, ratio = 1) {
    add(
      new T.CylinderGeometry(r, s, h, 7).scale(ratio, 1, 1).toNonIndexed(),
      x,
      y,
      z,
      id,
      side,
    );
  }
  if (close) {
    // Sectioned elliptical profiles give the jacket sloping shoulders,
    // a gathered hem, bent sleeves and a raised collar. +Z points forward.
    function rings(part, side, x, z, rows, steps = 10) {
      const v = [],
        idx = [];
      for (const [y, w, d, forward = 0] of rows) {
        for (let i = 0; i < steps; i++) {
          const a = (i / steps) * Math.PI * 2;
          const shoulder = part === 7 ? Math.max(0, y - 1.355) : 0;
          const fold =
            part === 10
              ? 0.014 * Math.sin(a * 2 + y * 24) + 0.013 * Math.sin(a)
              : 0;
          v.push(
            x + w * Math.sin(a) - side * shoulder * 0.45,
            y + fold,
            z + forward + d * Math.cos(a),
          );
          if (v.length <= steps * 3) continue;
          const c = v.length / 3 - 1,
            b = i === steps - 1 ? c - steps + 1 : c + 1;
          idx.push(c - steps, b - steps, c, c, b - steps, b);
        }
      }
      const g = new T.BufferGeometry();
      g.setAttribute("position", new T.Float32BufferAttribute(v, 3));
      g.setIndex(idx);
      g.computeVertexNormals();
      add(g, 0, 0, 0, part, side);
    }
    rings(
      0,
      0,
      0,
      0,
      [
        [0.85, 0, 0],
        [0.86, 0.203, 0.151],
        [0.894, 0.206, 0.149],
        [0.91, 0.198, 0.143],
        [0.97, 0.201, 0.147],
        [1.118, 0.171, 0.128],
        [1.24, 0.185, 0.141, 0.007],
        [1.34, 0.194, 0.148, 0.014],
        [1.414, 0.222, 0.131, 0.013],
        [1.47, 0.178, 0.098],
        [1.505, 0.094, 0.084],
        [1.51, 0, 0],
      ],
      14,
    );
    head({
      indexed: true,
      add: (g, x, y, z, part) => add(g, x, y, z, part.joint),
      oval: (x, y, z, w, h, d, part) => oval(x, y, z, w, h, d, part.joint),
    });
    wardrobe({ rings, add });
    // Grip, case and inset display are posed with the right forearm.
    add(
      new T.BoxGeometry(0.074, 0.011, 0.147).rotateX(0.84).toNonIndexed(),
      0.192,
      0.845,
      0.083,
      40,
      1,
    );
    add(
      new T.BoxGeometry(0.063, 0.002, 0.131).rotateX(0.84).toNonIndexed(),
      0.192,
      0.852,
      0.088,
      41,
      1,
    );
    rings(
      10,
      0,
      0,
      0,
      [
        [1.405, 0.137, 0.108],
        [1.464, 0.122, 0.136],
        [1.512, 0.119, 0.134],
        [1.551, 0.105, 0.117],
        [1.559, 0.085, 0.087],
        [1.526, 0.048, 0.049],
      ],
      12,
    );
    rings(3, 0, 0, -0.165, [
      [0.998, 0, 0],
      [1.025, 0.138, 0.086],
      [1.091, 0.15, 0.094],
      [1.242, 0.161, 0.103],
      [1.37, 0.144, 0.08],
      [1.41, 0.09, 0.064],
      [1.427, 0, 0],
    ]);
    for (const side of [-1, 1]) {
      rings(4, side, side * 0.091, 0, [
        [0.46, 0.057, 0.06],
        [0.504, 0.07, 0.08],
        [0.567, 0.07, 0.081],
        [0.712, 0.082, 0.099],
        [0.86, 0.1, 0.127],
        [0.954, 0.106, 0.119],
        [0.99, 0, 0],
      ]);
      rings(5, side, side * 0.091, 0, [
        [0.089, 0.057, 0.068],
        [0.138, 0.061, 0.071],
        [0.155, 0.054, 0.062],
        [0.264, 0.062, 0.07, -0.009],
        [0.35, 0.067, 0.08, -0.013],
        [0.418, 0.06, 0.073],
        [0.51, 0.068, 0.079],
        [0.54, 0.065, 0.068],
      ]);
      rings(6, side, side * 0.091, 0, [
        [0.016, 0, 0, 0.051],
        [0.018, 0.073, 0.15, 0.051],
        [0.045, 0.075, 0.151, 0.051],
        [0.074, 0.071, 0.147, 0.05],
        [0.121, 0.064, 0.096, 0.004],
        [0.149, 0.058, 0.079],
        [0.16, 0, 0],
      ]);
      rings(7, side, side * 0.209, 0, [
        [1.107, 0.046, 0.048],
        [1.144, 0.063, 0.071],
        [1.176, 0.068, 0.078],
        [1.199, 0.071, 0.084],
        [1.213, 0.068, 0.081],
        [1.234, 0.073, 0.085],
        [1.346, 0.078, 0.092],
        [1.393, 0.077, 0.086],
        [1.422, 0.068, 0.079],
        [1.442, 0.051, 0.062],
        [1.463, 0.028, 0.04],
        [1.472, 0, 0],
      ]);
      rings(8, side, side * 0.213, 0, [
        [0.886, 0.039, 0.045],
        [0.914, 0.049, 0.048],
        [0.93, 0.05, 0.058],
        [0.942, 0.048, 0.057],
        [1.031, 0.057, 0.067],
        [1.132, 0.066, 0.079],
        [1.188, 0.056, 0.067],
      ]);
      rings(
        9,
        side,
        side * 0.213,
        0.012,
        [
          [0.776, 0, 0, 0.002],
          [0.79, 0.019, 0.027, 0.002],
          [0.826, 0.027, 0.043, 0.007],
          [0.86, 0.029, 0.045, 0.009],
          [0.887, 0.024, 0.032],
          [0.91, 0.026, 0.031],
          [0.923, 0, 0],
        ],
        8,
      );
      oval(side * 0.194, 0.842, 0.052, 0.016, 0.034, 0.016, 9, side);
    }
    return mergeGeometries(parts);
  }
  tube(0, 1.18, 0, 0.151, 0.146, 0.59, 0, 0, 1.52);
  oval(0, 1.446, 0, 0.267, 0.119, 0.162, 0);
  tube(0, 1.55, 0, 0.072, 0.077, 0.14, 1);
  oval(0, 1.671, 0.022, 0.121, 0.155, 0.14, 1);
  oval(0, 1.732, -0.005, 0.129, 0.117, 0.146, 2);
  oval(0, 1.666, 0.145, 0.024, 0.035, 0.032, 1);
  oval(0, 1.23, -0.163, 0.184, 0.259, 0.1, 3);
  for (const s of [-1, 1]) {
    tube(0.099 * s, 0.719, 0, 0.105, 0.078, 0.467, 4, s);
    tube(0.099 * s, 0.305, 0, 0.078, 0.052, 0.456, 5, s);
    oval(0.099 * s, 0.079, 0.055, 0.083, 0.086, 0.165, 6, s);
    tube(0.236 * s, 1.31, 0, 0.083, 0.064, 0.315, 7, s);
    tube(0.236 * s, 1.028, 0.028, 0.065, 0.054, 0.289, 8, s);
    oval(0.236 * s, 0.852, 0.045, 0.054, 0.081, 0.062, 9, s);
  }
  return mergeGeometries(parts);
}
