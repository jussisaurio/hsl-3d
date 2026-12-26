import * as T from "three";
import { boxCopies, clipCopies } from "./survey-view.js";

// The 2025 orthophoto gives a 16 px/m plan of the copper roof opposite
// Helsinki Central. The municipal mesh gives two different ridge heights.
// Horizontal coordinates come from the image. Equipment heights are estimates.
export function roofStructure(material) {
  const parts = [];
  const silver = 0xacb5b7,
    steel = 0x5e6569,
    graphite = 0x333943;
  const yaw = 0.0475;
  const eave = (x) => 459.96 - (x - 110) * 0.0476;
  function beam(x, y, z, w, h, d, colour, tilt = 0) {
    const q = new T.Quaternion().setFromEuler(new T.Euler(0, yaw, tilt, "YXZ"));
    parts.push([
      new T.Matrix4().compose(
        new T.Vector3(x, y, z),
        q,
        new T.Vector3(w, h, d),
      ),
      new T.Color(colour).convertLinearToSRGB(),
    ]);
  }
  // Braced lattice following the north parapet.
  const span = 82.5 / 40;
  for (let i = 0; i <= 40; i++) {
    const x = 110.35 + i * span;
    beam(x, 34.71, eave(x) + 0.99, 0.088, 1.93, 0.11, silver);
    if (i === 40) break;
    const u = x + span / 2;
    for (const dir of [-1, 1])
      beam(
        u,
        35.04,
        eave(u) + 0.99,
        Math.hypot(span, 1.18),
        0.063,
        0.075,
        silver,
        dir * Math.atan2(1.18, span),
      );
    beam(x, 34.18, eave(x) + 1.48, 0.11, 0.14, 1.27, steel);
  }
  for (const y of [34.45, 35.65])
    beam(151.6, y, eave(151.6) + 0.99, 82.64, 0.092, 0.125, silver);
  // Raised service walkway and safety rails along the inner slope.
  for (const x of [133, 169.5]) {
    const len = x === 133 ? 43.9 : 28.6;
    beam(x, 34.73, eave(x) + 8, len, 0.15, 0.86, steel);
    for (const dz of [7.6, 8.4]) {
      beam(x, 35.46, eave(x) + dz, len, 0.04, 0.045, graphite);
      for (let t = -len / 2; t < len / 2; t += 2.5)
        beam(x + t, 34.8, eave(x + t) + dz, 0.044, 1.42, 0.043, steel);
    }
  }
  // Two rectangular cabinets and the fan enclosure, each on raised feet.
  for (const [x, z, w, d, round] of [
    [130.1, 463.25, 2.1, 3.3, false],
    [167.4, 462.14, 1.93, 1.93, true],
    [177.2, 459.97, 2.01, 3.56, false],
  ]) {
    beam(x, 34.84, z, w + 0.35, 1.11, d + 0.34, graphite);
    beam(x, 35.67, z, w, 0.92, d, silver);
    beam(x, 36.16, z, w + 0.09, 0.07, d + 0.09, round ? graphite : 0xd9d9cf);
    for (const dir of [-1, 1]) {
      for (let k = 0; k < 6; k++)
        beam(
          x + dir * w * 0.5,
          35.41 + 0.09 * k,
          z,
          0.046,
          0.048,
          d - 0.16,
          steel,
        );
      beam(x, 36.22, z + dir * (d * 0.5 - 0.08), w, 0.055, 0.067, steel);
    }
    if (round) {
      for (let k = 0; k < 20; k++) {
        const a = ((k + 0.5) * Math.PI) / 10;
        const u = 0.82 * Math.cos(a),
          v = 0.82 * Math.sin(a);
        beam(x + u, 36.26, z + v, 0.082, 0.14, 0.08, silver);
      }
      for (let k = -6; k <= 6; k++)
        beam(
          x,
          36.22,
          z + k * 0.12,
          2 * Math.sqrt(0.62 - (k * 0.12) ** 2),
          0.034,
          0.058,
          steel,
        );
    } else {
      beam(x, 36.21, z, w, 0.052, 0.044, steel);
    }
  }
  const geo = new T.BoxGeometry(), mesh = new T.InstancedMesh(geo, material, parts.length);
  const paint = new Float32Array(parts.length * 4);
  parts.forEach(([matrix, c], i) => {
    mesh.setMatrixAt(i, matrix);
    paint.set([c.r, c.g, c.b, 0], i * 4);
  });
  geo.setAttribute("paint", new T.InstancedBufferAttribute(paint, 4));
  mesh.layers.enable(1);
  mesh.computeBoundingSphere();
  clipCopies(mesh, 8)(boxCopies(mesh, 8));
  return mesh;
}
