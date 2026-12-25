import { lightWidth } from "./indoor-sheets.js";

// Offline. What every bake of light indoors needs: rays through the triangles of
// indoor-sheets.js, and light handed on from texel to texel.

// A box tree over the triangles, four numbers of order and six of size a node.
export function tree({ position: p, index }) {
  const count = index.length / 3, order = Uint32Array.from({ length: count }, (_, i) => i), low = [], high = [], mid = [];
  for (let i = 0; i < count; i++) {
    const v = [0, 1, 2].map((k) => index[3 * i + k] * 3);
    for (let d = 0; d < 3; d++) { const q = v.map((o) => p[o + d]); low.push(Math.min(...q)); high.push(Math.max(...q)); mid.push((low.at(-1) + high.at(-1)) / 2); }
  }
  const boxes = [], links = [];
  (function build(from, to) {
    const me = links.length / 2, box = [Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity], c = [Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity];
    for (let i = from; i < to; i++) for (let d = 0; d < 3; d++) {
      const o = order[i] * 3 + d;
      box[d] = Math.min(box[d], low[o]); box[d + 3] = Math.max(box[d + 3], high[o]); c[d] = Math.min(c[d], mid[o]); c[d + 3] = Math.max(c[d + 3], mid[o]);
    }
    boxes.push(...box); links.push(0, 0);
    if (to - from <= 4) { links[2 * me] = -1 - from; links[2 * me + 1] = to - from; return; }
    const d = [0, 1, 2].sort((a, b) => c[b + 3] - c[b] - (c[a + 3] - c[a]))[0], part = order.slice(from, to).sort((a, b) => mid[a * 3 + d] - mid[b * 3 + d]);
    order.set(part, from);
    const half = (from + to) >> 1;
    build(from, half);
    links[2 * me] = links.length / 2;
    links[2 * me + 1] = d;
    build(half, to);
  })(0, count);
  return { order, boxes: new Float64Array(boxes), links: new Int32Array(links) };
}
export function tracer(world, { order, boxes, links }) {
  const { position: p, index } = world, stack = new Int32Array(64), hit = { t: 0, tri: -1, u: 0, v: 0, back: false };
  return function trace(ox, oy, oz, dx, dy, dz, far = Infinity, any = false) {
    const ix = 1 / (dx || 1e-12), iy = 1 / (dy || 1e-12), iz = 1 / (dz || 1e-12);
    hit.t = far; hit.tri = -1;
    let top = 0;
    stack[top++] = 0;
    while (top) {
      const n = stack[--top], b = n * 6;
      const x0 = (boxes[b] - ox) * ix, x1 = (boxes[b + 3] - ox) * ix, y0 = (boxes[b + 1] - oy) * iy, y1 = (boxes[b + 4] - oy) * iy, z0 = (boxes[b + 2] - oz) * iz, z1 = (boxes[b + 5] - oz) * iz;
      const near = Math.max(Math.min(x0, x1), Math.min(y0, y1), Math.min(z0, z1), 0), end = Math.min(Math.max(x0, x1), Math.max(y0, y1), Math.max(z0, z1), hit.t);
      if (near > end) continue;
      const link = links[2 * n];
      if (link >= 0) {
        const forward = [dx, dy, dz][links[2 * n + 1]] > 0;
        stack[top++] = forward ? link : n + 1;
        stack[top++] = forward ? n + 1 : link;
        continue;
      }
      for (let i = -1 - link, last = i + links[2 * n + 1]; i < last; i++) {
        const tri = order[i], a = index[3 * tri] * 3, e = index[3 * tri + 1] * 3, f = index[3 * tri + 2] * 3;
        const ax = p[e] - p[a], ay = p[e + 1] - p[a + 1], az = p[e + 2] - p[a + 2], bx = p[f] - p[a], by = p[f + 1] - p[a + 1], bz = p[f + 2] - p[a + 2];
        const px = dy * bz - dz * by, py = dz * bx - dx * bz, pz = dx * by - dy * bx, det = ax * px + ay * py + az * pz;
        if (Math.abs(det) < 1e-12) continue;
        const inv = 1 / det, tx = ox - p[a], ty = oy - p[a + 1], tz = oz - p[a + 2], u = (tx * px + ty * py + tz * pz) * inv;
        if (u < -1e-7 || u > 1 + 1e-7) continue;
        const qx = ty * az - tz * ay, qy = tz * ax - tx * az, qz = tx * ay - ty * ax, v = (dx * qx + dy * qy + dz * qz) * inv;
        if (v < -1e-7 || u + v > 1 + 1e-7) continue;
        const t = (bx * qx + by * qy + bz * qz) * inv;
        if (t > 1e-5 && t < hit.t) { hit.t = t; hit.tri = tri; hit.u = u; hit.v = v; hit.back = det < 0; if (any) return hit; }
      }
    }
    return hit;
  };
}
// Where and which way each texel looks. A chart is a grid of points.
export function surfels({ charts, texels }) {
  const at = new Float32Array(new SharedArrayBuffer(texels * 12)), way = new Float32Array(new SharedArrayBuffer(texels * 12)), id = new Uint8Array(new SharedArrayBuffer(texels)).fill(255);
  for (const { x, y, w, h, rows, id: kind } of charts) for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    // The outermost look from a little inside, clear of the next surface.
    const inside = (k, n) => Math.min(1 - 0.12 / (n - 1), Math.max(0.12 / (n - 1), k / (n - 1)));
    const s = inside(i, w) * (rows[0].length - 1), t = inside(j, h) * (rows.length - 1), a = Math.min(rows[0].length - 2, Math.floor(s)), b = Math.min(rows.length - 2, Math.floor(t)), k = (y + j) * lightWidth + x + i;
    const mix = (part, d) => (1 - t + b) * ((1 - s + a) * rows[b][a][part][d] + (s - a) * rows[b][a + 1][part][d]) + (t - b) * ((1 - s + a) * rows[b + 1][a][part][d] + (s - a) * rows[b + 1][a + 1][part][d]);
    const n = [0, 1, 2].map((d) => mix(1, d)), l = Math.hypot(...n) || 1;
    for (let d = 0; d < 3; d++) { at[3 * k + d] = mix(0, d); way[3 * k + d] = n[d] / l; }
    id[k] = kind;
  }
  return { at, way, id };
}
// Light that has met a surface at least once. The first light is added where wanted.
export function gather(first, { hits, rays, id, spoiled, share, bounces }) {
  const texels = first.length;
  let from = first.slice(), sum = new Float32Array(texels);
  for (let k = 0; k < texels; k++) if (spoiled[k]) from[k] = 0;
  for (let n = 0; n < bounces; n++) {
    const to = new Float32Array(texels);
    for (let k = 0; k < texels; k++) {
      if (id[k] === 255 || spoiled[k]) continue;
      let got = 0;
      for (let i = k * rays, end = i + rays; i < end; i++) { const h = hits[i]; if (h >= 0) got += from[h] * share[id[h]]; }
      to[k] = got / rays;
    }
    for (let k = 0; k < texels; k++) sum[k] += to[k];
    from = to;
  }
  return sum;
}
// Take what is inside a wall from beside it, then level the noise of the rays
// within each rectangle.
export function settle(map, rounds, { charts, spoiled }) {
  for (const { x, y, w, h } of charts) {
    const bad = new Uint8Array(w * h);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) bad[j * w + i] = spoiled[(y + j) * lightWidth + x + i];
    for (let pass = 0; pass < 200 && bad.includes(1) && bad.includes(0); pass++) {
      const now = bad.slice();
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
        if (!now[j * w + i]) continue;
        let sum = 0, n = 0;
        for (let v = Math.max(0, j - 1); v <= Math.min(h - 1, j + 1); v++) for (let u = Math.max(0, i - 1); u <= Math.min(w - 1, i + 1); u++) if (!now[v * w + u]) { sum += map[(y + v) * lightWidth + x + u]; n++; }
        if (n) { map[(y + j) * lightWidth + x + i] = sum / n; bad[j * w + i] = 0; }
      }
    }
    for (let n = 0; n < rounds; n++) for (const [du, dv] of [[1, 0], [0, 1]]) {
      const line = new Float32Array(w * h);
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
        const get = (d) => map[(y + Math.max(0, Math.min(h - 1, j + d * dv))) * lightWidth + x + Math.max(0, Math.min(w - 1, i + d * du))];
        line[j * w + i] = 0.5 * get(0) + 0.25 * (get(-1) + get(1));
      }
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) map[(y + j) * lightWidth + x + i] = line[j * w + i];
    }
  }
  return map;
}
