// Surfaces of a room indoors as triangles with a place in a light map. No Three
// here, so that the light can be baked from the same surfaces and a test can
// measure them.

// Each surface has a small rectangle of its own in the light map. Its corners
// lie on the middles of texels, so that no neighbour shines in.
export const lightWidth = 1024;
// `texel` says how many metres one of them covers, for each finish.
export function sheet(texel, usual = 0.16) {
  const position = [], normal = [], ids = [], index = [], charts = [], spot = [];
  const add = (p, n, id) => { position.push(...p); normal.push(...n); ids.push(id); return ids.length - 1; };
  const span = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
  // `rows` is a grid of [point, normal], evenly spread over the rectangle.
  function chart(rows, first, id) {
    const size = texel[id] ?? usual, line = (points) => points.reduce((sum, p, i) => sum + (i ? span(p[0], points[i - 1][0]) : 0), 0);
    const wide = Math.max(...rows.map(line)), high = Math.max(...rows[0].map((_, j) => line(rows.map((row) => row[j]))));
    const count = (length) => Math.max(2, Math.min(250, Math.ceil(length / size) + 1));
    const made = { w: count(wide), h: count(high), rows, first, id };
    charts.push(made);
    rows.forEach((row, i) => row.forEach((_, j) => spot.push([made, j / (row.length - 1), i / (rows.length - 1)])));
  }
  return {
    position, normal, ids, index, charts, spot,
    // Corners run against the clock as seen from the side that shows.
    quad(a, b, c, d, id) {
      const p = b.map((v, i) => v - a[i]), q = d.map((v, i) => v - a[i]);
      const n = [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]], l = Math.hypot(...n) || 1;
      const unit = n.map((v) => v / l);
      chart([[[a, unit], [b, unit]], [[d, unit], [c, unit]]], ids.length, id);
      const [i, j, m, k] = [a, b, d, c].map((point) => add(point, unit, id));
      index.push(i, j, k, i, k, m);
    },
    // A curved strip between two rows of [point, normal].
    strip(rows, id) {
      chart(rows, ids.length, id);
      const at = rows.map((row) => row.map(([p, n]) => add(p, n, id)));
      for (let i = 1; i < at.length; i++) for (let j = 1; j < at[i].length; j++) index.push(at[i - 1][j - 1], at[i][j - 1], at[i][j], at[i - 1][j - 1], at[i][j], at[i - 1][j]);
    },
  };
}

// What a room is made of, for one sheet. All in local metres: u east, y up, w south.
export function planes(quad) {
  // Walls that face north (-w), south (+w), east (+u) and west (-u).
  const north = (u0, u1, y0, y1, w, id, to = quad) => to([u1, y0, w], [u0, y0, w], [u0, y1, w], [u1, y1, w], id);
  const south = (u0, u1, y0, y1, w, id, to = quad) => to([u0, y0, w], [u1, y0, w], [u1, y1, w], [u0, y1, w], id);
  const east = (w0, w1, y0, y1, u, id, to = quad) => to([u, y0, w1], [u, y0, w0], [u, y1, w0], [u, y1, w1], id);
  const west = (w0, w1, y0, y1, u, id, to = quad) => to([u, y0, w0], [u, y0, w1], [u, y1, w1], [u, y1, w0], id);
  const up = (u0, u1, w0, w1, y, id, to = quad) => to([u0, y, w1], [u1, y, w1], [u1, y, w0], [u0, y, w0], id);
  const down = (u0, u1, w0, w1, y, id, to = quad) => to([u0, y, w0], [u1, y, w0], [u1, y, w1], [u0, y, w1], id);
  function box(u0, u1, y0, y1, w0, w1, id, to = quad) {
    north(u0, u1, y0, y1, w0, id, to); south(u0, u1, y0, y1, w1, id, to);
    west(w0, w1, y0, y1, u0, id, to); east(w0, w1, y0, y1, u1, id, to);
    up(u0, u1, w0, w1, y1, id, to); down(u0, u1, w0, w1, y0, id, to);
  }
  return { north, south, east, west, up, down, box };
}
// Shelves of rectangles, highest first.
export function light({ charts }) {
  let x = 0, y = 0, shelf = 0;
  for (const chart of [...charts].sort((a, b) => b.h - a.h || b.w - a.w)) {
    if (x + chart.w > lightWidth) { x = 0; y += shelf; shelf = 0; }
    Object.assign(chart, { x, y });
    x += chart.w;
    shelf = Math.max(shelf, chart.h);
  }
  return { charts, lightHeight: Math.ceil((y + shelf) / 4) * 4 };
}
// `isOuter` picks the triangles that come last in the index.
export function pack({ position, normal, ids, index, spot }, isOuter = () => false) {
  const lit = new Float32Array(ids.length * 2);
  spot.forEach(([{ x = 0, y = 0, w, h }, s, t], i) => { lit[2 * i] = x + 0.5 + s * (w - 1); lit[2 * i + 1] = y + 0.5 + t * (h - 1); });
  const inner = [], outer = [];
  for (let i = 0; i < index.length; i += 3) {
    const three = index.slice(i, i + 3);
    (isOuter(three) ? outer : inner).push(...three);
  }
  return {
    lit, inner: inner.length,
    position: new Float32Array(position), normal: Int8Array.from(normal, (v) => Math.round(v * 127)),
    ids: Uint8Array.from(ids), index: new (ids.length > 65535 ? Uint32Array : Uint16Array)([...inner, ...outer]),
  };
}
