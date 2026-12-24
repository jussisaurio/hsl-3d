import { curtainCode, curtainColumns, curtainRows, hairLean, hairlineAt, headParts as parts, meridians } from "./domain/head-parts.js";
import { around, ear, normalAt } from "./domain/face-shape.js";
import * as T from "three";

// Heights in millimetres at which the head is cut. They crowd around the
// nose, the mouth and the eyes, and so do the angles.
const heights = [
  1450, 1530, 1549, 1558, 1567, 1580, 1593, 1604, 1612, 1620, 1626, 1631, 1638,
  1648, 1657, 1666, 1675, 1684, 1697, 1715, 1738, 1760, 1776, 1786, 1790,
];
const angles = [
  ...meridians,
  ...meridians
    .slice(1, -1)
    .reverse()
    .map((v) => 360 - v),
];

const radians = angles.map((a) => (a * Math.PI) / 180);
const profile = heights.map((y) => radians.map((a) => around(y, a)));
const normals = heights.map((y) => radians.map((a) => (y > 1789 ? [0, 1, 0] : normalAt(y, a))));
// Match creases and eyelids to the same faceted geometry as the face.
function surface(x, y) {
  const i = profile.findIndex((row) => row[0][1] >= y);
  function sample(row) {
    const j = row.findIndex((v) => v[0] >= Math.abs(x));
    if (!j) return row[0][2];
    const [u, , a] = row[j - 1],
      [v, , b] = row[j];
    return a + ((b - a) * (Math.abs(x) - u)) / (v - u);
  }
  const prev = profile[i - 1],
    next = profile[i];
  return (
    sample(prev) +
    ((sample(next) - sample(prev)) * (y - prev[0][1])) /
      (next[0][1] - prev[0][1])
  );
}

// Normals of a closed shell without its first row. That row turns back under
// the skin and would tip the edge of the hair towards the ground.
function outward(rows) {
  const at = (i, j) => rows[i][(j + rows[i].length) % rows[i].length];
  const u = new T.Vector3(), v = new T.Vector3();
  return rows.map((row, k) => row.map((_, j) => {
    const i = Math.max(1, k), up = Math.min(rows.length - 1, i + 1), down = Math.max(1, i - 1);
    u.set(...at(i, j + 1)).sub(v.set(...at(i, j - 1)));
    v.set(...at(up, j)).sub(new T.Vector3(...at(down, j)));
    return u.cross(v).normalize().toArray();
  }));
}

export function head({ add, indexed = false, comb = 0 }) {
  function patch(kind, rows, loop = false, facing) {
    const g = new T.BufferGeometry(),
      indices = [];
    const count = rows[0].length;
    for (let i = 1; i < rows.length; i++)
      for (let j = 0; j < count - (loop ? 0 : 1); j++) {
        const a = i * count + j,
          b = i * count + ((j + 1) % count);
        indices.push(a - count, b - count, a, a, b - count, b);
      }
    // Close the scalp and hair crown so top-down cameras see no pinhole.
    if (kind.cap) {
      const top = (rows.length - 1) * count;
      for (let i = 1; i < count - 1; i++)
        indices.push(top, top + i, top + i + 1);
    }
    g.setAttribute(
      "position",
      new T.Float32BufferAttribute(
        rows.flat().flatMap(([x, y, z]) => [x * 0.001, y * 0.001, z * 0.001]),
        3,
      ),
    );
    g.setIndex(indices);
    if (facing) g.setAttribute("normal", new T.Float32BufferAttribute(facing.flat(2), 3));
    else g.computeVertexNormals();
    add(indexed ? g : g.toNonIndexed(), 0, 0, 0, kind,
      rows.flatMap((row, i) => row.map((point) => point[3] ?? i / (rows.length - 1))));
  }
  patch(parts.scalp, profile, true, normals);
  function strip(kind, points, lift = 2) {
    const row = (t) =>
      points.map(([x, y, h]) => [x, y + t * h, surface(x, y + t * h) + lift]);
    patch(kind, [row(-1), row(1)]);
  }
  for (const s of [-1, 1]) {
    patch(parts.ear, ear().map((row) => (s > 0 ? row.toReversed() : row).map(([x, y, z, open]) => [s * x, y, z, open])), true);
    const side = (pts) =>
      s > 0 ? pts : pts.map(([x, y, h]) => [-x, y, h]).reverse();
    strip(
      parts.eye,
      side([
        [17, 1664, 0.5],
        [25, 1665, 3],
        [32, 1665, 3.8],
        [39, 1665, 3],
        [47, 1666, 0.4],
      ]),
    );
    strip(
      parts.shadow,
      side([
        [26, 1665, 1.4],
        [29, 1665, 3.9],
        [35, 1665, 3.9],
        [38, 1665, 1.4],
      ]),
      3.7,
    );
    strip(
      parts.brow,
      side([
        [16, 1679, 1.5],
        [26, 1682, 2.4],
        [39, 1683, 2.1],
        [50, 1680, 1.1],
        [54, 1676, 0.4],
      ]),
      2.6,
    );
    strip(
      parts.shadow,
      side([
        [6, 1627, 0.5],
        [10, 1627, 1.5],
        [14, 1627, 0.6],
      ]),
      2.2,
    );
  }
  strip(parts.lip, [
    [-24, 1604, 0.5],
    [-14, 1603, 3],
    [-5, 1603, 4],
    [0, 1602, 3],
    [5, 1603, 4],
    [14, 1603, 3],
    [24, 1604, 0.5],
  ]);
  strip(
    parts.shadow,
    [
      [-22, 1604, 0.3],
      [0, 1602, 0.88],
      [22, 1604, 0.3],
    ],
    3.3,
  );
  // The driver keeps the lower fringe that the windscreen bake has.
  const edge = angles.map((a) => {
    const c = Math.cos((a * Math.PI) / 180);
    return (
      1594 +
      114 * Math.max(0, Math.min(1, c + 0.47)) +
      (c > 0.56 ? 7 * Math.sin((a * Math.PI) / 60) : 0)
    );
  });
  // A place in the hair by its share of the way to the crown and its angle in
  // degrees. The hair lies on the skin at the hairline and rises slowly.
  function strandAt(t, angle, thick = 0) {
    const low = hairlineAt(angle);
    const y = low + t * (1797 - low) + (1 - t) * 3.1 * Math.sin(angle * 1.17);
    const [x, , z] = around(Math.min(1789, y - 7), (angle * Math.PI) / 180), out = Math.hypot(x, z - 20) || 1;
    const r = t === 1 ? 0.06 : 1.004 + 0.036 * T.MathUtils.smoothstep(t, 0, 0.5) + 0.03 * t + thick / out;
    return [x * r, y + thick * t * t, 20 + (z - 20) * r];
  }
  const steps = [0, 0.06, 0.22, 0.43, 0.62, 0.76, 0.86, 0.92, 0.963, 1];
  const hair = indexed
    // The last number is the distance from the hairline in decimetres.
    ? steps.map((t) => angles.map((a) => {
      const point = strandAt(t, a);
      return [...point, t === 1 ? 1 : Math.min(1, (t * (1797 - point[1]) * hairLean(a)) / (1 - t) / 100)];
    }))
    : steps.map((t) =>
      angles.map((a, i) => {
        const y =
          edge[i] + t * (1797 - edge[i]) + (1 - t) * 3.1 * Math.sin(a * 1.17);
        const j = heights.findIndex((height) => height >= Math.min(1789, y - 7));
        const last = profile[j - 1][i],
          next = profile[j][i];
        const f = (Math.min(1789, y - 7) - last[1]) / (next[1] - last[1]);
        const r =
          t === 1
            ? 0.06
            : t === 0
              ? 1.013
              : 1.101 + 0.035 * Math.sin(a * 0.12 + t);
        return [
          (last[0] + f * (next[0] - last[0])) * r,
          y,
          20 + (last[2] + f * (next[2] - last[2]) - 20) * r,
        ];
      }),
  );
  // Return the roots under the scalp to avoid a floating cap along
  // the temples and along the raised hairline of the older styles.
  hair.unshift(
    hair[0].map(([x, y, z]) => [0.88 * x, y - 1, 20 + 0.85 * (z - 20), ...(indexed ? [-0.1] : [])]),
  );
  // At windscreen distance, insert extra meridians over the forehead
  // only. Keep the inner return buried under the skin as locks sweep
  // asymmetrically away from a parting. comb selects the direction.
  if (comb) {
    for (let j = 0; j < hair.length; j++) {
      const row = hair[j],
        refined = [];
      for (let i = 0; i < row.length; i++) {
        const a = row[i],
          b = row[(i + 1) % row.length];
        const steps = angles[i] < 44 || angles[i] >= 316 ? 2 : 1;
        for (let k = 0; k < steps; k++) {
          const [x, y, z] = a.map((v, l) => v + ((b[l] - v) * k) / steps);
          const front = T.MathUtils.smoothstep(z, 24, 103);
          const crown = T.MathUtils.smoothstep(y, 1710, 1797);
          const part = x * comb - 32 + 17 * crown;
          const ridge = Math.sin(0.44 * part + 2.7 * crown);
          const lift = front * (1 - crown) * T.MathUtils.smoothstep(j, 0, 2);
          const sweep = front * Math.sin(crown * Math.PI);
          const root = front * (1 - T.MathUtils.smoothstep(j, 1, 5));
          refined.push([
            x - comb * 9 * sweep,
            y +
              root * (8 + 3 * ridge + 6 * Math.cos(x * 0.063)) +
              (part < 0 ? 9 : 2) * sweep +
              2 * ridge * front * crown,
            z +
              lift * (3 * ridge - 6 * Math.exp(-((part / 6) ** 2))) +
              3 * sweep,
          ]);
        }
      }
      hair[j] = refined;
    }
  }
  patch(parts.hair, hair, true, indexed && outward(hair));
  // One mesh, two haircuts. At rest these are two thin layers of strands over
  // the hair of the crown, for short and for tied hair. For loose hair the
  // shader hangs the same grid down the back and the sides, from curtainShape.
  // The side slot numbers row, column and sheet, see curtainCode.
  if (indexed) {
    const sheet = (layer, thick) => curtainRows.map((t, j) =>
      Array.from({ length: curtainColumns }, (_, c) =>
        [...strandAt(t, c * 18, thick * T.MathUtils.smoothstep(t, 0, 0.2)), curtainCode(layer, j, c)]));
    const outer = sheet(0, 2.4), inner = sheet(1, 4.8), last = curtainColumns - 1;
    patch(parts.locks, outer);
    patch(parts.locks, inner);
    // Ends and sides of the curtain. Short hair has no use for them.
    const code = (points, layer, at) => points.map((point, k) => [...point.slice(0, 3), curtainCode(layer, ...at(k))]);
    patch(parts.locks, [code(inner[0], 3, (c) => [0, c]), code(outer[0], 2, (c) => [0, c])]);
    for (const side of [0, last]) {
      const [a, b] = [[inner, 3], [outer, 2]].map(([rows, layer]) => code(rows.map((row) => row[side]), layer, (j) => [j, side]));
      patch(parts.locks, side ? [a, b] : [b, a]);
    }
    // A tied tail. The shader gathers it into a bun or a bobble on a hat.
    patch(
      parts.tail,
      [
        [1492, 1, -118],
        [1503, 12, -118],
        [1548, 25, -123],
        [1606, 32, -129],
        [1662, 33, -128],
        [1706, 27, -116],
        [1730, 19, -98],
        [1738, 1, -88],
      ].map(([y, r, z]) =>
        Array.from({ length: 9 }, (_, i) => {
          const a = (i * Math.PI * 2) / 9;
          return [r * Math.sin(a), y + r * 0.2 * Math.cos(a), z + r * Math.cos(a)];
        }),
      ),
      true,
    );
    // Slim rounded frames just in front of the bridge and brows.
    for (const s of [-1, 1]) {
      const rim = [];
      for (let i = 0; i < 16; i++) {
        const angle = (2 * Math.PI * i) / 16;
        const shape = (v) => Math.sign(v) * Math.pow(Math.abs(v), 0.74);
        const x = 0.036 + 0.026 * shape(Math.cos(angle));
        rim.push(
          new T.Vector3(
            s * x,
            1.664 + 0.018 * shape(Math.sin(angle)),
            0.129 - 0.015 * (x / 0.062) ** 2,
          ),
        );
      }
      const curve = new T.CatmullRomCurve3(rim, true);
      add(new T.TubeGeometry(curve, 16, 0.0017, 3, true), 0, 0, 0, parts.glasses);
      add(
        new T.TubeGeometry(
          new T.CatmullRomCurve3([
            new T.Vector3(0.061 * s, 1.671, 0.114),
            new T.Vector3(0.075 * s, 1.672, 0.102),
            new T.Vector3(0.084 * s, 1.677, 0.026),
            new T.Vector3(0.082 * s, 1.667, -0.01),
          ]),
          4,
          0.002,
          3,
        ),
        0,
        0,
        0,
        parts.glasses,
      );
    }
    add(
      new T.TubeGeometry(
        new T.CatmullRomCurve3([
          new T.Vector3(-0.011, 1.67, 0.128),
          new T.Vector3(0, 1.674, 0.131),
          new T.Vector3(0.011, 1.67, 0.128),
        ]),
        3,
        0.002,
        3,
      ),
      0,
      0,
      0,
      parts.glasses,
    );
  }
  // Turned wool cuff. The vertex shader tucks it away for other styles.
  patch(
    parts.cuff,
    [
      [1684, 87, -94, 126],
      [1687, 92, -98, 131],
      [1714, 92, -99, 130],
      [1718, 84, -90, 122],
    ].map(([y, w, back, front]) => radians.map((a) => {
      const c = Math.cos(a);
      return [Math.sin(a) * w, y, (front + back) / 2 + ((front - back) / 2) * (c > 0 ? c ** 0.75 : c)];
    })),
    true,
  );
}
