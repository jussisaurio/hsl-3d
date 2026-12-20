import { roadCar, axleStations } from "./domain/road-car.js";
import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

// Longitudinal sections form a chamfered sill, bonnet and sloping glazing.
export function carModel(close = true) {
  const parts = [];
  function piece(g, kind, x = 0, y = 0, z = 0) {
    if (g.index) g = g.toNonIndexed();
    g.deleteAttribute("uv");
    g.translate(x, y, z);
    g.setAttribute(
      "finish",
      new T.BufferAttribute(
        new Float32Array(g.attributes.position.count).fill(kind),
        1,
      ),
    );
    parts.push(g);
  }
  function trim(kind, x, y, z, w, h, d) {
    piece(new T.BoxGeometry(w, h, d), kind, x, y, z);
  }
  function shell(kind, sections) {
    const pos = [],
      indices = [];
    const steps = close ? 3 : 1;
    const stride = 4 * (steps + 1);
    if (!close)
      sections =
        sections.length > 5
          ? [sections[0], sections[2], sections[4], sections.at(-1)]
          : [sections[0], sections.at(-1)];
    for (const [i, [y, w, back, front, r]] of sections.entries()) {
      // Four quarter arcs, plus a slightly crowned bonnet and roof.
      for (let corner = 0; corner < 4; corner++) {
        const sx = corner < 2 ? 1 : -1,
          sz = corner === 0 || corner === 3 ? -1 : 1;
        for (let k = 0; k <= steps; k++) {
          const a = ((corner - 1 + k / steps) * Math.PI) / 2;
          pos.push(
            sx * (w - r) + r * Math.cos(a),
            y,
            (sz < 0 ? back : front) - sz * r + r * Math.sin(a),
          );
        }
      }
      if (!i) continue;
      for (let j = 0; j < stride; j++) {
        const a = (i - 1) * stride + j,
          b = (i - 1) * stride + ((j + 1) % stride);
        indices.push(a, a + stride, b + stride, a, b + stride, b);
      }
    }
    const last = pos.length / 3 - stride;
    const [, , back, front] = sections.at(-1);
    const centre = pos.length / 3;
    pos.push(0, sections.at(-1)[0] + 0.021, (front + back) * 0.5);
    for (let i = 0; i < stride; i++)
      indices.push(centre, last + ((i + 1) % stride), last + i);
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setIndex(indices);
    g.computeVertexNormals();
    piece(g, kind);
  }
  shell(0, [
    [0.159, 0.787, -2.049, 2.067, 0.207],
    [0.237, 0.856, -2.137, 2.173, 0.235],
    [0.358, 0.878, -2.16, 2.207, 0.224],
    [0.527, 0.887, -2.167, 2.194, 0.197],
    [0.715, 0.904, -2.151, 2.164, 0.181],
    [0.78, 0.899, -2.141, 2.13, 0.189],
    [0.817, 0.887, -2.115, 2.066, 0.197],
    [0.875, 0.855, -2.053, 1.82, 0.156],
    [0.928, 0.832, -1.979, 1.24, 0.148],
  ]);
  shell(1, [
    [0.898, 0.857, -1.989, 1.312, 0.157],
    [1.01, 0.827, -1.863, 1.16, 0.155],
    [1.304, 0.733, -1.471, 0.707, 0.16],
    [1.385, 0.704, -1.323, 0.557, 0.163],
  ]);
  shell(0, [
    [1.362, 0.719, -1.404, 0.602, 0.175],
    [1.414, 0.687, -1.335, 0.51, 0.202],
    [1.454, 0.62, -1.22, 0.373, 0.232],
    [1.469, 0.532, -1.031, 0.22, 0.25],
  ]);
  if (close) {
    trim(2, 0, 0.698, -2.16, 1.281, 0.083, 0.029);
    trim(4, 0, 1.358, -1.425, 0.506, 0.023, 0.052);
    trim(5, 0, 0.703, -2.185, 0.08, 0.063, 0.017);
    trim(2, 0, 0.501, -2.173, 0.555, 0.166, 0.019);
    trim(2, 0, 0.375, 2.19, 1.507, 0.128, 0.05);
    trim(2, 0, 0.445, 2.207, 1.21, 0.19, 0.04);
    trim(5, 0, 0.54, 2.235, 0.47, 0.108, 0.019);
    trim(2, 0, 0.252, -2.14, 1.467, 0.121, 0.046);
    trim(2, 0, 1.375, -1.426, 1.245, 0.025, 0.1);
    trim(2, 0, 1.013, -1.869, 0.462, 0.02, 0.025);
    trim(5, 0, 0.297, -2.167, 1.423, 0.014, 0.014);
    trim(5, 0, 0.514, -2.187, 0.48, 0.115, 0.029);
  }
  for (const side of [-1, 1]) {
    if (!close) {
      trim(3, side * 0.61, 0.677, 2.179, 0.31, 0.099, 0.063);
      trim(4, side * 0.602, 0.741, -2.16, 0.403, 0.094, 0.052);
      trim(2, side * 0.788, 1.16, -0.28, 0.074, 0.53, 0.085);
      for (const z of axleStations) {
        piece(
          new T.CylinderGeometry(roadCar.tyreRadius, roadCar.tyreRadius, roadCar.tyreWidth, 9).rotateZ(Math.PI / 2),
          2,
          roadCar.halfTrack * side,
          roadCar.hubHeight,
          z,
        );
        piece(
          new T.CircleGeometry(0.21, 9).rotateY((side * Math.PI) / 2),
          5,
          0.948 * side,
          roadCar.hubHeight,
          z,
        );
      }
      continue;
    }
    const pillar = new T.BoxGeometry(0.061, 0.55, 0.085).rotateZ(side * 0.289);
    piece(pillar, 2, side * 0.788, 1.16, -0.28);
    piece(
      new T.BoxGeometry(0.055, 0.54, 0.097).rotateZ(side * 0.29),
      0,
      side * 0.788,
      1.16,
      -1.11,
    );
    trim(2, side * 0.857, 0.986, 0.836, 0.126, 0.069, 0.074);
    trim(0, side * 0.936, 0.994, 0.83, 0.176, 0.111, 0.142);
    trim(3, side * 0.61, 0.677, 2.179, 0.31, 0.099, 0.063);
    trim(2, side * 0.602, 0.728, -2.15, 0.42, 0.154, 0.064);
    trim(4, side * 0.602, 0.766, -2.171, 0.408, 0.048, 0.045);
    trim(4, side * 0.693, 0.698, -2.171, 0.202, 0.036, 0.042);
    trim(4, side * 0.78, 0.732, -2.17, 0.039, 0.096, 0.049);
    trim(2, side * 0.833, 0.748, -1.99, 0.107, 0.144, 0.23);
    trim(4, side * 0.85, 0.762, -2.004, 0.095, 0.044, 0.207);
    trim(5, side * 0.915, 1.014, 0.747, 0.119, 0.074, 0.028);
    trim(2, side * 0.562, 1.425, -0.405, 0.033, 0.051, 1.605);

    trim(2, side * 0.87, 0.249, 0, 0.065, 0.114, 2.34);
    for (const z of axleStations) {
      piece(
        new T.CylinderGeometry(roadCar.tyreRadius, roadCar.tyreRadius, roadCar.tyreWidth, 22).rotateZ(Math.PI / 2),
        2,
        roadCar.halfTrack * side,
        roadCar.hubHeight,
        z,
      );
      piece(
        new T.CylinderGeometry(0.225, 0.225, 0.024, 20).rotateZ(Math.PI / 2),
        5,
        0.949 * side,
        roadCar.hubHeight,
        z,
      );
      trim(5, side * 0.9, 0.77, z * 0.55, 0.014, 0.032, 0.17);
    }
  }
  return mergeGeometries(parts);
}
