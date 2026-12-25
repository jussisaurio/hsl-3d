// Finds triangles that lie on each other in one plane. Where two are drawn, the card
// picks one or the other from pixel to pixel and from picture to picture: they flicker.
// Takes a list of { p: [three corners], id }, gives the pairs with their common area.
const minus = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a.reduce((sum, v, i) => sum + v * b[i], 0);
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
function common(a, b, n) {
  const size = n.map(Math.abs), k = size.indexOf(Math.max(...size)), flat = (p) => [p[(k + 1) % 3], p[(k + 2) % 3]], B = b.map(flat);
  const turn = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]), sign = Math.sign(turn(...B));
  let shape = a.map(flat);
  for (let i = 0; i < 3; i++) {
    const side = (r) => sign * turn(B[i], B[(i + 1) % 3], r), next = [];
    shape.forEach((u, j) => {
      const v = shape[(j + 1) % shape.length], d = side(u), e = side(v);
      if (d >= 0) next.push(u);
      if (d * e < 0) next.push(u.map((x, m) => x + (v[m] - x) * d / (d - e)));
    });
    shape = next;
  }
  return Math.abs(shape.reduce((sum, u, j) => { const v = shape[(j + 1) % shape.length]; return sum + u[0] * v[1] - u[1] * v[0]; }, 0)) / 2 / size[k];
}
// `gap` metres apart still counts as one place, `least` square metres are worth a word.
export function sharedSurfaces(triangles, { gap = 0.005, least = 0.002 } = {}) {
  const all = [], found = [];
  for (const { p, id } of triangles) {
    const n = cross(minus(p[1], p[0]), minus(p[2], p[0])), l = Math.hypot(...n);
    if (l < 2e-5) continue;
    all.push({ p, id, n: n.map((v) => v / l), lo: [0, 1, 2].map((k) => Math.min(...p.map((c) => c[k])) - gap / 2), hi: [0, 1, 2].map((k) => Math.max(...p.map((c) => c[k])) + gap / 2) });
  }
  all.sort((a, b) => a.lo[0] - b.lo[0]);
  all.forEach((a, i) => {
    for (let j = i + 1; j < all.length && all[j].lo[0] <= a.hi[0]; j++) {
      const b = all[j];
      if (b.lo[1] > a.hi[1] || b.hi[1] < a.lo[1] || b.lo[2] > a.hi[2] || b.hi[2] < a.lo[2]) continue;
      const facing = dot(a.n, b.n);
      if (Math.abs(facing) < 0.9995 || b.p.some((c) => Math.abs(dot(minus(c, a.p[0]), a.n)) > gap)) continue;
      const area = common(a.p, b.p, a.n);
      if (area > least) found.push({ ids: [a.id, b.id], area, alike: facing > 0, up: a.n[1], at: [0, 1, 2].map((k) => (Math.max(a.lo[k], b.lo[k]) + Math.min(a.hi[k], b.hi[k])) / 2) });
    }
  });
  return found;
}
