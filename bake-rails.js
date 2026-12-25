// Follows the mapped rails of the metro, for bake-metro.js.

// The shortest way along the rails between two places, close to a line that says
// roughly where it runs. The two tracks share no point, so it stays on one of them.
export function followRails(rails, line, off) {
  const nodes = new Map();
  const node = (p) => {
    const key = p.join();
    if (!nodes.has(key)) nodes.set(key, { p, off: off(p), next: [] });
    return nodes.get(key);
  };
  // A point every few metres, since a straight may have none in between.
  for (const { points } of rails) for (let i = 1; i < points.length; i++) {
    const [p, q] = [points[i - 1], points[i]], parts = Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / 8);
    let a = node(p);
    for (let k = 1; k <= parts; k++) {
      const b = node(k === parts ? q : [0, 1].map((c) => p[c] + (q[c] - p[c]) * k / parts));
      a.next.push(b);
      b.next.push(a);
      a = b;
    }
  }
  const apart = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  function closest(q) {
    let best, least = Infinity;
    for (const n of nodes.values()) {
      const d = apart(n.p, q) + 3 * n.off;
      if (d < least) [best, least] = [n, d];
    }
    return best;
  }
  const first = closest(line[0]), last = closest(line.at(-1));
  const cost = new Map([[first, 0]]), before = new Map(), open = new Set([first]);
  while (open.size) {
    let here;
    for (const n of open) if (!here || cost.get(n) < cost.get(here)) here = n;
    if (here === last) break;
    open.delete(here);
    for (const n of here.next) {
      const c = cost.get(here) + apart(here.p, n.p) * (1 + Math.min(20, n.off));
      if (c >= (cost.get(n) ?? Infinity)) continue;
      cost.set(n, c);
      before.set(n, here);
      open.add(n);
    }
  }
  if (!before.has(last)) throw Error("The mapped rails do not reach the end of the line");
  const path = [];
  for (let n = last; n; n = before.get(n)) path.unshift(n.p);
  return path;
}

// Heights for rails in the open, no steeper than `run` from one point to the next:
// the lowest that clear `least` everywhere, level along the platforms.
export function layHeights(least, run, platforms) {
  let y = [...least];
  const climb = () => {
    for (let i = 1; i < y.length; i++) y[i] = Math.max(y[i], y[i - 1] - run);
    for (let i = y.length - 2; i >= 0; i--) y[i] = Math.max(y[i], y[i + 1] - run);
  };
  const flatten = () => {
    for (const [from, to] of platforms) {
      const level = Math.max(...y.slice(from, to + 1));
      for (let i = from; i <= to; i++) y[i] = level;
    }
  };
  climb();
  const level = platforms.map(([from, to]) => (i) => i >= from && i <= to);
  for (let pass = 0; pass < 4; pass++) {
    flatten();
    climb();
    y = y.map((v, i) => {
      if (level.some((on) => on(i))) return v;
      const reach = Math.min(7, i, y.length - 1 - i);
      let sum = 0;
      for (let j = -reach; j <= reach; j++) sum += y[i + j];
      return Math.max(least[i], sum / (2 * reach + 1));
    });
  }
  flatten();
  climb();
  return y;
}
