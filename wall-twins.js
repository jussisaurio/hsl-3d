// Houses in the map overlap here and there, so two walls stand in one plane, with
// other ends and other windows. Which of them a pixel shows would be chance, and
// both would show in specks. Only the longer wall keeps what they share.
const near = 0.02, sliver = 0.005;
// Walls lie in drawers by direction and by their distance from the middle of the
// tile. A wall close to the edge of a drawer is looked for in the next one too.
const turns = 314, strip = 4, middle = 256;

// Every span is a rectangle on a wall: from a to b, d metres long, from lo to hi,
// with the normal nx, nz. Gives for each the parts that still show, as
// [from, to, lo, hi], measured along the wall. Undefined means all of it.
export function shared(spans) {
  const lines = new Map(), order = spans.map((_, i) => i).sort((i, j) => spans[j].d - spans[i].d || i - j);
  const parts = new Array(spans.length).fill();
  const drawer = (turn, off) => ((turn + turns) % turns) * 4096 + off + 2048;
  for (const i of order) {
    const s = spans[i], angle = (Math.atan2(s.nz, s.nx) / (2 * Math.PI)) * turns;
    const away = ((s.a.x - middle) * s.nx + (s.a.y - middle) * s.nz) / strip;
    const turn = Math.floor(angle), off = Math.floor(away), key = drawer(turn, off);
    for (let t = Math.floor(angle - 0.1); t <= angle + 0.1; t++)
      for (let o = Math.floor(away - 0.15); o <= away + 0.15; o++) {
        const longer = lines.get(drawer(t, o));
        if (longer) for (const by of longer) cut(i, s, by);
      }
    if (lines.has(key)) lines.get(key).push(s);
    else lines.set(key, [s]);
  }
  return parts;

  function cut(i, s, by) {
    if (by.lo >= s.hi - sliver || by.hi <= s.lo + sliver) return;
    // Along the longer wall, and away from it. The normal is (z, -x) of the direction.
    const ux = -by.nz, uz = by.nx;
    const ax = s.a.x - by.a.x, az = s.a.y - by.a.y, bx = s.b.x - by.a.x, bz = s.b.y - by.a.y;
    const start = ax * ux + az * uz, end = bx * ux + bz * uz;
    if (end - start < 0.9 * s.d) return;
    const out = ax * by.nx + az * by.nz, lean = (bx * by.nx + bz * by.nz - out) / (end - start);
    // Two walls at a slight angle share only the stretch where they meet.
    let from = Math.max(0, start), to = Math.min(by.d, end);
    if (Math.abs(lean) > 1e-6) {
      const first = start + (-near - out) / lean, last = start + (near - out) / lean;
      from = Math.max(from, Math.min(first, last));
      to = Math.min(to, Math.max(first, last));
    } else if (Math.abs(out) > near) return;
    if (to - from < sliver) return;
    const scale = s.d / (end - start), l = (from - start) * scale, r = (to - start) * scale;
    const left = [];
    for (const [p, q, lo, hi] of parts[i] ?? [[0, s.d, s.lo, s.hi]]) {
      const L = Math.max(p, l), R = Math.min(q, r), B = Math.max(lo, by.lo), T = Math.min(hi, by.hi);
      if (R - L < sliver || T - B < sliver) { left.push([p, q, lo, hi]); continue; }
      if (L - p >= sliver) left.push([p, L, lo, hi]);
      if (q - R >= sliver) left.push([R, q, lo, hi]);
      if (B - lo >= sliver) left.push([L, R, lo, B]);
      if (hi - T >= sliver) left.push([L, R, T, hi]);
    }
    parts[i] = left;
  }
}
