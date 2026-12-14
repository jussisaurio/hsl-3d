import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

export const portals = [
  { code: "K", x: 106.22, z: 399.13, width: 4.82, yaw: 0.054 - Math.PI / 2 },
  { code: "L", x: 175.14, z: 395.48, width: 6.56, yaw: 0.054 + Math.PI / 2 },
];
const metal = [0.28, 0.302, 0.317],
  brass = [0.599, 0.467, 0.297],
  light = [1, 0.87, 0.61, 1],
  rubber = [0.076, 0.086, 0.091],
  stone = [0.417, 0.383, 0.37, 2],
  copper = [0.243, 0.411, 0.338, 3],
  glass = [0.22, 0.34, 0.36, 4],
  silver = [0.671, 0.703, 0.71],
  dark = [0.136, 0.16, 0.154],
  yellow = [0.967, 0.716, 0.12];
export function entryGeometry({ code, width }) {
  const opaque = [],
    transparent = [],
    half = width / 2,
    k = code === "K";
  const part = (g, x, y, d, color) => {
    if (g.index) g = g.toNonIndexed();
    g.translate(x, y, -d);
    const data = new Float32Array(g.attributes.position.count * 4);
    for (let i = 0; i < data.length; i += 4) data.set(color, i);
    g.setAttribute("paint", new T.BufferAttribute(data, 4));
    (color === glass ? transparent : opaque).push(g);
  };
  function box(x, y, d, w, h, l, color, tilt = 0) {
    part(new T.BoxGeometry(w, h, l).rotateX(tilt), x, y, d, color);
  }
  function sign(x, y, d, w, h, angle, rect) {
    const g = new T.PlaneGeometry(w, h).rotateY(angle);
    const uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++)
      uv.setXY(
        i,
        (rect[0] + uv.getX(i) * rect[2]) / 1024,
        1 - (rect[1] + (1 - uv.getY(i)) * rect[3]) / 512,
      );
    part(g, x, y, d, [1, 1, 1, 7]);
  }
  // Below-grade walls close the terrain cut on all four sides.
  box(0, -0.243, 0.705, width, 0.546, 1.81, stone);
  box(0, -2.62, 1.43, width, 4.76, 0.18, dark);
  // Continue under the slab to the mapped lower landings. The glimpse
  // into the connecting passage is architectural scenery.
  const lower = k ? 11.55 : 14.15;
  const rear = lower + 5;
  box(0, -2.26, rear, width, 4.28, 0.25, stone);
  box(0, -0.191, (rear + 9.13) / 2, width, 0.142, rear - 9.13, stone);
  box(0, -3.966, (rear + 9.34) / 2, width, 0.338, rear - 9.34, stone);
  for (const s of [-1, 1]) {
    box(
      s * (half - 0.14),
      -2.19,
      (rear + 9.22) / 2,
      0.56,
      4.12,
      rear - 9.22,
      stone,
    );
    box(s * (half - 0.76), -2.08, lower + 0.8, 0.37, 3.8, 0.52, metal);
    box(s * (half - 0.76), -1.026, lower + 0.8, 0.48, 0.115, 0.61, brass);
    box(s * (half - 0.76), -1.17, lower + 0.8, 0.44, 0.16, 0.54, light);
    box(
      s * (half - 0.448),
      -2.95,
      (rear + 9.22) / 2,
      0.103,
      0.38,
      rear - 9.22,
      brass,
    );
  }
  for (let d = 10; d < rear; d += 1.75) {
    box(0, -0.403, d, width - 0.6, 0.308, 0.21, metal);
    box(0, -0.575, d, width - 1.45, 0.048, 0.125, light);
  }
  box(0, -2.05, lower + 1.33, k ? 1.07 : 1.81, 3.83, 0.195, stone);
  box(0, -1.69, lower + 1.218, 0.73, 0.789, 0.041, metal);
  sign(0, -1.69, lower + 1.184, 0.702, 0.751, 0, [1, 257, 253, 254]);
  box(0, -1.47, lower, width - 1.65, 0.53, 0.158, dark);
  sign(0, -1.47, lower - 0.085, width - 1.7, 0.492, 0, [
    3,
    k ? 2 : 130,
    1018,
    124,
  ]);
  for (const s of [-1, 1]) {
    box(s * 0.675, -2.495, rear - 0.235, 1.327, 2.58, 0.14, metal);
    box(
      s * 0.675,
      -2.285,
      rear - 0.334,
      1.15,
      1.89,
      0.062,
      [0.32, 0.401, 0.412],
    );
  }
  box(0, -0.196, 9.079, width - 0.6, 0.15, 0.11, metal);
  box(0, -0.286, 9.06, width - 0.92, 0.043, 0.055, light);
  box(0, -4.41, 5.45, width, 0.26, 8.15, metal);
  box(0, 1.43, 9.4, width, 3.21, 0.26, stone);
  box(0, 2.973, 4.81, width, 0.286, 9.65, metal);
  box(0, 3.42, 4.8, width + 0.174, 0.735, 9.9, dark);
  box(0, 3.813, 4.8, width + 0.2, 0.087, 9.94, copper);
  for (let i = 0; i < 12; i++) {
    box(0, 3.107 + i * 0.054, -0.171, width + 0.12, 0.021, 0.082, metal);
    for (const s of [-1, 1])
      box(
        s * (half + 0.089),
        3.107 + i * 0.054,
        4.82,
        0.042,
        0.022,
        9.79,
        metal,
      );
  }
  for (let x = -half + 0.226; x < half; x += 0.55)
    box(x, 3.88, 4.8, 0.032, 0.06, 9.88, copper);
  for (let d = 0.43; d < 9.5; d += 1.17) {
    box(0, 2.788, d, width - 0.18, 0.081, 0.055, brass);
    box(0, 2.805, d + 0.22, width - 0.745, 0.043, 0.097, light);
  }
  box(0, 2.62, -0.062, width - 0.08, 0.532, 0.151, rubber);
  sign(0, 2.62, -0.146, width - 0.17, 0.497, 0, [3, k ? 2 : 130, 1018, 124]);
  for (const s of [-1, 1]) {
    const x = s * (half - 0.141);
    box(x, -1.96, 5.13, 0.561, 4.73, 8.47, stone);
    box(x, 0.222, 4.785, 0.269, 0.682, 9.68, stone);
    box(x, 2.661, 4.8, 0.289, 0.38, 9.69, brass);
    for (let i = 0; i <= 6; i++) {
      const d = 0.083 + i * 1.564;
      box(x, 1.482, d, 0.224, 2.997, 0.113, metal);
      box(x + s * 0.115, 1.498, d, 0.043, 2.902, 0.064, brass);
      if (i < 6) box(x, 1.493, d + 0.782, 0.031, 2.046, 1.49, glass);
    }
    for (const y of [0.569, 1.151, 2.444])
      box(x, y, 4.812, 0.193, 0.067, 9.521, brass);
    box(x, 3.402, -0.189, 0.079, 0.782, 0.074, metal);
    box(x, 3.888, -0.034, 0.112, 1.41, 0.112, metal);
    box(x, 4.49, -0.035, 0.662, 0.822, 0.14, rubber);
    for (const a of [0, Math.PI])
      sign(
        x,
        4.518,
        -0.035 - 0.073 * Math.cos(a),
        0.627,
        0.731,
        a,
        [1, 257, 253, 254],
      );
    // Bronze sliding door leaves pulled back from the landing.
    const leaf = s * (half - 0.552);
    box(leaf, 1.178, 0.123, 0.711, 2.234, 0.043, glass);
    for (const dx of [-0.383, 0.383])
      box(leaf + dx, 1.187, 0.123, 0.06, 2.362, 0.102, brass);
    for (const y of [0.158, 1.063, 2.263])
      box(leaf, y, 0.123, 0.769, 0.103, 0.106, brass);
    box(leaf - s * 0.28, 1.172, 0.044, 0.032, 0.396, 0.044, silver);
    box(s * (half - 0.431), 1.041, 5.092, 0.214, 0.133, 8.117, metal);
  }
  // Treads advance as rigid steps, with level comb plates at the landings.
  const clear = half - 0.42,
    split = k ? 0 : 0.81;
  for (const side of [-1, 1]) {
    const escalator = k || side === 1;
    const lane = side < 0 ? (split - clear) / 2 : (split + clear) / 2;
    const span = clear + side * -split;
    const w = span - (escalator ? 0.474 : 0.224);
    const dir = k && side > 0 ? 1 : -1;
    box(lane, 0.04, 1.431, span, 0.058, 0.489, [0.55, 0.59, 0.63, 8]);
    for (const sign of [-1, 1]) {
      const x = lane + sign * (w / 2 + 0.088);
      const angle = -Math.atan(0.5);
      box(
        x,
        -1.602,
        5.508,
        0.098,
        1.137,
        8.166,
        escalator ? metal : stone,
        angle,
      );
      box(x, -0.978, 5.508, 0.115, 0.098, 8.208, rubber, angle);
      box(x, 0.91, 1.463, 0.111, 0.096, 0.857, rubber);
      box(x, 0.46, 1.411, 0.103, 0.902, 0.621, metal);
      box(x, 0.836, 1.11, 0.087, 0.127, 0.067, light);
      if (escalator) {
        part(new T.PlaneGeometry(0.099, 0.099), x, 0.627, 1.094, [
          0,
          0,
          0,
          dir < 0 ? 10 : 9,
        ]);
        box(
          x,
          -1.704,
          5.508,
          0.11,
          0.031,
          8.084,
          [0.77, 0.732, 0.645, 1],
          angle,
        );
      }
    }
    for (
      let j = escalator ? -1 : 0;
      j < (escalator && dir < 0 ? 22 : 21);
      j++
    ) {
      const d = 1.61 + j * 0.38;
      box(
        lane,
        -0.11 - j * 0.19,
        d,
        w,
        0.225,
        0.3799,
        escalator ? [0.395, 0.426, 0.433, dir < 0 ? 5 : 6] : stone,
      );
    }
    box(lane, -2.454, 5.412, w, 0.224, 8.66, dark, -Math.atan(0.5));
    box(lane, 0.077, 1.594, w, 0.015, 0.054, yellow);
  }
  for (let j = 0; j < 6; j++)
    box(0, 0.036, 0.509 + j * 0.063, width - 0.88, 0.014, 0.028, yellow);
  box(0, 1.415, 9.223, width - 0.55, 1.265, 0.08, dark);
  sign(0, 1.415, 9.17, width - 0.694, 1.145, 0, [258, 258, 764, 252]);
  return [mergeGeometries(opaque), mergeGeometries(transparent)];
}
