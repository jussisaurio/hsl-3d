import { indexVehicle } from "./fleet-buffers.js";
import { hood, wardrobe } from "./wardrobe.js";
import { head } from "./pedestrian-head.js";
import { headParts } from "./domain/head-parts.js";
import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

// Each figure is one instanced mesh. Joint centre and segment type are
// packed into vertex attributes so the gait requires no per-person draw.
// Sleeves and trousers are single tubes: the shader spreads the bend over
// the rows around an elbow or knee, so a limb has no visible seams.
export function person(close = false) {
  const g = assemblePerson(close);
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

// Garment sections: height, half-width, half-depth, forward offset and
// sideways offset toward the body's own side. +Z points forward.
const coat = [
  [0.888, 0.15, 0.1],
  [0.852, 0.184, 0.134],
  [0.866, 0.19, 0.14],
  [0.93, 0.187, 0.137],
  [1.01, 0.177, 0.128, 0.001],
  [1.1, 0.165, 0.119, 0.006],
  [1.19, 0.167, 0.123, 0.011],
  [1.28, 0.178, 0.132, 0.013],
  [1.355, 0.184, 0.13, 0.008],
  [1.41, 0.185, 0.115, -0.001],
  [1.447, 0.166, 0.095, -0.01],
  [1.478, 0.112, 0.077, -0.013],
  [1.512, 0.07, 0.064, -0.006],
];
const sleeve = [
  [1.45, 0, 0, -0.006, -0.045],
  [1.443, 0.022, 0.03, -0.005, -0.036],
  [1.418, 0.035, 0.046, -0.003, -0.021],
  [1.38, 0.044, 0.056, 0, -0.011],
  [1.33, 0.048, 0.061, 0, -0.004],
  [1.27, 0.05, 0.059, -0.002],
  [1.205, 0.05, 0.057, -0.006],
  [1.16, 0.05, 0.056, -0.008],
  [1.115, 0.049, 0.054, -0.005],
  [1.04, 0.047, 0.051, 0.002],
  [0.96, 0.042, 0.046, 0.007],
  [0.905, 0.038, 0.042, 0.009],
  [0.892, 0.036, 0.04, 0.009],
  [0.905, 0.027, 0.03, 0.009],
];
const trouser = [
  [0.985, 0.084, 0.104, -0.004],
  [0.9, 0.093, 0.118, -0.006],
  [0.81, 0.088, 0.108, -0.003],
  [0.7, 0.079, 0.095, 0.002],
  [0.6, 0.069, 0.082, 0.005],
  [0.54, 0.064, 0.076, 0.006],
  [0.505, 0.062, 0.074, 0.006],
  [0.465, 0.06, 0.071, 0.002],
  [0.39, 0.061, 0.072, -0.008],
  [0.3, 0.057, 0.067, -0.01],
  [0.2, 0.051, 0.058, -0.006],
  [0.12, 0.05, 0.06, 0.002],
  [0.086, 0.053, 0.066, 0.008],
  [0.1, 0.04, 0.05, 0.006],
];
// Sections of a shoe from heel to toe: z, half-width, instep height.
const shoe = [
  [-0.09, 0, 0.03],
  [-0.088, 0.025, 0.052],
  [-0.074, 0.035, 0.094],
  [-0.035, 0.038, 0.118],
  [0.01, 0.038, 0.114],
  [0.052, 0.041, 0.083],
  [0.098, 0.047, 0.062],
  [0.145, 0.046, 0.05],
  [0.178, 0.036, 0.04],
  [0.196, 0.018, 0.028],
  [0.198, 0, 0.018],
];
// Far away a hand is a mitten.
const mitten = [
  [0.925, 0.021, 0.026, 0.008],
  [0.885, 0.018, 0.03, 0.009],
  [0.85, 0.019, 0.041, 0.013, 0.001],
  [0.812, 0.018, 0.043, 0.016, -0.002],
  [0.775, 0.015, 0.038, 0.017, -0.009],
  [0.744, 0.012, 0.031, 0.015, -0.019],
  [0.727, 0.006, 0.019, 0.013, -0.025],
  [0.724, 0, 0, 0.013, -0.026],
];
const palm = [
  [0.925, 0.021, 0.026, 0.008],
  [0.885, 0.018, 0.03, 0.009],
  [0.85, 0.0185, 0.04, 0.013, 0.001],
  [0.816, 0.0165, 0.0425, 0.0155, -0.002],
  [0.797, 0.011, 0.039, 0.0155, -0.005],
  [0.794, 0, 0, 0.0155, -0.005],
];
// Forefinger to little finger: how far forward, where the tip is, how thick.
const fingers = [
  [0.0465, 0.732, 0.0094],
  [0.0262, 0.723, 0.0098],
  [0.006, 0.73, 0.0094],
  [-0.0135, 0.748, 0.0083],
];
const thumb = [
  [0.878, 0, 0, 0.034],
  [0.868, 0.011, 0.014, 0.036],
  [0.83, 0.012, 0.013, 0.054, -0.009],
  [0.798, 0.01, 0.01, 0.061, -0.017],
  [0.784, 0, 0, 0.061, -0.02],
];
const collar = [
  [1.43, 0.103, 0.088, -0.004],
  [1.462, 0.098, 0.1, 0.004],
  [1.506, 0.088, 0.1, 0.014],
  [1.538, 0.08, 0.092, 0.02],
  [1.545, 0.068, 0.076, 0.02],
  [1.516, 0.05, 0.053, 0.012],
];
const backpack = [
  [0.998, 0, 0],
  [1.02, 0.127, 0.07],
  [1.091, 0.143, 0.086],
  [1.242, 0.147, 0.092],
  [1.37, 0.13, 0.072],
  [1.412, 0.09, 0.054],
  [1.427, 0, 0],
];
const pick = (rows, ...ids) => ids.map((i) => rows.at(i));

export function assemblePerson(close) {
  const parts = [];
  // Hair carries its distance from the hairline in the side slot, long hair
  // its place in the grid of the curtain,
  // an ear how deep in its folds a point lies.
  function add(g, x, y, z, part, side = 0) {
    g.translate(x, y, z);
    g.deleteAttribute("uv");
    const count = g.attributes.position.count;
    const joints = new Float32Array(count * 2);
    for (let i = 0; i < joints.length; i += 2) {
      joints[i] = part;
      joints[i + 1] = side.length ? side[i / 2] : side;
    }
    g.setAttribute("joint", new T.BufferAttribute(joints, 2));
    if (!g.index) g.setIndex([...Array(count).keys()]);
    parts.push(g);
  }
  function loft(part, side, rows, steps, point) {
    const v = [],
      idx = [];
    for (const row of rows)
      for (let i = 0; i < steps; i++) {
        const a = (i / steps) * Math.PI * 2;
        v.push(...point(row, Math.sin(a), Math.cos(a), a));
        if (v.length <= steps * 3) continue;
        const c = v.length / 3 - 1,
          b = i === steps - 1 ? c - steps + 1 : c + 1;
        idx.push(c - steps, b - steps, c, c, b - steps, b);
      }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(v, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    add(g, 0, 0, 0, part, side);
  }
  // A rounded chest is broader than an ellipse of the same size.
  function rings(part, side, x, z, rows, steps = 10, square = 1) {
    const swell = (v) => Math.sign(v) * Math.abs(v) ** square;
    // Garments run upward. Reverse a list that hangs from its first row.
    const ordered = rows[0][0] > rows.at(-1)[0] ? rows.toReversed() : rows;
    loft(part, side, ordered, steps, ([y, w, d, forward = 0, out = 0], s, c) => [
      x + side * out + w * swell(s),
      y,
      z + forward + d * swell(c),
    ]);
  }
  // A collar carries its row in the side slot. The shader turns the same
  // rings into a stand collar, a scarf or the ribbed band of a shirt.
  const neckline = (rows, steps) =>
    loft(10, rows.flatMap((_, i) => Array(steps).fill(i / (rows.length - 1))), rows, steps,
      ([y, w, d, forward], s, c, a) => [
        w * s,
        // The knit slumps unevenly around the neck.
        y + 0.006 * Math.sin(a * 2 + y * 24) + 0.01 * s * s,
        forward + d * c,
      ]);
  const shoes = (side, rows, steps) =>
    loft(6, side, rows, steps, ([z, w, top], s, c) => [
      side * 0.088 - w * s,
      // Flatten the lower half into a sole 18 mm above the ankle's origin.
      0.018 + (top - 0.018) * (c > 0 ? 0.42 + 0.58 * c : Math.max(0, 0.42 + 0.9 * c)),
      z,
    ]);

  // Wheels or paws of whatever a figure brings along, otherwise unseen.
  // The far figure numbers its own from four.
  const drums = (rows, steps, first = 0) => {
    for (let i = 0; i < 4; i++)
      loft(35, first + i, rows, steps, ([x, r], s, c) => [x, 1.1 + r * c, r * s]);
  };
  if (close) {
    rings(0, 0, 0, 0, coat, 16, 0.86);
    head({
      indexed: true,
      add: (g, x, y, z, part, rows) =>
        add(g, x, y, z, part.joint, [headParts.hair, headParts.ear, headParts.locks].includes(part) ? rows : 0),
    });
    wardrobe({ rings, add });
    drums([[-0.02, 0], [-0.02, 0.1], [0.02, 0.1], [0.02, 0]], 8);
    // Case and inset display lie along the fingers of the right hand.
    for (const [part, w, h, d, x] of [
      [40, 0.009, 0.147, 0.072, 0.163],
      [41, 0.002, 0.135, 0.065, 0.158],
    ])
      add(new T.BoxGeometry(w, h, d), x, 0.782, 0.018, part, 1);
    neckline(collar, 14);
    rings(3, 0, 0, -0.165, backpack, 12, 0.72);
    for (const side of [-1, 1]) {
      rings(4, side, side * 0.088, 0, trouser, 11);
      shoes(side, shoe, 10);
      rings(7, side, side * 0.19, 0, sleeve, 10);
      // The side slot counts the digits in tenths, so that each can bend.
      rings(9, side, side * 0.19, 0, palm, 9);
      fingers.forEach(([z, tip, r], i) => rings(9, side * (1.1 + 0.1 * i), side * 0.19, z, [
        [0.812, 0.95 * r, r, 0, -0.004],
        [0.776, 0.97 * r, r, 0, -0.005],
        [tip + 0.026, 0.86 * r, 0.9 * r, 0, -0.006],
        [tip + 0.005, 0.62 * r, 0.7 * r, 0, -0.007],
        [tip, 0, 0, 0, -0.007],
      ], 5));
      rings(9, side * 1.5, side * 0.19, 0, thumb, 5);
    }
    return mergeGeometries(parts);
  }
  // A figure under forty pixels keeps the same outline: sloping shoulders,
  // tapered limbs, separate feet, a neck, hair and a bag.
  rings(0, 0, 0, 0, pick(coat, 1, 3, 5, 8, 10, 12), 8, 0.86);
  loft(
    headParts.scalp.joint,
    0,
    [
      [1.49, 0.05, -0.045, 0.05],
      [1.553, 0.05, -0.036, 0.098],
      [1.6, 0.058, -0.068, 0.117],
      [1.65, 0.074, -0.083, 0.122],
      [1.71, 0.078, -0.078, 0.118],
      [1.775, 0.03, 0.01, 0.04],
    ],
    8,
    ([y, w, back, front], s, c) => [
      w * s,
      y,
      (front + back) / 2 + ((front - back) / 2) * c,
    ],
  );
  // Back of the crown lower than the forehead, as on the close haircut.
  loft(
    headParts.hair.joint,
    1,
    [
      [0, 0.087],
      [0.4, 0.093],
      [0.78, 0.074],
      [1, 0.004],
    ],
    8,
    ([t, w], s, c) => {
      const edge = 1.655 + 0.08 * c;
      return [w * s, edge + (1.799 - edge) * t, 0.018 + w * 1.24 * c];
    },
  );
  loft(
    headParts.locks.joint,
    0,
    [
      [1.485, 0.088, 0.1],
      [1.62, 0.091, 0.094],
      [1.74, 0.066, 0.058],
    ],
    6,
    ([y, w, back], s, c) => [w * s, y, -0.012 + back * (c > 0 ? 0.3 * c : c)],
  );
  // The folded hood is the largest thing that would vanish at this range.
  rings(26, 1, 0, -0.106, pick(hood, 1, 3, 5), 5);
  neckline(pick(collar, 0, 2, 4), 6);
  drums([[-0.02, 0.1], [0.02, 0.1]], 3, 4);
  rings(3, 0, 0, -0.165, pick(backpack, 1, 3, 5), 6, 0.72);
  for (const side of [-1, 1]) {
    rings(4, side, side * 0.088, 0, pick(trouser, 1, 5, 8, 12), 5);
    shoes(side, pick(shoe, 0, 2, 5, 8, 10), 4);
    rings(7, side, side * 0.19, 0, pick(sleeve, 1, 3, 6, 8, 11), 4);
    rings(9, side, side * 0.19, 0, pick(mitten, 0, 2, 5), 4);
  }
  return mergeGeometries(parts);
}
