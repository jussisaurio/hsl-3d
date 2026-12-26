// Fewer triangles for a model seen from far away, over the corners that it has. Corners
// move onto a neighbour, the cheapest first, as long as the surface stays within so
// many metres of where it was. A corner only takes the place of another if a corner with the
// same finish, about the same direction and about the same baked light stands there.
// So a flat wall that is cut up for its light becomes as few pieces as its light allows.
// Whoever goes stays known to the triangle that it lies in: `shows(point, corners, shares)`
// is asked with every further step whether the mix of the three corners still looks like it.
//
// `list` holds three corners for each triangle, `position` three numbers for each corner.
// `same(a, b)` says whether corner b may stand for a, `same(a, b, true)` only whether
// they have one finish, and `apartIn(a, b)` how far their pictures are from each other.
// Returns one list for each of `levels`, metres that rise.
export function joinEdges(position, list, same, apartIn, levels, shows = () => true) {
  // Corners of one place.
  const names = new Map(), place = new Int32Array(position.length / 3).fill(-1), corners = [];
  for (const c of list) if (place[c] < 0) {
    const key = position[c * 3] + "," + position[c * 3 + 1] + "," + position[c * 3 + 2];
    let p = names.get(key);
    if (p === undefined) { names.set(key, p = corners.length); corners.push([]); }
    place[c] = p;
    corners[p].push(c);
  }
  const n = corners.length, m = list.length / 3, at = Uint32Array.from(list), alive = new Uint8Array(m).fill(1), around = Array.from({ length: n }, () => []);
  const X = new Float64Array(n * 3), Q = new Float64Array(n * 10), planes = Array.from({ length: n }, () => []);
  corners.forEach(([c], p) => { for (let k = 0; k < 3; k++) X[p * 3 + k] = position[c * 3 + k]; });
  const cross = (a, b, c, out) => {
    const ux = X[b * 3] - X[a * 3], uy = X[b * 3 + 1] - X[a * 3 + 1], uz = X[b * 3 + 2] - X[a * 3 + 2], wx = X[c * 3] - X[a * 3], wy = X[c * 3 + 1] - X[a * 3 + 1], wz = X[c * 3 + 2] - X[a * 3 + 2];
    out[0] = uy * wz - uz * wy; out[1] = uz * wx - ux * wz; out[2] = ux * wy - uy * wx;
    return Math.hypot(out[0], out[1], out[2]);
  };
  const apart = (p, q) => Math.hypot(X[p * 3] - X[q * 3], X[p * 3 + 1] - X[q * 3 + 1], X[p * 3 + 2] - X[q * 3 + 2]);
  const plane = (p, x, y, z) => {
    const d = -(x * X[p * 3] + y * X[p * 3 + 1] + z * X[p * 3 + 2]), o = p * 10;
    // Each plane once for a place, or a finely cut wall would weigh more than a plain one.
    if (planes[p].some((q) => Math.abs(q[0] * x + q[1] * y + q[2] * z) > .9998)) return;
    planes[p].push([x, y, z]);
    [x * x, x * y, x * z, x * d, y * y, y * z, y * d, z * z, z * d, d * d].forEach((v, k) => { Q[o + k] += v; });
  };
  const a = new Float64Array(3), b = new Float64Array(3), edges = new Map();
  for (let t = 0; t < m; t++) {
    const p = [place[at[t * 3]], place[at[t * 3 + 1]], place[at[t * 3 + 2]]], size = cross(...p, a);
    if (!(size > 1e-9)) { alive[t] = 0; continue; }
    const [x, y, z] = [a[0] / size, a[1] / size, a[2] / size];
    for (let k = 0; k < 3; k++) {
      around[p[k]].push(t);
      plane(p[k], x, y, z);
      const q = p[(k + 1) % 3], key = Math.min(p[k], q) * n + Math.max(p[k], q);
      if (edges.has(key)) edges.get(key).push([t, k, x, y, z]); else edges.set(key, [[t, k, x, y, z]]);
    }
  }
  // An open edge, or one between two finishes, holds its line.
  for (const sides of edges.values()) {
    const [[t, k, x, y, z]] = sides, c = at[t * 3 + k];
    if (sides.length > 1 && sides.every(([o, j]) => same(c, at[o * 3 + j], true) || same(c, at[o * 3 + (j + 1) % 3], true))) continue;
    const p = place[c], q = place[at[t * 3 + (k + 1) % 3]], l = apart(p, q);
    const ex = (X[q * 3] - X[p * 3]) / l, ey = (X[q * 3 + 1] - X[p * 3 + 1]) / l, ez = (X[q * 3 + 2] - X[p * 3 + 2]) / l;
    for (const r of [p, q]) plane(r, ey * z - ez * y, ez * x - ex * z, ex * y - ey * x);
  }
  const cost = (p, q) => {
    const x = X[q * 3], y = X[q * 3 + 1], z = X[q * 3 + 2], o = p * 10;
    return Math.max(0, Q[o] * x * x + 2 * Q[o + 1] * x * y + 2 * Q[o + 2] * x * z + 2 * Q[o + 3] * x + Q[o + 4] * y * y + 2 * Q[o + 5] * y * z + 2 * Q[o + 6] * y + Q[o + 7] * z * z + 2 * Q[o + 8] * z + Q[o + 9]);
  };
  const stands = (c, q) => {
    let best = -1, least = Infinity;
    for (const o of corners[q]) if (same(c, o) && apartIn(c, o) < least) { best = o; least = apartIn(c, o); }
    return best;
  };
  const thin = .25 * levels[0];
  // The corners that are gone, by the triangle in which they lie.
  const held = Array.from({ length: m }, () => null), shares = [0, 0, 0];
  let current = levels[0], moves = [];
  // Shares of the three corners at the point of the triangle nearest to corner c, and how far that is.
  function nearest(c, p, q, r) {
    const ax = X[p * 3], ay = X[p * 3 + 1], az = X[p * 3 + 2], ux = X[q * 3] - ax, uy = X[q * 3 + 1] - ay, uz = X[q * 3 + 2] - az, vx = X[r * 3] - ax, vy = X[r * 3 + 1] - ay, vz = X[r * 3 + 2] - az;
    const wx = position[c * 3] - ax, wy = position[c * 3 + 1] - ay, wz = position[c * 3 + 2] - az, uu = ux * ux + uy * uy + uz * uz, uv = ux * vx + uy * vy + uz * vz, vv = vx * vx + vy * vy + vz * vz;
    const wu = wx * ux + wy * uy + wz * uz, wv = wx * vx + wy * vy + wz * vz, d = uu * vv - uv * uv || 1e-12;
    // Near enough beside an edge: cut to the triangle and made whole again.
    const j = Math.max(0, (vv * wu - uv * wv) / d), k = Math.max(0, (uu * wv - uv * wu) / d), i = Math.max(0, 1 - (vv * wu - uv * wv + uu * wv - uv * wu) / d), sum = i + j + k;
    shares[0] = i / sum; shares[1] = j / sum; shares[2] = k / sum;
    return Math.hypot(ux * shares[1] + vx * shares[2] - wx, uy * shares[1] + vy * shares[2] - wy, uz * shares[1] + vz * shares[2] - wz);
  }
  // Whether p may move onto q: every triangle that stays finds its corner there and keeps
  // its side, and all that was given up around still shows. `moves` then says where that lies.
  function fits(p, q) {
    const next = [], points = corners[p].filter((c) => around[p].some((t) => alive[t] && (at[t * 3] === c || at[t * 3 + 1] === c || at[t * 3 + 2] === c)));
    for (const t of around[p]) {
      if (!alive[t]) continue;
      if (held[t]) points.push(...held[t]);
      let k = -1, holds = false;
      const f = [0, 1, 2].map((i) => { const r = place[at[t * 3 + i]]; if (r === p) k = i; if (r === q) holds = true; return r; });
      if (holds) continue;
      const to = stands(at[t * 3 + k], q);
      if (to < 0) return false;
      const l = cross(f[0], f[1], f[2], a);
      f[k] = q;
      const s = cross(f[0], f[1], f[2], b), long = Math.max(apart(f[0], f[1]), apart(f[1], f[2]), apart(f[2], f[0]));
      if (s >= thin * long && a[0] * b[0] + a[1] * b[1] + a[2] * b[2] < .5 * l * s) return false;
      next.push({ t, f, long, corners: [0, 1, 2].map((i) => i === k ? to : at[t * 3 + i]) });
    }
    moves = [];
    for (const c of points) {
      let best = null, least = Infinity;
      for (const one of next) {
        if (!same(c, one.corners[0], true)) continue;
        const d = nearest(c, ...one.f);
        if (d < least) { least = d; best = one; }
      }
      if (!best) continue;
      nearest(c, ...best.f);
      // In a triangle of about a step nobody sees how it is shaded.
      if (best.long > 2 * current && !shows(c, best.corners, shares)) return false;
      moves.push([best.t, c]);
    }
    return true;
  }
  const heap = [], stamp = new Uint32Array(n);
  const swap = (i, k) => { const v = heap[i]; heap[i] = heap[k]; heap[k] = v; };
  const push = (e) => { let i = heap.push(e) - 1; while (i && heap[i][0] < heap[i - 1 >> 1][0]) { swap(i, i - 1 >> 1); i = i - 1 >> 1; } };
  const pop = () => {
    const top = heap[0], last = heap.pop();
    if (heap.length) for (let i = heap[0] = last, k = i = 0; (k = 2 * i + 1) < heap.length; i = k) { if (k + 1 < heap.length && heap[k + 1][0] < heap[k][0]) k++; if (heap[k][0] >= heap[i][0]) break; swap(i, k); }
    return top;
  };
  const offer = (p) => {
    const tried = new Set([p]), found = [];
    for (const t of around[p]) if (alive[t]) for (let k = 0; k < 3; k++) {
      const q = place[at[t * 3 + k]];
      if (tried.has(q)) continue;
      tried.add(q);
      const c = cost(p, q) + 1e-7 * apart(p, q);
      if (c < current ** 2) found.push([c, q]);
    }
    found.sort((x, y) => x[0] - y[0]);
    for (const [c, q] of found) if (fits(p, q)) return push([c, p, q, stamp[p], moves]);
  };
  for (let p = 0; p < n; p++) offer(p);
  const out = [];
  const keep = (level) => {
    const left = [], seen = new Set();
    for (let t = 0; t < m; t++) {
      if (!alive[t]) continue;
      const c = [at[t * 3], at[t * 3 + 1], at[t * 3 + 2]], [p, q, r] = c.map((v) => place[v]), key = c.slice().sort((x, y) => x - y).join();
      // What is thinner than a quarter of a step nobody sees.
      if (cross(p, q, r, a) < .25 * level * Math.max(apart(p, q), apart(q, r), apart(r, p)) || seen.has(key)) continue;
      seen.add(key);
      left.push(...c);
    }
    out.push(left);
  };
  for (const level of levels) {
    current = level;
    if (level !== levels[0]) for (let p = 0; p < n; p++) { stamp[p]++; if (around[p].length) offer(p); }
    join();
    keep(level);
  }
  return out;
  function join() {
    while (heap.length) {
      const [, p, q, s, gone] = pop();
      if (s !== stamp[p]) continue;
      for (const t of around[p]) held[t] = null;
      for (const [t, c] of gone) (held[t] ??= []).push(c);
      const touched = new Set([q]);
      for (const t of around[p]) {
        if (!alive[t]) continue;
        let k = -1;
        for (let i = 0; i < 3; i++) { const r = place[at[t * 3 + i]]; if (r === p) k = i; else { touched.add(r); if (r === q) alive[t] = 0; } }
        if (!alive[t]) continue;
        at[t * 3 + k] = stands(at[t * 3 + k], q);
        around[q].push(t);
      }
      around[p] = [];
      stamp[p]++;
      for (let k = 0; k < 10; k++) Q[q * 10 + k] += Q[p * 10 + k];
      for (const r of touched) { around[r] = around[r].filter((t) => alive[t]); stamp[r]++; }
      for (const r of touched) if (around[r].length) offer(r);
    }
  }
}
