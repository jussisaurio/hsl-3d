// Offline. The light that stays the same in the great hall of the station: from
// the sky by day, from the lamps by night, and what the floor and the walls give
// back of the sun for twenty places of it. The sun itself is not in here, its
// patches are found in the shader. Everything one gathers with rays from each
// texel of the light map. The rays are kept, so further lights cost little.
//   node bake-great-hall.js            writes public/great-hall-light.bin
//   node bake-great-hall.js --rays=24  a quick look
import { createHash } from "node:crypto";
import { writeFileSync } from "node:fs";
import { availableParallelism } from "node:os";
import { isMainThread, parentPort, Worker, workerData } from "node:worker_threads";
import { createCanvas, ImageData } from "@napi-rs/canvas";
import { axis, beadPlace, beads, concourse, crowns, frontDoors, lobbyLamps, lunette, porches, sconces, sunHeights, sunTurns, tubePlace, tubes, vestibule } from "./domain/great-hall.js";
import { finish, hallMeshes, lightWidth } from "./great-hall-meshes.js";

const say = (name, or) => Number(process.argv.find((a) => a.startsWith(`--${name}=`))?.split("=")[1] ?? or);
const albedo = { [finish.plaster]: 0.76, [finish.relief]: 0.74, [finish.vault]: 0.78, [finish.floor]: 0.35, [finish.tile]: 0.08, [finish.wood]: 0.16, [finish.brass]: 0.4, [finish.lamp]: 0.7, [finish.iron]: 0.07, [finish.brick]: 0.16, [finish.window]: 0.2, [finish.copper]: 0.2, [finish.outside]: 0.35, [finish.pane]: 0.08 };
// How often light comes back from a surface, and the share that the bars of
// the window leave.
const bounces = 8, bars = 0.7;

function scene() {
  const { solid: { position, normal, lit, ids, index }, charts, lightHeight } = hallMeshes();
  return { position, normal, lit, ids, index, charts, lightHeight, texels: lightWidth * lightHeight };
}
// A box tree over the triangles, four numbers of order and six of size a node.
function tree({ position: p, index }) {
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
function tracer(world, { order, boxes, links }) {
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
function surfels({ charts, texels }) {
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
// Does a ray that meets nothing leave through the window, an open door or the
// porches? The shut doors of the front are not among the surfaces.
function through(ox, oy, oz, dx, dy, dz) {
  if (dz <= 0) {
    // A ray that slips through a seam in the model has seen nothing.
    if (oz < concourse.north) return "north";
    const t = (concourse.north - oz) / dz, u = ox + dx * t, y = oy + dy * t;
    return dz && y < porches[0].ceiling && porches.some((p) => u > p.west && u < p.east) ? "north" : "";
  }
  const t = (1.05 - oz) / dz, u = ox + dx * t - axis, y = oy + dy * t;
  if (t < 0) return "";
  if (y > 8.02) return Math.hypot(u, Math.max(0, y - lunette.centre)) < lunette.radius ? "window" : "";
  return y < 7.5 && frontDoors.open.some((k) => Math.abs(u - k * frontDoors.pitch) < 1) ? "door" : "";
}
// The sky over the square, the houses across it and the ground.
const outside = (dy) => (dy > 0.2 ? 0.8 + 0.4 * Math.min(1, dy * 1.5) : dy > 0 ? 0.42 : 0.3);
function lamps() {
  const list = [];
  for (const w of crowns.places) for (let i = 0; i < crowns.shades; i++) {
    const a = Math.PI * 2 * i / crowns.shades, u = axis + crowns.reach * Math.cos(a), v = w + crowns.reach * Math.sin(a);
    list.push([u, crowns.height - 1, v, 1.0], [u, crowns.height + 1.12, v, 0.8]);
  }
  for (let i = 0; i < tubes.count; i++) for (const w of tubes.rows) for (const d of [-0.4, 0.4]) list.push([tubePlace(i) + d, tubes.height - 0.06, w, 1.5, 0, -1]);
  for (const [u, w] of lobbyLamps) list.push([u, vestibule.ceiling - 0.12, w, 0.9, 0, -1]);
  for (let i = 0; i < beads.count; i++) list.push([...beadPlace(i), -1.62, 0.3]);
  for (const [u, w, du, dw] of sconces.places) for (const s of [-1, 1]) list.push([u + du * 0.3, sconces.height + s * 0.24, w + dw * 0.3, 0.55, 0, s]);
  return list;
}

if (!isMainThread) {
  const { world, bvh, points, rays, hits, sky, night, sun, spoiled, next } = workerData, { at, way, id } = points, trace = tracer(world, bvh), light = lamps();
  const { index, lit } = world, suns = sunTurns.flatMap((turn) => sunHeights.map((height) => { const a = turn * Math.PI / 180, h = height * Math.PI / 180; return [Math.sin(a) * Math.cos(h), Math.sin(h), Math.cos(a) * Math.cos(h)]; }));
  let seed = 7;
  const chance = () => { seed = (Math.imul(seed, 1664525) + 1013904223) | 0; return (seed >>> 0) / 4294967296; };
  const side = Math.round(Math.sqrt(rays)), step = 2048, around = 8, up = 8;
  for (let from; (from = Atomics.add(next, 0, step)) < world.texels;) {
    seed = from * 977 + 13;
    for (let k = from; k < Math.min(world.texels, from + step); k++) {
      if (id[k] === 255 || id[k] === finish.lamp) continue;
      const [nx, ny, nz] = [way[3 * k], way[3 * k + 1], way[3 * k + 2]], ox = at[3 * k] + nx * 2e-3, oy = at[3 * k + 1] + ny * 2e-3, oz = at[3 * k + 2] + nz * 2e-3;
      const flip = Math.abs(ny) < 0.9 ? [nz, 0, -nx] : [0, -nz, ny], l = Math.hypot(...flip), t = flip.map((v) => v / l), b = [ny * t[2] - nz * t[1], nz * t[0] - nx * t[2], nx * t[1] - ny * t[0]];
      let back = 0, open = 0;
      for (let i = 0; i < side * side; i++) {
        const r = (Math.floor(i / side) + chance()) / side, a = Math.PI * 2 * ((i % side) + chance()) / side, s = Math.sqrt(r), c = Math.sqrt(1 - r), x = s * Math.cos(a), z = s * Math.sin(a);
        const dx = x * t[0] + z * b[0] + c * nx, dy = x * t[1] + z * b[1] + c * ny, dz = x * t[2] + z * b[2] + c * nz, hit = trace(ox, oy, oz, dx, dy, dz);
        let found = -1;
        if (hit.tri < 0) { const way = through(ox, oy, oz, dx, dy, dz); if (way === "door") open += outside(dy); else if (way === "north") open += dy > 0 ? 0.5 : 0.3; }
        else {
          if (hit.back) back++;
          const [p, q, m] = [index[3 * hit.tri], index[3 * hit.tri + 1], index[3 * hit.tri + 2]], g = 1 - hit.u - hit.v;
          found = Math.round(g * lit[2 * p + 1] + hit.u * lit[2 * q + 1] + hit.v * lit[2 * m + 1] - 0.5) * lightWidth + Math.round(g * lit[2 * p] + hit.u * lit[2 * q] + hit.v * lit[2 * m] - 0.5);
          // The high windows to the platforms glow, those to the offices hardly.
          if (id[found] === finish.window) open += at[3 * found + 2] < concourse.north + 1 ? 0.9 : 0.12;
        }
        hits[k * rays + i] = found;
      }
      if (back > 0.35 * rays) spoiled[k] = 1;
      // The big window straight on: the same share of it for everybody.
      let far = 0;
      for (let i = 0; i < around * up; i++) {
        const u = lunette.radius * (2 * ((i % around) + chance()) / around - 1), y = 8.9 + (lunette.centre + lunette.radius - 8.9) * (Math.floor(i / around) + chance()) / up;
        if (Math.hypot(u, Math.max(0, y - lunette.centre)) > lunette.radius) continue;
        const dx = axis + u - ox, dy = y - oy, dz = 1.05 - oz, d = Math.hypot(dx, dy, dz), c = (dx * nx + dy * ny + dz * nz) / d;
        if (c <= 0 || dz <= 0 || trace(ox, oy, oz, dx / d, dy / d, dz / d, d, true).tri >= 0) continue;
        far += outside(dy / d) * c * (dz / d) / (d * d);
      }
      sky[k] = open / rays + bars * far * (2 * lunette.radius * (lunette.centre + lunette.radius - 8.9)) / (around * up * Math.PI);
      let sum = 0;
      for (const [x, y, z, power, , facing] of light) {
        const dx = x - ox, dy = y - oy, dz = z - oz, d = Math.hypot(dx, dy, dz), c = (dx * nx + dy * ny + dz * nz) / d;
        if (c <= 0) continue;
        const beam = facing ? Math.max(0, -dy / d * facing) * 2 : 1;
        if (!beam || trace(ox, oy, oz, dx / d, dy / d, dz / d, d - 0.05, true).tri >= 0) continue;
        sum += power * beam * c / (d * d + 0.15);
      }
      night[k] = sum;
      suns.forEach(([dx, dy, dz], j) => {
        const c = dx * nx + dy * ny + dz * nz;
        if (c <= 0 || !through(ox, oy, oz, dx, dy, dz).match(/window|door/) || trace(ox, oy, oz, dx, dy, dz, Infinity, true).tri >= 0) return;
        sun[j * world.texels + k] = c * bars;
      });
    }
    parentPort.postMessage(from);
  }
} else {
  const world = scene(), bvh = tree(world), points = surfels(world), { texels, lightHeight } = world, rays = Math.round(Math.sqrt(say("rays", 256))) ** 2, suns = sunTurns.length * sunHeights.length;
  const shared = (Type, n) => new Type(new SharedArrayBuffer(n * Type.BYTES_PER_ELEMENT));
  const hits = shared(Int32Array, texels * rays), sky = shared(Float32Array, texels), night = shared(Float32Array, texels), sun = shared(Float32Array, texels * suns), spoiled = shared(Uint8Array, texels), next = shared(Int32Array, 1);
  const { charts, ...plain } = world;
  await Promise.all(Array.from({ length: Math.min(8, availableParallelism()) }, () => new Promise((done, fail) => {
    const worker = new Worker(new URL(import.meta.url), { workerData: { world: plain, bvh, points, rays, hits, sky, night, sun, spoiled, next } });
    worker.on("error", fail); worker.on("exit", done);
  })));
  console.log("rays", texels * rays, "spoiled", spoiled.reduce((a, b) => a + b, 0));
  const { id } = points, share = Float32Array.from({ length: 256 }, (_, i) => albedo[i] ?? 0);
  // Light that has met a surface at least once. The first light is added where wanted.
  function gather(first) {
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
  function settle(map, rounds) {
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
  const add = (a, b) => a.map((v, i) => v + b[i]);
  const maps = [settle(add(sky, settle(gather(sky), 2)), 1), settle(add(night, settle(gather(night), 2)), 0)];
  for (let j = 0; j < suns; j++) maps.push(settle(gather(sun.subarray(j * texels, (j + 1) * texels)), 2));
  // A grey picture for each map, as roots of their share of the brightest value,
  // which only a few texels beside a lamp exceed. All in one file, with their
  // lengths in great-hall-light.json.
  const peak = maps.map((map) => { const all = map.filter((v, k) => id[k] !== 255).sort(); return all[Math.floor(all.length * 0.998)]; });
  const files = maps.map((map, n) => {
    const picture = new ImageData(lightWidth, lightHeight);
    for (let k = 0; k < texels; k++) picture.data.set([0, 1, 2].map(() => Math.round(255 * Math.sqrt(Math.min(1, map[k] / peak[n])))), 4 * k), picture.data[4 * k + 3] = 255;
    const canvas = createCanvas(lightWidth, lightHeight);
    canvas.getContext("2d").putImageData(picture, 0, 0);
    return canvas.toBuffer("image/webp", 90);
  });
  writeFileSync("public/great-hall-light.bin", Buffer.concat(files));
  writeFileSync("great-hall-light.json", JSON.stringify({ shape: createHash("sha256").update(world.position).update(world.lit).digest("hex").slice(0, 16), width: lightWidth, height: lightHeight, lengths: files.map((f) => f.length), peaks: peak.map((v) => Number(v.toPrecision(5))) }) + "\n");
  console.log("peaks", peak.map((v) => v.toFixed(4)).join(" "));
}
