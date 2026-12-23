import { bodyLift, contactHeight } from "./domain/vehicle-datum.js";
import * as T from "three";

// Materials use the vehicle paint shader's sRGB inputs. All fittings are
// merged with their coach and use the same articulation and lighting.
const casing = "#a9b3b8",
  edge = "#8999a1",
  cover = "#c9d0d2",
  rubber = "#34434d",
  iron = "#4c5d69",
  alloy = "#8f9ca2",
  cable = "#29343a",
  ceramic = "#6b4035",
  copper = "#c37a45";
const up = new T.Vector3(0, 1, 0);

// Folded sheet housings, with a dark skirt and highlights on the top bevel.
// Each housing has just 38 triangles and includes the UVs needed for merging.
function enclosure(width, height, depth) {
  const x = width / 2,
    z = depth / 2;
  const vertices = [];
  function ring(y, cut, r) {
    const u = x - cut,
      v = z - cut;
    return [
      [-u + r, y, -v],
      [u - r, y, -v],
      [u, y, -v + r],
      [u, y, v - r],
      [u - r, y, v],
      [-u + r, y, v],
      [-u, y, v - r],
      [-u, y, -v + r],
    ];
  }
  const r = Math.min(0.085, width * 0.13, depth * 0.13);
  const a = ring(0, 0, r),
    b = ring(height * 0.7, 0, r),
    c = ring(height, Math.min(height * 0.32, r * 0.72), r * 0.78);
  for (const [lower, upper] of [
    [a, b],
    [b, c],
  ]) {
    for (let i = 0; i < 8; i++) {
      const j = (i + 1) % 8;
      vertices.push(
        ...lower[i],
        ...upper[i],
        ...upper[j],
        ...lower[i],
        ...upper[j],
        ...lower[j],
      );
    }
  }
  for (let i = 1; i < 7; i++) vertices.push(...c[0], ...c[i + 1], ...c[i]);
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
  g.setAttribute(
    "uv",
    new T.BufferAttribute(new Float32Array((2 * vertices.length) / 3), 2),
  );
  g.computeVertexNormals();
  return g;
}

export function roofEquipment({ box, part, layout, car }) {
  const { width: w, depth: d } = layout;
  const { centre: z, roof } = car;
  // Offsets are coach-local, with negative longitudinal coordinates forward.
  function block(x, y, t, width, h, depth, tint) {
    // Undersides show only on the raised collector.
    box(x, y, z + t, width, h, depth, tint, 0, 0, 0, 0, y < 3.7 ? "y" : "");
  }
  function hood(x, t, width, height, depth, tint = casing) {
    // A dark plinth stands in for the shadow under the overhanging sheet.
    block(x, 3.237, t, width + 0.09, 0.036, depth + 0.09, "#14191d");
    part(enclosure(width, height, depth), x, 3.255, z + t, tint);
    return 3.255 + height;
  }
  function strut(a, b, r, tint = iron) {
    const axis = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    const g = new T.CylinderGeometry(r, r, axis.length(), 6, 1, true);
    g.applyQuaternion(
      new T.Quaternion().setFromUnitVectors(up, axis.normalize()),
    );
    part(g, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, z + (a[2] + b[2]) / 2, tint);
  }
  function drum(x, y, t, r, h, tint) {
    part(new T.CylinderGeometry(r, r, h, 8), x, y, z + t, tint);
  }
  function radio(t) {
    drum(-0.43, 3.246, t, 0.139, 0.068, rubber);
    drum(-0.43, 3.303, t, 0.109, 0.066, cover);
    block(0.38, 3.253, t, 0.12, 0.081, 0.235, iron);
    strut([0.38, 3.28, t], [0.38, 3.57, t + 0.082], 0.014, cable);
  }
  function cooler(t, width, depth, fan) {
    const h = hood(0, t, width, 0.263, depth);
    // Mipmapped fan blades and grille rings stay legible in oblique views.
    part(
      new T.PlaneGeometry(fan, fan * 2).rotateX(-Math.PI / 2),
      0,
      h + 0.009,
      z + t,
      edge,
      4,
    );
    for (const s of [-1, 1]) {
      const x = s * (width + fan) * 0.25;
      block(x, h + 0.007, t, (width - fan) * 0.37, 0.017, fan * 2, iron);
      for (let k = -4; k <= 4; k++)
        block(
          x,
          h + 0.024,
          t + k * fan * 0.208,
          (width - fan) * 0.36,
          0.021,
          0.047,
          alloy,
        );
      block(0, h + 0.024, t + s * fan * 0.5, 0.135, 0.04, 0.135, edge);
    }
  }
  if (roof === "battery") {
    // Electric bus. A long equipment fairing houses the battery cassettes,
    // with an independent twin-fan pack aft and a clear front escape hatch.
    const h = hood(0, -0.55, 1.93, 0.268, 4.52, cover);
    for (let i = 0; i < 4; i++) {
      const t = -2.185 + i * 1.09;
      block(0, h + 0.008, t, 1.736, 0.021, 1.055, edge);
      block(0, h + 0.027, t, 1.692, 0.025, 1.006, i % 2 ? casing : cover);
    }
    for (const s of [-1, 1]) {
      block(s * 0.971, 3.388, -0.55, 0.024, 0.098, 4.18, edge);
      block(s * 0.697, h + 0.054, -0.55, 0.047, 0.033, 4.18, alloy);
      block(s * 0.54, 3.264, 1.985, 0.105, 0.093, 0.82, rubber);
      block(s * 0.54, 3.312, 2.095, 0.148, 0.037, 0.092, alloy);
    }
    cooler(3.77, 1.89, 2.93, 1.18);
    const hatch = hood(0, -3.78, 1.16, 0.089, 1.18, edge);
    block(0, hatch + 0.019, -3.78, 1.017, 0.043, 1.059, cover);
    block(0, hatch + 0.05, -4.18, 0.38, 0.033, 0.052, iron);
    radio(-5.41);
    return;
  }

  // Articulated tram. Keep the two bellows joints clear of rigid equipment.
  for (const s of [-1, 1]) {
    block(s * (w / 2 - 0.138), 3.327, 0, 0.065, 0.222, d - 0.8, alloy);
    block(s * 0.872, 3.261, 0, 0.087, 0.082, d - 0.85, rubber);
    block(s * 0.872, 3.307, 0, 0.042, 0.034, d - 0.94, s < 0 ? copper : edge);
    for (const t of [-3, -1, 1, 3])
      block(s * 0.872, 3.318, t, 0.13, 0.048, 0.077, edge);
  }
  if (roof !== "collector") {
    const end = roof === "frontCooler" ? -1 : 1;
    cooler(end * 1.33, 1.57, 2.66, 1.02);
    const h = hood(0, -end * 2.08, 1.51, 0.224, 2.73, alloy);
    block(0, h + 0.013, -end * 2.08, 1.29, 0.033, 2.47, iron);
    for (const s of [-1, 1]) {
      const x = s * 0.312;
      block(x, h + 0.04, -end * 2.08, 0.585, 0.035, 2.32, casing);
      block(x, h + 0.066, -end * 1.41, 0.4, 0.026, 0.376, edge);
    }
    if (end < 0) radio(-3.64);
    else hood(0.1, 3.544, 0.93, 0.108, 0.65);
    return;
  }

  // Current collector. The lower arm folds back from the base to the elbow.
  // The upper fork returns to the centreline so bends do not offset the shoe.
  for (const s of [-1, 1]) {
    const lid = hood(0, s * 3.077, 1.46, 0.206, 1.58);
    part(
      new T.PlaneGeometry(0.62, 1.24).rotateX(-Math.PI / 2),
      -0.33, lid + 0.006, z + s * 3.077, edge, 4,
    );
    block(0.37, lid + 0.012, s * 3.077, 0.5, 0.03, 1.2, iron);
    // Braking resistor and line filter either side of the collector.
    hood(-0.4 * s, s * 1.83, 0.62, 0.17, 0.74, s < 0 ? cover : iron);
    block(0.52 * s, 3.262, s * 1.6, 0.09, 0.07, 1.3, rubber);
    for (const t of [-0.54, 0.54]) {
      const x = 0.52 * s;
      drum(x, 3.28, t, 0.093, 0.138, ceramic);
      drum(x, 3.293, t, 0.115, 0.045, iron);
    }
    block(s * 0.52, 3.396, 0, 0.108, 0.105, 1.47, iron);
    block(0, 3.402, s * 0.535, 1.27, 0.086, 0.091, alloy);
  }
  strut([-0.59, 3.51, -0.47], [0.59, 3.51, -0.47], 0.094, iron);
  strut([0, 3.51, -0.47], [0, 4.29, 1.278], 0.089, rubber);
  strut([-0.392, 4.29, 1.278], [0.392, 4.29, 1.278], 0.082, alloy);
  for (const side of [-1, 1]) {
    // Braced fork, parallel levelling link and spring-mounted head.
    const x = side * 0.325;
    strut([x, 3.477, 0.49], [x, 4.29, 1.278], 0.036, iron);
    strut([x, 4.29, 1.278], [x, 5.286, 0], 0.048, rubber);
    strut([x, 3.49, -0.47], [x, 3.738, 0.69], 0.033, alloy);
    strut([x, 3.49, -0.47], [x, 3.671, 0.37], 0.062, iron);
    block(x, 5.333, 0, 0.087, 0.14, 0.338, edge);
    block(x, 5.416, 0, 0.109, 0.048, 0.368, iron);
  }
  strut([-0.343, 5.287, 0], [0.343, 5.287, 0], 0.046, iron);
  strut([-0.325, 4.46, 1.056], [0.325, 5.067, 0.281], 0.024, edge);
  // Reference the contact face of each carbon strip to the overhead wire.
  const shoe = contactHeight - bodyLift;
  for (const t of [-0.141, 0.141]) {
    block(0, shoe - 0.04, t, 1.535, 0.044, 0.058, alloy);
    block(0, shoe - 0.01, t, 1.485, 0.02, 0.061, cable);
    for (const side of [-1, 1]) {
      strut([side * 0.753, 5.438, t], [side * 0.908, 5.393, t], 0.03, edge);
      strut([side * 0.908, 5.393, t], [side * 1.007, 5.234, t], 0.025, edge);
    }
  }
}
