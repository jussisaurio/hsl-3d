// Where a vehicle will be. A route is a line of points, measured in metres
// from its start. Nobody knows when a light turns green, so a shot is chosen
// by the place its subject will pass, and starts when it is really there.
const measured = new WeakMap();
export function measure(line) {
  let m = measured.get(line);
  if (m) return m;
  m = new Float64Array(line.length);
  for (let i = 1; i < line.length; i++) m[i] = m[i - 1] + Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]);
  measured.set(line, m);
  return m;
}
export function pointAt(line, m, s, out = {}) {
  let a = 0, b = m.length - 1;
  s = Math.min(m[b], Math.max(0, s));
  while (b - a > 1) { const c = (a + b) >> 1; if (m[c] > s) b = c; else a = c; }
  const k = (s - m[a]) / (m[b] - m[a] || 1), dx = line[b][0] - line[a][0], dz = line[b][1] - line[a][1], n = Math.hypot(dx, dz) || 1;
  out.x = line[a][0] + dx * k;
  out.z = line[a][1] + dz * k;
  out.dx = dx / n;
  out.dz = dz / n;
  return out;
}
// The same, with a direction that turns evenly. A route is a chain of straight
// pieces, and a camera on a long arm would jump at every joint.
export function glideAt(line, m, s, reach = 14, out = {}) {
  const { x: ax, z: az } = pointAt(line, m, s - reach, out), { x: bx, z: bz } = pointAt(line, m, s + reach, out), n = Math.hypot(bx - ax, bz - az);
  pointAt(line, m, s, out);
  if (n > 0.1) { out.dx = (bx - ax) / n; out.dz = (bz - az) / n; }
  return out;
}
// Metres along the route, and how far beside it. `hint` keeps a loop apart
// from itself.
export function locate(line, m, v, hint) {
  const a = v.angle * Math.PI / 180, hx = Math.sin(a), hz = -Math.cos(a);
  let best = Infinity, at, off;
  for (let i = 1; i < line.length; i++) {
    const [x, z] = line[i - 1], dx = line[i][0] - x, dz = line[i][1] - z, n = dx * dx + dz * dz;
    if (!n || (hint !== undefined && (m[i] < hint - 60 || m[i - 1] > hint + 400))) continue;
    const k = Math.min(1, Math.max(0, ((v.x - x) * dx + (v.z - z) * dz) / n));
    const d = Math.hypot(v.x - x - dx * k, v.z - z - dz * k);
    const rank = d + (dx * hx + dz * hz < 0 ? 40 : 0);
    if (rank < best) { best = rank; at = m[i - 1] + k * Math.sqrt(n); off = d; }
  }
  return best < 30 ? { at, off } : undefined;
}
// The stops of the line between two of its metres. A vehicle that halts there
// spoils a shot that needs it to pass.
export function stopsBetween(path, m, from, to) {
  const found = [];
  for (const [x, z] of path.stops ?? []) {
    let best = 14, at;
    for (let s = from; s <= to; s += 6) {
      const p = pointAt(path.line, m, s), d = Math.hypot(p.x - x, p.z - z);
      if (d < best) { best = d; at = s; }
    }
    if (at !== undefined) found.push(at);
  }
  return found;
}
// Metres per second to expect over the next hundred metres.
export const pace = { tram: 6.5, bus: 7.5, train: 13, ferry: 4.5 };
export const expected = (v) => Math.max(0.55 * pace[v.mode], 0.5 * pace[v.mode] + 0.5 * (v.speed || 0));
