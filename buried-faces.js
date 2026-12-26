// Which sides of the boxes of the station nobody can see, because they lie wholly inside
// another box or flat against it: { x, y, z, w, h, d, angle, tilt } as station-meshes.js
// makes them. Boxes are convex, so the four corners of a side tell. Returns for each box
// six bits in the order of the sides of Three's BoxGeometry (+x, -x, +y, -y, +z, -z).
const flat = 0.004, slack = 0.001, cell = 4;
// Thinner ones are left out from afar, see broad-first.js, and what they hid would be a hole.
const thick = 0.09;

const framed = ({ x, y, z, w, h, d, angle, tilt }) => {
  const c = Math.cos(angle), s = Math.sin(angle), u = Math.cos(tilt), v = Math.sin(tilt);
  return { at: [x, y, z], half: [w / 2, h / 2, d / 2], axes: [[c * u, v, -s * u], [-c * v, u, s * v], [s, 0, c]] };
};
const inside = ({ at, half, axes }, p) => axes.every((a, k) =>
  Math.abs((p[0] - at[0]) * a[0] + (p[1] - at[1]) * a[1] + (p[2] - at[2]) * a[2]) <= half[k] + slack);

export function buriedFaces(boxes, hiding = boxes) {
  const cells = new Map();
  for (const box of hiding) {
    if (Math.min(box.w, box.h, box.d) < thick) continue;
    const frame = { box, ...framed(box) }, reach = [0, 2].map((k) => frame.axes.reduce((sum, a, i) => sum + Math.abs(a[k]) * frame.half[i], 0) + 0.01);
    for (let i = Math.floor((box.x - reach[0]) / cell); i <= (box.x + reach[0]) / cell; i++)
      for (let j = Math.floor((box.z - reach[1]) / cell); j <= (box.z + reach[1]) / cell; j++) {
        const key = i * 65536 + j;
        if (cells.has(key)) cells.get(key).push(frame); else cells.set(key, [frame]);
      }
  }
  return boxes.map((box) => {
    const { at, half, axes } = framed(box);
    let bits = 0;
    for (let side = 0; side < 6; side++) {
      const k = side >> 1, i = (k + 1) % 3, j = (k + 2) % 3, sign = side % 2 ? -1 : 1;
      const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => at.map((v, n) =>
        v + sign * (half[k] + flat) * axes[k][n] + a * half[i] * axes[i][n] + b * half[j] * axes[j][n]));
      const near = cells.get(Math.floor(corners[0][0] / cell) * 65536 + Math.floor(corners[0][2] / cell));
      if (near?.some((other) => other.box !== box && corners.every((p) => inside(other, p)))) bits |= 1 << side;
    }
    return bits;
  });
}
