// Coordinates in a shared 4.75 m grid. Inland/outlying cells each cover 2x2.
export const layers = [
  { zoom: 14, left: 9323, top: 4739, cols: 8, rows: 7, size: 256 },
  { zoom: 11, left: 1163, top: 590, cols: 5, rows: 4, size: 1024 },
];
export let bytes = 0;
for (const l of layers) {
  l.offset = bytes;
  bytes += (l.cols * l.rows * l.size * l.size) / 8;
  l.stride = l.cols * l.size;
  l.step = l.zoom === 14 ? 1 : 2;
  l.x = l.left * l.size * l.step;
  l.y = l.top * l.size * l.step;
  l.right = l.x + l.stride * l.step;
  l.bottom = l.y + l.rows * l.size * l.step;
}
export function cell(lat, lon) {
  const k = 2 ** 21;
  return [
    Math.floor(k * (1 + lon / 180)),
    Math.floor(k * (1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI)),
  ];
}
export function waterAt(mask) {
  if (mask.length !== bytes) throw Error("Incompatible shore mask");
  return (x, y) => {
    for (let i = 0; i < layers.length; i++) {
      const l = layers[i];
      if (x >= l.x && x < l.right && y >= l.y && y < l.bottom) {
        const offset =
          Math.floor((y - l.y) / l.step) * l.stride +
          Math.floor((x - l.x) / l.step);
        return (mask[l.offset + (offset >> 3)] >> (offset & 7)) & 1;
      }
    }
    return 0;
  };
}

const metres = 4.75;
const side = 385,
  center = (side * side - 1) / 2;
const steps = [1, -1, side, -side, side + 1, side - 1, -side + 1, -side - 1];
function direct(x, y, bx, by, water) {
  const dx = Math.abs(bx - x),
    dy = Math.abs(by - y),
    sx = Math.sign(bx - x),
    sy = Math.sign(by - y);
  let u = dy,
    v = dx;
  while (x !== bx || y !== by) {
    if (u === v) {
      if (water(x + sx, y) || water(x, y + sy)) return false;
      x += sx;
      y += sy;
      u += 2 * dy;
      v += 2 * dx;
    } else if (u < v) {
      x += sx;
      u += 2 * dy;
    } else {
      y += sy;
      v += 2 * dx;
    }
    if (water(x, y)) return false;
  }
  return true;
}
function makeSearch(water) {
  const n = side * side,
    heap = new Int32Array(n + 1),
    index = new Int32Array(n),
    dist = new Float64Array(n),
    score = new Float64Array(n),
    prev = new Int32Array(n);
  const stamp = new Uint32Array(n);
  let count = 0,
    generation = 0;
  function set(i, k) {
    index[k] = i;
    heap[i] = k;
  }
  function add(k) {
    let j = index[k] || ++count;
    while (j > 1 && score[k] < score[heap[j >> 1]]) {
      set(j, heap[j >> 1]);
      j >>= 1;
    }
    set(j, k);
  }
  function pop() {
    const first = heap[1],
      last = heap[count--];
    index[first] = -1;
    if (count > 0) {
      let j = 1;
      while (j * 2 <= count) {
        let next = j * 2;
        if (next < count && score[heap[next + 1]] < score[heap[next]]) next++;
        if (score[last] <= score[heap[next]]) break;
        set(j, heap[next]);
        j = next;
      }
      set(j, last);
    }
    return first;
  }
  function point(x, y) {
    return [
      (Math.atan(Math.sinh(Math.PI * (1 - (y + 0.5) / 2 ** 21))) * 180) /
        Math.PI,
      ((x + 0.5) / 2 ** 21 - 1) * 180,
    ];
  }
  // A* with an octile lower bound, no diagonal corner cutting. Both distance
  // caps fit in a fixed 385-cell window. Reuse storage between obstructed pairs.
  return function detour(ax, ay, bx, by, limit, path) {
    const left = ax - (side - 1) / 2,
      top = ay - (side - 1) / 2;
    count = 0;
    generation++;
    stamp[center] = generation;
    index[center] = 0;
    score[center] = dist[center] = 0;
    add(center);
    while (count) {
      const k = pop(),
        x = left + (k % side),
        y = top + Math.floor(k / side);
      if (x === bx && y === by) {
        if (path) {
          let last = 0;
          for (let p = k; p !== center; p = prev[p]) {
            const step = p - prev[p];
            if (step !== last)
              path.push(point(left + (p % side), top + Math.floor(p / side)));
            last = step;
          }
          path.push(point(ax, ay));
          path.reverse();
        }
        return dist[k] * metres;
      }
      for (let j = 0; j < 8; j++) {
        const next = k + steps[j],
          seen = stamp[next] === generation;
        const d = dist[k] + (j < 4 ? 1 : Math.SQRT2);
        if (seen && (index[next] === -1 || dist[next] <= d)) continue;
        const nx = left + (next % side),
          ny = top + Math.floor(next / side);
        const dx = Math.abs(bx - nx),
          dy = Math.abs(by - ny);
        const f = d + Math.max(dx, dy) + (Math.SQRT2 - 1) * Math.min(dx, dy);
        if (f * metres > limit || water(nx, ny)) continue;
        if (j >= 4 && (water(nx, y) || water(x, ny))) continue;
        if (!seen) index[next] = 0;
        stamp[next] = generation;
        dist[next] = d;
        score[next] = f;
        prev[next] = k;
        add(next);
      }
    }
    return Infinity;
  };
}
export function navigatorFor(mask, stops) {
  const water = waterAt(mask);
  let search;
  function anchor(lat, lon, max) {
    const [x, y] = cell(lat, lon);
    if (!water(x, y)) return [x, y, 0];
    let best = null,
      nearest = max * max + 1;
    for (let j = -max; j <= max; j++)
      for (let i = -max; i <= max; i++) {
        const d = i * i + j * j;
        if (d < nearest && !water(x + i, y + j)) {
          nearest = d;
          best = [x + i, y + j, Math.sqrt(d) * metres];
        }
      }
    return best;
  }
  const points = stops.map((s) => anchor(s[3], s[4], 6));
  function origin(lat, lon) {
    const [x, y] = cell(lat, lon);
    if (!water(x, y)) return [x, y, 0];
    // GTFS may place a ferry point off the end of a pier, or a subway
    // platform beneath the water. Only reuse that offset at the stop itself.
    const i = stops.findIndex(
      (s) => Math.abs(s[3] - lat) < 1e-7 && Math.abs(s[4] - lon) < 1e-7,
    );
    return i >= 0 ? points[i] : null;
  }
  function walk(a, b, d, limit, path) {
    if (!a || !b || d > limit) return Infinity;
    if (d < 0.01) return 0;
    const [x, y, extra] = a,
      [bx, by, end] = b;
    if (direct(x, y, bx, by, water)) return d;
    search ??= makeSearch(water);
    return Math.max(
      d,
      extra + end + search(x, y, bx, by, limit - extra - end, path),
    );
  }
  return { points, origin, walk };
}

// Transfers are fixed for a given schedule. Only store exceptions to ordinary
// overland distances. First-mile walks and selected polylines use the mask.
export function pair(i, j) {
  return Math.min(i, j) * 65536 + Math.max(i, j);
}
export async function decodeShore(packed, data) {
  const full = new Uint8Array(
    await new Response(
      new Blob([packed]).stream().pipeThrough(new DecompressionStream("gzip")),
    ).arrayBuffer(),
  );
  const meta = JSON.parse(new TextDecoder().decode(full.subarray(bytes)));
  if (!meta.sha256 || meta.sha256 !== data.sha256)
    throw Error("Shore map and timetable do not match");
  const nav = navigatorFor(full.subarray(0, bytes), data.stops);
  nav.transfer = (i, j, d) => {
    const length = meta.costs[pair(i, j)] ?? d;
    return length < 0 ? Infinity : length;
  };
  return nav;
}
