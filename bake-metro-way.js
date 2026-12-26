// Offline. The light of the lamps on the way down to the metro and in the hall of its
// platform, and what comes back from the walls. No daylight gets there, so one map
// for each is enough.
//   node bake-metro-way.js            writes public/metro-way-light.webp
//   node bake-metro-way.js hall       writes public/metro-hall-light.webp
//   node bake-metro-way.js stairs     writes public/hall-stairs-light.webp, from the great hall down
//   node bake-metro-way.js ring       the passages round the compass level, and exit-a, exit-b and exit-city from there to Kaivokatu
//   node bake-metro-way.js west       the passage to Sokos and Forum, and exit-s and exit-f from there
//   node bake-metro-way.js hakaniemi  writes public/hall-hakaniemi-light.webp, and so on
//   node bake-metro-way.js hakaniemi-way  the way up from there, or kamppi-way, herttoniemi-way, itakeskus-way, sornainen-way, yliopisto-way
//   node bake-metro-way.js exit-sornainen-c  exit C at the top of that, or exit-yliopisto-landing, exit-yliopisto-e
//   node bake-metro-way.js crossing-yliopisto  from platform to platform there, or crossing-sornainen
//   node bake-metro-way.js --rays=36  a quick look
import "./tools/in-turn.js";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { availableParallelism } from "node:os";
import { isMainThread, parentPort, Worker, workerData } from "node:worker_threads";
import { createCanvas, ImageData } from "@napi-rs/canvas";
import { lightWidth } from "./indoor-sheets.js";
import { gather, settle, surfels, tracer, tree } from "./light-rays.js";
import { survey } from "./domain/metro-hall.js";
import { layTracks } from "./domain/metro-line.js";
import { bore } from "./domain/metro.js";
import { levels } from "./domain/metro-way.js";
import { shortWays } from "./domain/short-ways.js";
import { stationHalls, stationPlan } from "./domain/station-halls.js";
import { exits } from "./domain/station-tunnel.js";
import { westExits } from "./domain/west-passage.js";
import { westMeshes } from "./presentation/west-passage-meshes.js";
import { crossingMeshes } from "./crossing-meshes.js";
import { crossingPlan, crossings } from "./domain/crossings.js";
import { hakaniemiMeshes } from "./hakaniemi-way-meshes.js";
import { waysUp } from "./domain/ways-up.js";
import { deepWayMeshes } from "./presentation/deep-way-meshes.js";
import { hallStairsMeshes } from "./presentation/hall-stairs-meshes.js";
import { hallMeshes } from "./metro-hall-meshes.js";
import { finish, wayMeshes } from "./metro-way-meshes.js";
import { shortWayMeshes } from "./short-way-meshes.js";
import { stationAlbedo } from "./presentation/station-paint.js";
import { tunnelMeshes } from "./presentation/station-tunnel-meshes.js";

const say = (name, or) => Number(process.argv.find((a) => a.startsWith(`--${name}=`))?.split("=")[1] ?? or);
const albedo = { [finish.floor]: 0.55, [finish.wall]: 0.6, [finish.ceiling]: 0.16, [finish.beam]: 0.12, [finish.lamp]: 0.7, [finish.steel]: 0.4, [finish.rubber]: 0.04, [finish.stone]: 0.4, [finish.column]: 0.62, [finish.brown]: 0.18, [finish.ribbed]: 0.12, [finish.vault]: 0.6, [finish.dark]: 0.08, [finish.edge]: 0.4, [finish.tread]: 0.12, [finish.rock]: 0.42, [finish.guard]: 0.3 };
const station = Object.keys(stationHalls).find((one) => process.argv.includes(stationHalls[one].file));
const wayUp = Object.keys(waysUp).find((one) => process.argv.includes(waysUp[one].file + "-way"));
const crossing = Object.keys(crossings).find((one) => process.argv.includes("crossing-" + crossings[one].file));
// A part of a way up with metres of its own, see station-way.js.
const partOf = Object.values(waysUp).flatMap((way) => way.exits ?? []).map(([exit]) => exit).find(({ file }) => process.argv.includes("exit-" + file));
const name = partOf ? `hall-${partOf.file}-way` : crossing ? "crossing-" + crossings[crossing].file : wayUp ? `hall-${waysUp[wayUp].file}-way` : station ? "hall-" + stationHalls[station].file : process.argv.includes("hall") ? "metro-hall" : process.argv.includes("stairs") ? "hall-stairs" : process.argv.includes("ring") ? "hall-rautatientori-ring" : process.argv.includes("exit-a") ? "hall-rautatientori-a-way" : process.argv.includes("exit-b") ? "hall-rautatientori-b-way" : process.argv.includes("exit-city") ? "hall-rautatientori-city-way" : process.argv.includes("west") ? "hall-rautatientori-west" : process.argv.includes("exit-s") ? "hall-rautatientori-s-way" : process.argv.includes("exit-f") ? "hall-rautatientori-f-way" : "metro-way";
const tunnel = { "hall-stairs": "Rautatientori J way", "hall-rautatientori-ring": "Rautatientori ring", "hall-rautatientori-a-way": "Rautatientori A way", "hall-rautatientori-b-way": "Rautatientori B way", "hall-rautatientori-city-way": "Citycenter way", "hall-rautatientori-west": "Rautatientori west", "hall-rautatientori-s-way": "Rautatientori S way", "hall-rautatientori-f-way": "Rautatientori F way" }[name] ?? (partOf && partOf.name + " way");
// The halls have colours of their own, see metro-hall.js.
if (name !== "metro-way" && !tunnel && !wayUp && !crossing) Object.assign(albedo, { [finish.beam]: 0.3, [finish.brown]: 0.26, [finish.rock]: 0.6, [finish.stone]: 0.46, [finish.wall]: 0.3 });
if (name === "metro-way" || tunnel && !partOf) Object.assign(albedo, stationAlbedo);
for (const [part, [r, g, b]] of Object.entries((station ? stationHalls[station].paint : waysUp[wayUp]?.deep?.paint) ?? {})) albedo[finish[part]] = 0.3 * r + 0.6 * g + 0.1 * b;
let plan;
function shape() {
  if (name === "metro-way") return wayMeshes();
  if (name === "hall-stairs") return hallStairsMeshes();
  if (tunnel) return tunnel.endsWith("way") ? shortWayMeshes(partOf ?? [...exits, ...westExits].find(([exit]) => exit.name + " way" === tunnel)[0]) : tunnel === "Rautatientori west" ? westMeshes() : tunnelMeshes();
  if (wayUp) return shortWays[wayUp] ? shortWayMeshes(wayUp) : waysUp[wayUp].deep ? deepWayMeshes(waysUp[wayUp].deep) : hakaniemiMeshes();
  layTracks(new Uint8Array(readFileSync("public/metro.bin")).buffer);
  if (crossing) return crossingMeshes(crossingPlan(crossing));
  plan = station ? stationPlan(station) : survey();
  return hallMeshes(plan);
}

if (!isMainThread) {
  const { world, bvh, points, rays, hits, first, spoiled, next, lamps } = workerData, { at, way, id } = points, trace = tracer(world, bvh), { index, lit } = world;
  let seed = 7;
  const chance = () => { seed = (Math.imul(seed, 1664525) + 1013904223) | 0; return (seed >>> 0) / 4294967296; };
  const side = Math.round(Math.sqrt(rays)), step = 2048;
  for (let from; (from = Atomics.add(next, 0, step)) < world.texels;) {
    seed = from * 977 + 13;
    for (let k = from; k < Math.min(world.texels, from + step); k++) {
      if (id[k] === 255 || id[k] === finish.lamp) continue;
      const [nx, ny, nz] = [way[3 * k], way[3 * k + 1], way[3 * k + 2]], ox = at[3 * k] + nx * 2e-3, oy = at[3 * k + 1] + ny * 2e-3, oz = at[3 * k + 2] + nz * 2e-3;
      const flip = Math.abs(ny) < 0.9 ? [nz, 0, -nx] : [0, -nz, ny], l = Math.hypot(...flip), t = flip.map((v) => v / l), b = [ny * t[2] - nz * t[1], nz * t[0] - nx * t[2], nx * t[1] - ny * t[0]];
      let back = 0;
      for (let i = 0; i < side * side; i++) {
        const r = (Math.floor(i / side) + chance()) / side, a = Math.PI * 2 * ((i % side) + chance()) / side, s = Math.sqrt(r), c = Math.sqrt(1 - r), x = s * Math.cos(a), z = s * Math.sin(a);
        const hit = trace(ox, oy, oz, x * t[0] + z * b[0] + c * nx, x * t[1] + z * b[1] + c * ny, x * t[2] + z * b[2] + c * nz);
        if (hit.tri < 0) { hits[k * rays + i] = -1; continue; }
        if (hit.back) back++;
        const [p, q, m] = [index[3 * hit.tri], index[3 * hit.tri + 1], index[3 * hit.tri + 2]], g = 1 - hit.u - hit.v;
        hits[k * rays + i] = Math.round(g * lit[2 * p + 1] + hit.u * lit[2 * q + 1] + hit.v * lit[2 * m + 1] - 0.5) * lightWidth + Math.round(g * lit[2 * p] + hit.u * lit[2 * q] + hit.v * lit[2 * m] - 0.5);
      }
      if (back > 0.35 * rays) spoiled[k] = 1;
      let sum = 0;
      for (const [x, y, z, power, , facing] of lamps) {
        const dx = x - ox, dy = y - oy, dz = z - oz, d = Math.hypot(dx, dy, dz);
        if (d > 24) continue;
        const c = (dx * nx + dy * ny + dz * nz) / d, beam = Math.max(0, -dy / d * facing) * 2;
        if (c <= 0 || beam <= 0 || trace(ox, oy, oz, dx / d, dy / d, dz / d, d - 0.06, true).tri >= 0) continue;
        sum += power * beam * c / (d * d + 0.15);
      }
      first[k] = sum;
    }
    parentPort.postMessage(from);
  }
} else {
  const { solid, charts, lightHeight, lamps } = shape(), world = { ...solid, texels: lightWidth * lightHeight }, bvh = tree(world), points = surfels({ charts, texels: world.texels }), { texels } = world, rays = Math.round(Math.sqrt(say("rays", 256))) ** 2;
  const shared = (Type, n) => new Type(new SharedArrayBuffer(n * Type.BYTES_PER_ELEMENT));
  const hits = shared(Int32Array, texels * rays), first = shared(Float32Array, texels), spoiled = shared(Uint8Array, texels), next = shared(Int32Array, 1);
  await Promise.all(Array.from({ length: Math.min(8, availableParallelism()) }, () => new Promise((done, fail) => {
    const worker = new Worker(new URL(import.meta.url), { workerData: { world, bvh, points, rays, hits, first, spoiled, next, lamps } });
    worker.on("error", fail); worker.on("exit", done);
  })));
  const { id } = points, share = Float32Array.from({ length: 256 }, (_, i) => albedo[i] ?? 0), on = { charts, spoiled };
  const round = settle(gather(first, { hits, rays, id, spoiled, share, bounces: 8 }), 2, on), map = settle(first.map((v, i) => v + round[i]), 1, on);
  // What a painted wall has gathered, an estimate: grime at its foot that thins out over
  // half a metre, streaks, and panels that do not hang quite true.
  if (station) for (let k = 0; k < texels; k++) if (id[k] === finish.wall) {
    const u = points.at[3 * k], y = points.at[3 * k + 1], w = points.at[3 * k + 2], inner = plan.lane !== undefined && Math.abs(w - plan.walls(u)[plan.lane]) < 0.4, low = y - (inner ? levels.platform : levels.platform - 1.05 + bore.bed), wave = Math.sin(u * 1.7) * Math.sin(u * 0.63 + 1) + 0.5 * Math.sin(u * 4.1 + y);
    const tile = Math.sin(Math.floor(u / 0.9) * 127.1 + Math.floor(y / 0.6) * 311.7) * 43758.5453, hang = tile - Math.floor(tile) - 0.5;
    map[k] *= Math.max(0.3, 1 - (0.5 + 0.14 * wave) * Math.exp(-Math.max(0, low) / 0.5)) * (1 + 0.14 * hang + 0.05 * wave);
  }
  const all = map.filter((v, k) => id[k] !== 255 && id[k] !== finish.lamp).sort(), peak = all[Math.floor(all.length * 0.998)];
  const picture = new ImageData(lightWidth, lightHeight);
  for (let k = 0; k < texels; k++) picture.data.set([0, 1, 2].map(() => Math.round(255 * Math.sqrt(Math.min(1, map[k] / peak)))), 4 * k), picture.data[4 * k + 3] = 255;
  const canvas = createCanvas(lightWidth, lightHeight);
  canvas.getContext("2d").putImageData(picture, 0, 0);
  const file = canvas.toBuffer("image/webp", 92);
  writeFileSync(`public/${name}-light.webp`, file);
  const told = { shape: createHash("sha256").update(solid.position).update(solid.lit).digest("hex").slice(0, 16), width: lightWidth, height: lightHeight, peak: Number(peak.toPrecision(5)) };
  // Those of the kit share one file.
  const key = tunnel ?? (crossing ? crossing + " crossing" : wayUp ? wayUp + " way" : station), list = key ? "station-hall-lights.json" : `${name}-light.json`, others = key && existsSync(list) ? JSON.parse(readFileSync(list)) : {};
  writeFileSync(list, JSON.stringify(key ? { ...others, [key]: told } : told) + "\n");
  console.log("peak", peak.toFixed(4), "middle", all[all.length >> 1].toFixed(4), "spoiled", spoiled.reduce((a, b) => a + b, 0), "bytes", file.length);
}
