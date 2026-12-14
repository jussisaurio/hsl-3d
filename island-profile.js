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

// A section has two points at each end. Reuse shared rows across the
// sweep, retaining distinct top, curb lip and curb base shader attributes.
export function platformBuffers(polygon, height, rise) {
  const sections = islandProfile(polygon);
  let rows = 0,
    last;
  for (const section of sections) {
    rows += last === section[0] ? 1 : 2;
    last = section[2];
  }
  const position = new Float32Array(rows * 18);
  const profile = new Float32Array(rows * 24);
  const Index = rows * 6 > 65535 ? Uint32Array : Uint16Array;
  const index = new Index(sections.length * 18);
  let count = 0,
    cursor = 0;
  function point([x, z, t, l, r]) {
    const y = height(x, z) + rise;
    for (let side = 0; side < 3; side++) {
      const i = count++;
      position[3 * i] = x;
      position[3 * i + 1] = y - (side === 1 ? 0.46 : 0);
      position[3 * i + 2] = z;
      profile[4 * i] = t;
      profile[4 * i + 1] = l;
      profile[4 * i + 2] = r;
      profile[4 * i + 3] = side;
    }
  }
  function triangles(a, b, c, d, e, f) {
    index[cursor++] = a;
    index[cursor++] = b;
    index[cursor++] = c;
    index[cursor++] = d;
    index[cursor++] = e;
    index[cursor++] = f;
  }
  function curb(a, b) {
    triangles(a + 2, b + 2, b + 1, a + 2, b + 1, a + 1);
  }
  last = undefined;
  for (const [a, b, c, d] of sections) {
    if (a !== last) {
      point(a);
      point(b);
    }
    const start = count - 6;
    point(c);
    point(d);
    triangles(start, start + 3, start + 6, start + 6, start + 3, start + 9);
    curb(start, start + 6);
    curb(start + 3, start + 9);
    last = c;
  }
  return { position, profile, index };
}
