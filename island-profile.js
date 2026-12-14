// Sweep across the mapped footprint perpendicular to its longest chord.
// Split at every vertex so even tapered ends retain their surveyed outline.
export function islandProfile(points) {
  let longest = 0,
    c = 1,
    s = 0;
  for (const [x, z] of points)
    for (const [a, b] of points) {
      const len = Math.hypot(a - x, b - z);
      if (len > longest) {
        longest = len;
        c = (a - x) / len;
        s = (b - z) / len;
      }
    }
  const p = points.map(([x, z]) => [x * c + z * s, z * c - x * s]);
  const cuts = [...new Set(p.map((v) => v[0]))].sort((a, b) => a - b);
  const strips = [];
  for (let i = 1; i < cuts.length; i++) {
    const lo = cuts[i - 1],
      hi = cuts[i],
      mid = (lo + hi) / 2;
    if (hi - lo < 1e-7) continue;
    const edges = [];
    p.forEach(([a, b], j) => {
      const [d, e] = p[(j + 1) % p.length];
      if (a < mid !== d < mid)
        edges.push((t) => b + ((e - b) * (t - a)) / (d - a));
    });
    edges.sort((a, b) => a(mid) - b(mid));
    const n = Math.ceil((hi - lo) / 2.5);
    for (let k = 0; k < edges.length; k += 2) {
      function row(t) {
        const l = edges[k](t),
          r = edges[k + 1](t);
        return [l, r].map((v) => [
          t * c - v * s,
          t * s + v * c,
          t - cuts[0],
          v - l,
          r - v,
        ]);
      }
      let last = row(lo);
      for (let j = 1; j <= n; j++) {
        const next = row(lo + ((hi - lo) * j) / n);
        strips.push([...last, ...next]);
        last = next;
      }
    }
  }
  return strips;
}
export function onIsland(points, x, z) {
  let inside = false;
  for (let i = 0; i < points.length; i++) {
    const [a, b] = points[i],
      [c, d] = points[(i + 1) % points.length];
    if (b > z !== d > z && x < a + ((z - b) * (c - a)) / (d - b))
      inside = !inside;
  }
  return inside;
}
