// Finds faces that lie in one plane over each other. Which of them a pixel shows is
// chance and changes with the view, so they flicker while the camera turns. Both have to
// look the same way: the back of a face is never drawn.

// What two flat triangles share, in square metres. Corners are [x, y] in their plane.
function common(a, b) {
  const turn = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]);
  if (turn(...b) < 0) b = [b[0], b[2], b[1]];
  let left = a;
  for (let k = 0; k < 3 && left.length; k++) {
    const p = b[k], q = b[(k + 1) % 3], next = [];
    left.forEach((at, i) => {
      const to = left[(i + 1) % left.length], s = turn(p, q, at), e = turn(p, q, to);
      if (s >= 0) next.push(at);
      if (s * e < 0) next.push([at[0] + (to[0] - at[0]) * s / (s - e), at[1] + (to[1] - at[1]) * s / (s - e)]);
    });
    left = next;
  }
  let sum = 0;
  left.forEach(([x, y], i) => { const [u, v] = left[(i + 1) % left.length]; sum += x * v - u * y; });
  return Math.abs(sum) / 2;
}

// position: three numbers a corner, index: three corners a triangle, lookOf: what a triangle
// is painted with. Gives the area of each pair of looks, with the middle of its largest piece.
// Faces of the same look are left out: they show the same whichever is in front.
export function facesInOnePlane({ position: v, index, lookOf }, near = 0.02) {
  const drawers = new Map(), pairs = new Map(), step = 4;
  for (let t = 0; t < index.length / 3; t++) {
    const p = [0, 1, 2].map((k) => [...v.subarray(index[t * 3 + k] * 3, index[t * 3 + k] * 3 + 3)]);
    const [u, w] = [1, 2].map((k) => p[k].map((x, i) => x - p[0][i]));
    let n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
    const l = Math.hypot(...n);
    if (l < 1e-3) continue;
    n = n.map((x) => x / l);
    const main = n.findIndex((x) => Math.abs(x) > .57), off = n.reduce((sum, x, i) => sum + x * p[0][i], 0), flat = p.map((q) => q.filter((_, i) => i !== main));
    const box = [0, 1].flatMap((i) => [Math.min(...flat.map((q) => q[i])), Math.max(...flat.map((q) => q[i]))]);
    const one = { t, look: lookOf(t), n, main, off, flat, box, p }, met = new Set();
    // Drawers of a plane and of squares in it. Look next door as well, faces near a border have neighbours there.
    const keys = (margin) => {
      const list = [], round = (x, size, m) => [...new Set([Math.floor((x - m) / size), Math.floor((x + m) / size)])];
      for (const o of round(off, .25, margin)) for (let x = Math.floor(box[0] / step); x <= Math.floor(box[1] / step); x++) for (let y = Math.floor(box[2] / step); y <= Math.floor(box[3] / step); y++) list.push((n[main] < 0 ? main : main + 3) + "," + o + "," + x + "," + y);
      return list;
    };
    for (const key of keys(near)) for (const other of drawers.get(key) ?? []) {
      if (met.has(other) || other.look === one.look) continue;
      met.add(other);
      if (one.box[0] >= other.box[1] || one.box[1] <= other.box[0] || one.box[2] >= other.box[3] || one.box[3] <= other.box[2]) continue;
      if (one.n.reduce((sum, x, i) => sum + x * other.n[i], 0) < .9999) continue;
      const away = (q) => Math.abs(other.n.reduce((sum, x, i) => sum + x * q[i], 0) - other.off);
      if (p.some((q) => away(q) > near)) continue;
      const area = common(flat, other.flat) / Math.abs(n[main]);
      if (area < 1e-4) continue;
      const name = [one.look, other.look].sort().join(" and "), pair = pairs.get(name) ?? { looks: name, area: 0, largest: 0 };
      pairs.set(name, pair);
      pair.area += area;
      if (area > pair.largest) Object.assign(pair, { largest: area, normal: one.n.map((x) => +x.toFixed(2)), at: [0, 1, 2].map((i) => +((p[0][i] + p[1][i] + p[2][i]) / 3).toFixed(2)) });
    }
    for (const key of keys(0)) if (drawers.has(key)) drawers.get(key).push(one); else drawers.set(key, [one]);
  }
  return [...pairs.values()].sort((a, b) => b.area - a.area);
}
