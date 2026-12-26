// Offline. The light that stays the same in the great hall of the station: from
// the sky by day, from the lamps by night, and what the floor and the walls give
// back of the sun for twenty places of it. The sun itself is not in here, its
// patches are found in the shader. Everything one gathers with rays from each
// texel of the light map. The rays are kept, so further lights cost little.
//   node bake-great-hall.js            writes public/great-hall-light.bin
//   node bake-great-hall.js --rays=24  a quick look
import "./tools/in-turn.js";
import { createHash } from "node:crypto";
import { writeFileSync } from "node:fs";
import { availableParallelism } from "node:os";
import { isMainThread, parentPort, Worker, workerData } from "node:worker_threads";
import { createCanvas, ImageData } from "@napi-rs/canvas";
import { axis, beadPlace, beads, concourse, crowns, frontDoors, lobbyLamps, lunette, porches, sconces, sunHeights, sunTurns, tubePlace, tubes, vestibule } from "./domain/great-hall.js";
import { finish, hallMeshes, lightWidth } from "./great-hall-meshes.js";
import { gather, settle, surfels, tracer, tree } from "./light-rays.js";

const say = (name, or) => Number(process.argv.find((a) => a.startsWith(`--${name}=`))?.split("=")[1] ?? or);
const albedo = { [finish.plaster]: 0.76, [finish.relief]: 0.74, [finish.vault]: 0.78, [finish.floor]: 0.35, [finish.tile]: 0.08, [finish.wood]: 0.16, [finish.brass]: 0.4, [finish.lamp]: 0.7, [finish.iron]: 0.07, [finish.brick]: 0.16, [finish.window]: 0.2, [finish.copper]: 0.2, [finish.outside]: 0.35, [finish.pane]: 0.08 };
// How often light comes back from a surface, and the share that the bars of
// the window leave.
const bounces = 8, bars = 0.7;

function scene() {
  const { solid: { position, normal, lit, ids, index }, charts, lightHeight } = hallMeshes();
  return { position, normal, lit, ids, index, charts, lightHeight, texels: lightWidth * lightHeight };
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
  const seen = { hits, rays, id, spoiled, share, bounces }, on = { charts, spoiled };
  const add = (a, b) => a.map((v, i) => v + b[i]);
  const maps = [settle(add(sky, settle(gather(sky, seen), 2, on)), 1, on), settle(add(night, settle(gather(night, seen), 2, on)), 0, on)];
  for (let j = 0; j < suns; j++) maps.push(settle(gather(sun.subarray(j * texels, (j + 1) * texels), seen), 2, on));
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
