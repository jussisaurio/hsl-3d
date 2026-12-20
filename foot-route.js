import {
  crossing,
  estimated,
  stairs,
  sheetSize,
  unitsPerMetre,
} from "./domain/footpath.js";
export function sheetFor(x, z) {
  return [Math.floor(x / sheetSize), Math.floor(z / sheetSize)];
}
export function footGraph(buffer, i, j) {
  const view = new DataView(buffer);
  if (view.byteLength < 4) throw Error("Truncated footpath header");
  const count = view.getUint32(0, true);
  const links = 4 + count * 4;
  if (count > 65536 || links > view.byteLength || (view.byteLength - links) % 5)
    throw Error("Invalid footpath sheet size");
  const points = Array.from({ length: count }, (_, n) => [
    i * sheetSize + view.getInt16(4 + 4 * n, true) / unitsPerMetre,
    j * sheetSize + view.getInt16(6 + 4 * n, true) / unitsPerMetre,
    [],
  ]);
  const edges = [];
  for (let offset = links; offset < buffer.byteLength; offset += 5) {
    const a = points[view.getUint16(offset, true)],
      b = points[view.getUint16(offset + 2, true)],
      flag = view.getUint8(offset + 4);
    if (!a || !b || flag & ~(crossing | stairs | estimated))
      throw Error("Invalid footpath edge");
    if (a === b) continue;
    a[2].push([b, flag]);
    b[2].push([a, flag]);
    edges.push([a, b, flag]);
  }
  return edges;
}

const distance = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

// The map pole and the player's feet need short estimated connections to
// the network. Project onto links, including long straight segments.
function intersects(a, b, avoid) {
  if (!avoid?.length) return false;
  const dx = b[0] - a[0],
    dz = b[1] - a[1];
  return avoid.some(([x, z]) => {
    const t = Math.max(
      0,
      Math.min(
        1,
        ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1),
      ),
    );
    return Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t) < 0.5;
  });
}
function snap(graph, p, limit, avoid) {
  const found = [];
  let best = limit;
  for (const edge of graph) {
    const [a, b] = edge;
    if (
      Math.min(a[0], b[0]) > p[0] + limit ||
      Math.max(a[0], b[0]) < p[0] - limit ||
      Math.min(a[1], b[1]) > p[1] + limit ||
      Math.max(a[1], b[1]) < p[1] - limit
    )
      continue;
    const dx = b[0] - a[0],
      dz = b[1] - a[1];
    const t = Math.max(
      0,
      Math.min(
        1,
        ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / (dx * dx + dz * dz || 1),
      ),
    );
    const q = [a[0] + t * dx, a[1] + t * dz, []];
    const d = distance(p, q);
    if (d <= limit && d <= best + 1.5 && !intersects(p, q, avoid)) {
      found.push({ edge, q, d });
      best = Math.min(best, d);
    }
  }
  return found.filter((r) => r.d <= best + 1.5);
}

export function footRoute(graph, x, z, u, v, avoid) {
  const start = [x, z, []],
    end = [u, v, []];
  const from = snap(graph, start, 10, avoid),
    to = snap(graph, end, 12, avoid);
  if (!from.length || !to.length) return;
  // Temporary links live only for this request. Leave the cached graph intact.
  const exits = new Map();
  for (const { edge, q } of to) {
    const [a, b, flag] = edge;
    for (const node of [a, b]) {
      if (!exits.has(node)) exits.set(node, []);
      exits.get(node).push([q, flag]);
    }
    q[2].push([end, estimated]);
  }
  for (const { edge, q } of from) {
    const [a, b, flag] = edge;
    start[2].push([q, estimated]);
    q[2].push([a, flag], [b, flag]);
    for (const finish of to)
      if (finish.edge === edge) q[2].push([finish.q, flag]);
  }
  const scores = new Map(),
    heap = [];
  const maxCost = Math.min(360, distance(start, end) * 2.8 + 45);
  function visit(point, cost, prev, flag) {
    if (cost > maxCost || scores.get(point) <= cost) return;
    const row = { point, cost, prev, flag, f: cost + distance(point, end) };
    scores.set(point, cost);
    let at = heap.length;
    while (at > 0) {
      const up = (at - 1) >> 1;
      if (heap[up].f <= row.f) break;
      heap[at] = heap[up];
      at = up;
    }
    heap[at] = row;
  }
  visit(start, 0, null, 0);
  while (heap.length) {
    const cur = heap[0],
      tail = heap.pop();
    if (heap.length) {
      let at = 0;
      while (at * 2 + 1 < heap.length) {
        let child = at * 2 + 1;
        if (child + 1 < heap.length && heap[child + 1].f < heap[child].f)
          child++;
        if (heap[child].f >= tail.f) break;
        heap[at] = heap[child];
        at = child;
      }
      heap[at] = tail;
    }
    if (cur.cost !== scores.get(cur.point)) continue;
    if (cur.point === end) {
      const path = [];
      for (let n = cur; n; n = n.prev)
        path.push([n.point[0], n.point[1], n.flag]);
      return path.reverse();
    }
    function expand([next, flag]) {
      if (intersects(cur.point, next, avoid)) return;
      visit(
        next,
        cur.cost +
          distance(cur.point, next) *
            (flag & estimated ? 1.8 : flag & stairs ? 1.3 : 1),
        cur,
        flag,
      );
    }
    cur.point[2].forEach(expand);
    exits.get(cur.point)?.forEach(expand);
  }
}
