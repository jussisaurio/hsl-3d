// Where the lanes of other tours cross a tour on the same level. A driver
// enters such a stretch only if there is room for the car behind it.
const cellSize = 24;
const aside = 3; // Half a car's width on each side of the other lane, and a margin.
const pocket = 9; // Two stretches closer than this leave no place to wait between them.
const longest = 45;

// `tours` are closed lines of [x, z] with `level(metres)`, `boxes` are convex
// areas that stay clear as well. Gives [from, until] in whole metres along each
// tour. A stretch over the point where a tour closes has its end beyond the length.
export function laneCrossings(tours, boxes = []) {
  const cells = new Map(), hits = tours.map(() => []), lengths = [];
  tours.forEach(({ line, level }, tour) => {
    const whole = lengths[tour] = line.reduce((sum, p, i) => sum + Math.hypot(line[(i + 1) % line.length][0] - p[0], line[(i + 1) % line.length][1] - p[1]), 0);
    let at = 0;
    line.forEach((p, i) => {
      const q = line[(i + 1) % line.length], length = Math.hypot(q[0] - p[0], q[1] - p[1]);
      if (length < 0.01) return;
      const piece = { tour, whole, p, d: [(q[0] - p[0]) / length, (q[1] - p[1]) / length], length, at, level: level(at + length / 2) };
      at += length;
      for (const box of boxes) {
        const part = level(piece.at) ? null : within(piece, box);
        if (part) hits[tour].push([piece.at + part[0], piece.at + part[1]]);
      }
      const [x0, x1] = [Math.min(p[0], q[0]), Math.max(p[0], q[0])].map((v) => Math.floor(v / cellSize));
      const [z0, z1] = [Math.min(p[1], q[1]), Math.max(p[1], q[1])].map((v) => Math.floor(v / cellSize));
      const met = new Set();
      for (let x = x0; x <= x1; x++) for (let z = z0; z <= z1; z++) {
        const key = x + "," + z;
        if (!cells.has(key)) cells.set(key, []);
        for (const other of cells.get(key)) if (!met.has(other)) { met.add(other); cross(piece, other, hits); }
        cells.get(key).push(piece);
      }
    });
  });
  return hits.map((list, tour) => merge(list.sort((a, b) => a[0] - b[0]), lengths[tour]));
}
// The part of a straight piece that lies in a convex area.
function within({ p, d, length }, box) {
  let from = 0, until = length;
  const side = Math.sign(box.reduce((sum, [x, z], i) => sum + x * box[(i + 1) % box.length][1] - z * box[(i + 1) % box.length][0], 0));
  for (let i = 0; i < box.length; i++) {
    const [x, z] = box[i], [u, v] = box[(i + 1) % box.length];
    const inside = side * ((u - x) * (p[1] - z) - (v - z) * (p[0] - x)), change = side * ((u - x) * d[1] - (v - z) * d[0]);
    if (Math.abs(change) < 1e-9) { if (inside < 0) return null; } else if (change > 0) from = Math.max(from, -inside / change);
    else until = Math.min(until, -inside / change);
  }
  return until > from ? [from, until] : null;
}
function cross(a, b, hits) {
  const turn = a.d[0] * b.d[1] - a.d[1] * b.d[0];
  // Lanes that merge or run side by side are no crossing.
  if (Math.abs(turn) < 0.5 || a.level !== b.level) return;
  const x = b.p[0] - a.p[0], z = b.p[1] - a.p[1];
  const u = (x * b.d[1] - z * b.d[0]) / turn, v = (x * a.d[1] - z * a.d[0]) / turn;
  if (u < 0 || v < 0 || u > a.length || v > b.length) return;
  // Nor is the corner of a tour a crossing with itself.
  const between = Math.abs(a.at + u - b.at - v);
  if (a.tour === b.tour && Math.min(between, a.whole - between) < 20) return;
  const half = aside / Math.abs(turn);
  hits[a.tour].push([a.at + u - half, a.at + u + half]);
  hits[b.tour].push([b.at + v - half, b.at + v + half]);
}
function merge(list, length) {
  const out = [];
  for (const [from, until] of list) {
    const last = out.at(-1);
    if (last && joins(last, from, until)) last[1] = Math.max(last[1], until);
    else out.push([from, until]);
  }
  // A tour has no beginning on the street: what lies before and behind the
  // point where it closes is one stretch as well.
  if (out.length > 1 && joins(out.at(-1), out[0][0] + length, out[0][1] + length)) out.at(-1)[1] = out.shift()[1] + length;
  return out.map(([from, until]) => [Math.max(0, Math.round(from)), Math.round(until)]);
}
const joins = (last, from, until) => from - last[1] < pocket && until - last[0] < longest;
