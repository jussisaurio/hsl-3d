import * as T from "three";
import { rider } from "./passengers.js";

// Outward-facing bench row, lateral seat position and wardrobe seed.
// Keep the central walkway and the end rail clear on both promenades.
const seats = [
  [1, 4, -2.72, 22],
  [1, 4, -2.04, 8],
  [1, 2, 1.36, 34],
  [1, 1, 2.67, 25],
  [-1, 3, 2.7, 17],
  [-1, 3, 2.03, 30],
];
function promenade(part) {
  for (const [direction, row, x, seed] of seats) {
    const z = direction * (6.82 + row * 1.44);
    const trousers = seed % 2 ? "#424855" : "#354761";
    function seated(g, px, py, pz, colour) {
      // UV is unused on cloth. It carries a common phase for each person.
      const uv = g.attributes.uv;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, seed, 0);
      part(g, px, py, pz, colour, 15);
    }
    rider(seated, x, 5.355, z, direction, seed);
    for (const side of [-1, 1]) {
      const leg = x + side * 0.094;
      seated(
        new T.CylinderGeometry(0.079, 0.065, 0.388, 6).rotateX(
          (-direction * Math.PI) / 2,
        ),
        leg,
        5.406,
        z + direction * 0.187,
        trousers,
      );
      seated(
        new T.CylinderGeometry(0.069, 0.045, 0.432, 6).rotateX(
          direction * 0.09,
        ),
        leg,
        5.129,
        z + direction * 0.37,
        trousers,
      );
      seated(
        new T.BoxGeometry(0.106, 0.092, 0.257),
        leg,
        4.899,
        z + direction * 0.426,
        "#25252a",
      );
    }
  }
}

// Representative Suomenlinna II. The HFP heading determines which end
// leads. All sections are measured from the waterline in metres.
const white = "#e8ebe7",
  shade = "#b7c3ca",
  rail = "#d1d9d9",
  seal = "#29343a",
  rubber = "#1d2428",
  deck = "#5d706f",
  glass = "#244358",
  orange = "#e44919",
  lamp = "#ffedc2";

// Horizontal shell stations with chamfered ends. Independent faces keep
// the chines crisp without coincident layers at the waterline or fenders.
function section([y, w, l, cut]) {
  const x = w - cut,
    z = l - cut;
  return [
    [-x, y, -l],
    [x, y, -l],
    [w, y, -z],
    [w, y, z],
    [x, y, l],
    [-x, y, l],
    [-w, y, z],
    [-w, y, -z],
  ];
}
function shell(a, b, top) {
  const xyz = [],
    uv = [],
    lower = section(a),
    upper = section(b);
  function face(p, q, r) {
    xyz.push(...p, ...q, ...r);
    uv.push(0, 0, 0, q[1] === b[0] ? 1 : 0, 1, r[1] === b[0] ? 1 : 0);
  }
  for (let i = 0; i < 8; i++) {
    const j = (i + 1) % 8;
    face(lower[i], upper[i], upper[j]);
    face(lower[i], upper[j], lower[j]);
    if (top) face([0, b[0], 0], upper[j], upper[i]);
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(xyz, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.computeVertexNormals();
  return g;
}

export function ferry({ part, box, near }) {
  const sides = [-1, 1];
  function stack(start, rows) {
    for (let i = 0; i < rows.length; i++) {
      const [color, end, finish] = rows[i];
      part(shell(start, end, i === rows.length - 1), 0, 0, 0, color, finish);
      start = end;
    }
  }
  stack(
    [-1.5, 3.35, 14.4, 1.8],
    [
      ["#342c2b", [0.12, 3.91, 16.3, 1.68]],
      [rubber, [0.37, 4.03, 16.55, 1.63]],
      ["#aebabc", [0.61, 4.05, 16.68, 1.63]],
      [rubber, [0.69, 4.25, 16.9, 1.62]],
      [rubber, [0.99, 4.25, 16.9, 1.62]],
      [seal, [1.06, 4.09, 16.73, 1.57]],
      [white, [1.95, 4.09, 16.73, 1.57]],
      [deck, [2, 4.08, 16.72, 1.56]],
    ],
  );
  part(new T.PlaneGeometry(4.2, 0.7), 0, 1.51, 16.745, white, 9);
  // Saloon, recessed gasket strip, drip edge and promenade deck.
  stack(
    [1.98, 3.69, 12.76, 0.66],
    [
      [shade, [2.19, 3.69, 12.76, 0.66]],
      [white, [2.73, 3.69, 12.76, 0.66]],
      [seal, [2.81, 3.69, 12.76, 0.66]],
      [glass, [4.17, 3.69, 12.76, 0.66], 10],
      [seal, [4.26, 3.69, 12.76, 0.66]],
      [shade, [4.47, 3.69, 12.76, 0.66]],
      [seal, [4.5, 4.06, 14.28, 0.91]],
      [white, [4.82, 4.06, 14.28, 0.91]],
      [deck, [4.85, 4.05, 14.27, 0.91], 29],
    ],
  );
  // Central wheelhouse projects over the narrower stair tower.
  stack(
    [4.84, 2.38, 4.34, 0.5],
    [
      [shade, [5.2, 2.38, 4.34, 0.5]],
      [white, [5.82, 2.38, 4.34, 0.5]],
      [glass, [6.96, 2.38, 4.34, 0.5], 10],
      [shade, [7.22, 2.38, 4.34, 0.5]],
      [shade, [7.54, 3.56, 3.42, 0.85]],
      [white, [8.22, 3.56, 3.42, 0.85]],
      [seal, [8.3, 3.56, 3.42, 0.85]],
      [glass, [9.55, 3.81, 3.67, 0.85], 1],
      [seal, [9.63, 3.92, 3.79, 0.87]],
      [white, [9.89, 3.92, 3.79, 0.87]],
      ["#b2bdbd", [9.94, 3.87, 3.74, 0.87]],
    ],
  );
  box(0, 11.44, 0, 0.16, 3.1, 0.16, white);
  box(0, 11.51, 0, 3.4, 0.12, 0.17, white);
  box(0, 13.07, 0, 0.18, 0.21, 0.18, lamp, 0, 2);
  if (!near) return;
  promenade(part);

  // Straight guardrails with separate midrails and teak cap.
  function fence(x, y, z, length, side) {
    const n = Math.ceil(length / 1.53);
    for (let i = 0; i <= n; i++) {
      const along = length * (i / n - 0.5);
      box(
        x + (side ? 0 : along),
        y + 0.54,
        z + (side ? along : 0),
        0.059,
        1.08,
        0.059,
        rail,
      );
    }
    for (const dy of [0.34, 0.69, 1.08])
      box(
        x,
        y + dy,
        z,
        side ? 0.068 : length,
        0.059,
        side ? length : 0.068,
        dy === 1.08 ? "#947357" : rail,
      );
  }
  for (const s of sides) {
    fence(s * 3.93, 4.85, 0, 26.64, true);
    fence(0, 4.85, s * 14.12, 6.32, false);
    fence(s * 3.93, 2, s * 13.85, 2.4, true);
    fence(-s * 3.93, 2, s * 13.85, 2.4, true);
    fence(0, 2, 16.5 * s, 4.94, false);
    for (const q of sides) {
      // Angled lengths meet the long runs around the clipped corners.
      for (const h of [0.34, 0.69, 1.08]) {
        const color = h === 1.08 ? "#947357" : rail;
        part(
          new T.BoxGeometry(1.12, 0.059, 0.068).rotateY((q * s * Math.PI) / 4),
          q * 3.545,
          4.85 + h,
          s * 13.72,
          color,
        );
        part(
          new T.BoxGeometry(2.07, 0.059, 0.068).rotateY((q * s * Math.PI) / 4),
          q * 3.2,
          2 + h,
          s * 15.78,
          color,
        );
      }
      box(q * 3.13, 3.24, s * 13.87, 0.14, 2.53, 0.14, white);
      box(q * 3.14, 3.98, s * 13.34, 0.13, 1.36, 0.14, shade, 0, 0, -s * 0.81);
      box(q * 2.99, 4.41, s * 13.57, 0.48, 0.09, 0.21, lamp, 0, 2);
      // Mooring bollards and vertical rubber buffers.
      box(q * 2.56, 2.08, s * 15.71, 0.66, 0.16, 0.53, seal);
      for (const dx of [-0.16, 0.16]) {
        part(
          new T.CylinderGeometry(0.102, 0.102, 0.34, 8),
          q * 2.56 + dx,
          2.33,
          s * 15.71,
          seal,
        );
        part(
          new T.CylinderGeometry(0.14, 0.14, 0.05, 8),
          q * 2.56 + dx,
          2.5,
          s * 15.71,
          rubber,
        );
      }
      box(q * 2.38, 1.13, s * 16.76, 0.29, 1.59, 0.28, rubber, 0.055);
      box(q * 2.38, 1.57, s * 16.91, 0.17, 0.16, 0.022, "#eab144");
      // Upper deck raft canisters, saddles and securing bands.
      const z = q * 5.25;
      for (const dz of [-0.54, 0.54]) {
        box(s * 3.41, 5.08, z + dz, 0.83, 0.44, 0.105, shade);
        part(
          new T.CylinderGeometry(0.399, 0.399, 0.08, 12).rotateX(Math.PI / 2),
          s * 3.41,
          5.58,
          z + dz,
          seal,
        );
      }
      part(
        new T.CylinderGeometry(0.38, 0.38, 1.75, 12).rotateX(Math.PI / 2),
        s * 3.41,
        5.58,
        z,
        white,
      );
      // Lifebuoys on the railings.
      part(
        new T.TorusGeometry(0.298, 0.077, 6, 24),
        q * 2.54,
        5.46,
        s * 14.21,
        orange,
      );
      for (const sign of sides) {
        box(q * 2.54 + sign * 0.297, 5.46, s * 14.21, 0.161, 0.1, 0.161, white);
        box(q * 2.54, 5.46 + sign * 0.297, s * 14.21, 0.1, 0.161, 0.161, white);
      }
    }
    // Mullions, doors and saloon glazing.
    for (let j = -8; j <= 8; j++)
      box(
        s * 3.7,
        3.49,
        j * 1.5,
        j % 4 === 0 ? 0.12 : 0.082,
        1.6,
        j % 4 === 0 ? 0.23 : 0.095,
        white,
      );
    for (let j = -2; j <= 2; j++) {
      box(j * 1.46, 3.48, s * 12.77, 0.145, 1.6, 0.107, white);
      box(s * 2.39, 6.4, j * 1.84, 0.086, 1.23, 0.19, white);
      box(j * 1.31, 8.925, s * 3.552, 0.08, 1.33, 0.071, rail, 0, 0, s * 0.197);
      box(
        s * 3.692,
        8.925,
        j * 1.24,
        0.071,
        1.33,
        0.08,
        rail,
        0,
        0,
        0,
        -s * 0.197,
      );
    }
    box(0, 3.17, s * 12.84, 2.34, 2.34, 0.135, seal);
    box(0, 3.17, s * 12.92, 2.17, 2.26, 0.072, shade);
    for (const q of sides) {
      box(0.54 * q, 3.34, s * 12.97, 0.91, 1.57, 0.048, glass, 0, 10);
      box(0.22 * q, 3.03, s * 13.02, 0.051, 0.48, 0.063, rail);
      box(q * 1.49, 6.41, s * 4.34, 0.13, 1.24, 0.11, shade);
    }
    box(0, 4.27, s * 13, 1.37, 0.11, 0.08, lamp, 0, 2);
    // Twin banks of open promenade seats with clear centre aisle.
    for (let j = 0; j < 5; j++)
      for (const q of sides) {
        const z = s * (6.82 + j * 1.44),
          x = 2.04 * q;
        box(x, 5.07, z, 2.29, 0.43, 0.34, "#35484c");
        for (let k = -1; k <= 1; k++)
          box(x, 5.32, z + k * 0.17, 2.58, 0.075, 0.148, "#b28b60", 0, 28);
        box(
          x,
          5.58,
          z - s * 0.26,
          2.59,
          0.56,
          0.091,
          "#916e4a",
          0,
          27,
          -s * 0.14,
        );
        box(x, 5.867, z - s * 0.299, 2.6, 0.047, 0.099, "#b18a62", 0, 28);
      }
    // Ventilation louvres, exhaust pipes and mast aerials.
    box(s * 2.26, 10.36, 0, 1.18, 0.92, 1.97, white, 0.09);
    for (let j = 0; j < 5; j++)
      box(s * 2.858, 10.13 + j * 0.113, 0, 0.056, 0.064, 1.69, seal);
    for (const z of [-0.43, 0.43]) {
      part(
        new T.CylinderGeometry(0.219, 0.219, 0.6, 12),
        s * 2.26,
        11.06,
        z,
        seal,
      );
      part(
        new T.CylinderGeometry(0.175, 0.175, 0.038, 12),
        s * 2.26,
        11.37,
        z,
        rubber,
      );
    }
    box(
      s * 1.53,
      11.71,
      0,
      0.15,
      0.25,
      0.16,
      s < 0 ? "#fa2510" : "#16e88b",
      0,
      2,
    );
    box(s * 2.97, 11, s * 1.92, 0.036, 2.2, 0.036, seal);
    box(0, 10.23, s * 2.32, 0.19, 0.61, 0.19, shade);
    part(
      new T.CylinderGeometry(0.42, 0.47, 0.3, 12),
      0,
      10.65,
      s * 2.32,
      white,
    );
    box(0, 10.94, s * 2.32, 2.05, 0.16, 0.19, white);
  }
  box(0, 6.22, 14.09, 0.064, 2.84, 0.064, rail);
  for (const back of [false, true]) {
    const flag = new T.PlaneGeometry(1.8, 1.1, 14, 4);
    if (back) {
      const idx = flag.index.array;
      for (let i = 0; i < idx.length; i += 3)
        [idx[i], idx[i + 1]] = [idx[i + 1], idx[i]];
      flag.computeVertexNormals();
    }
    flag.translate(0.9, 0, 0).rotateY(-0.48);
    part(flag, 0, 7.02, 14.09, white, 11);
  }
}
