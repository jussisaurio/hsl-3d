// node find-cars.js <folder> <tile> [--sheet out.jpg] [--sure] proposes where cars stand on
// the plots of a tile, from the photographs that plot-sources.js fetched. It writes
// <folder>/cars-<tile>.json, the best first, and with --sheet a picture of the finds
// with a number each. Nine in ten are right, so somebody looks at the sheet, and
// only what is a car goes into plots/<tile>.json. With --sure only finds in a mapped
// car park and with a high score count, and the sheet shows 50 of them: of 184 such
// finds in Lauttasaari that nobody had judged before, 178 were right (97 %).
//
// 1. Oblongs of 4.5 by 1.85 m with an edge on all sides, on ground that HSY's land
//    cover calls sealed or on a mapped car park, in twelve directions.
// 2. A linear score of the light, colour and edges in 24 fields of the oblong, whose
//    weights (car-finder.json) come from 1,290 places judged by eye in Lauttasaari.
// 3. Each is moved and turned to its best score, and of overlapping ones the best stays.
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { createCanvas, loadImage } from "@napi-rs/canvas";
import { tileLayers } from "./building-survey.js";
import { tileSize } from "./domain/grid.js";
import { landCover, outlines, parts, photograph } from "./plot-sources.js";

const { abs, atan2, ceil, cos, floor, hypot, max, min, sin, sqrt, PI } = Math;
const halfLength = 2.25, halfWidth = 0.92, scale = 10, rim = 8, across = 31, down = 17;

// Edge directions, colour edges, light against the mean and colour, in 6 by 4 fields.
export function features(patch, turnU = 1, turnV = 1) {
  const at = (channel, u, v) => patch[2 * ((turnV > 0 ? v : down - 1 - v) * across + (turnU > 0 ? u : across - 1 - u)) + channel];
  const wide = 6, high = 4, fields = wide * high, bins = 4, out = new Float64Array(fields * (bins + 3));
  let mean = 0;
  for (let v = 0; v < down; v++) for (let u = 0; u < across; u++) mean += at(0, u, v) / (across * down);
  const light = new Float64Array(fields), colour = new Float64Array(fields);
  for (let v = 1; v < down - 1; v++) for (let u = 1; u < across - 1; u++) {
    const gx = at(0, u + 1, v) - at(0, u - 1, v), gy = at(0, u, v + 1) - at(0, u, v - 1);
    const tint = min(0.3, hypot(at(1, u + 1, v) - at(1, u - 1, v), at(1, u, v + 1) - at(1, u, v - 1)));
    const edge = min(0.7, hypot(gx, gy)), angle = ((atan2(gy, gx) + PI) % PI) / PI * bins, bin = floor(angle) % bins, part = angle - floor(angle);
    const x = (u - 0.5) / (across - 2) * wide - 0.5, y = (v - 0.5) / (down - 2) * high - 0.5, i = floor(x), j = floor(y);
    for (const [a, p] of [[i, 1 - x + i], [i + 1, x - i]]) for (const [b, q] of [[j, 1 - y + j], [j + 1, y - j]]) {
      if (a < 0 || b < 0 || a >= wide || b >= high) continue;
      const field = b * wide + a, w = p * q, o = field * (bins + 1);
      out[o + bin] += edge * w * (1 - part); out[o + (bin + 1) % bins] += edge * w * part; out[o + bins] += tint * w;
      light[field] += (at(0, u, v) - mean) * w; colour[field] += abs(at(1, u, v)) * w;
    }
  }
  for (let i = 0; i < fields * (bins + 1); i++) out[i] = sqrt(out[i]);
  for (let i = 0; i < fields; i++) { out[fields * (bins + 1) + i] = abs(light[i]) * 0.3; out[fields * (bins + 2) + i] = colour[i] * 0.3; }
  return out;
}
const { mean, spread, weights, bias } = JSON.parse(readFileSync(new URL("./car-finder.json", import.meta.url)));
export function carScore(patch) {
  let sum = 0;
  for (const [u, v] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) {
    const f = features(patch, u, v);
    sum += bias;
    for (let i = 0; i < f.length; i++) sum += weights[i] * (f[i] - mean[i]) / spread[i];
  }
  return sum / 4;
}

// Light on a logarithmic scale, so that shade costs no contrast, and warmth.
async function sheet(folder, key, left, top, size) {
  const n = ceil(size * scale), data = await photograph(folder, key, n, [left, top, size]), light = new Float32Array(n * n), warm = new Float32Array(n * n);
  for (let i = 0; i < light.length; i++) {
    const r = data[i * 4], g = data[i * 4 + 1], b = data[i * 4 + 2];
    light[i] = Math.log(12 + r * 0.26 + g * 0.65 + b * 0.09); warm[i] = (r - b) / (40 + r + g + b);
  }
  const soft = (s) => {
    const o = new Float32Array(s.length);
    for (let y = 1; y < n - 1; y++) for (let x = 1, i = y * n + 1; x < n - 1; x++, i++)
      o[i] = (s[i] * 4 + (s[i - 1] + s[i + 1] + s[i - n] + s[i + n]) * 2 + s[i - n - 1] + s[i - n + 1] + s[i + n - 1] + s[i + n + 1]) / 16;
    return o;
  };
  const planes = [soft(light), soft(warm)], index = (x, z) => { const u = (x - left) * scale | 0, v = (z - top) * scale | 0; return u < 1 || v < 1 || u >= n - 1 || v >= n - 1 ? 0 : v * n + u; };
  return {
    step(x0, z0, x1, z1) { const a = index(x0, z0), b = index(x1, z1); return min(0.8, abs(planes[0][a] - planes[0][b]) + 3 * abs(planes[1][a] - planes[1][b])); },
    patch(x, z, yaw) {
      const c = cos(yaw), s = sin(yaw), out = [];
      for (let j = 0; j < down; j++) for (let i = 0; i < across; i++) { const v = -1.6 + j * 0.2, u = -3 + i * 0.2, k = index(x + u * c - v * s, z + u * s + v * c); out.push(planes[0][k], planes[1][k]); }
      return out;
    },
  };
}
const overlap = (a, b, long, wide) => {
  const dx = a.x - b.x, dz = a.z - b.z, c = cos(b.yaw), s = sin(b.yaw), along = abs(cos(a.yaw - b.yaw)) > 0.7;
  return abs(dx * c + dz * s) < (along ? long : 2.6) && abs(dz * c - dx * s) < (along ? wide : 2.6);
};
const apart = (list, long, wide) => list.reduce((kept, one) => { if (!kept.some((other) => overlap(one, other, long, wide))) kept.push(one); return kept; }, []);

export async function findCars(folder, key, sure = false) {
  const n = tileSize, cover = await landCover(folder, key, n, 1), { carParks } = outlines(folder, key), c = createCanvas(n, n).getContext("2d");
  const area = (draw) => { c.clearRect(0, 0, n, n); c.beginPath(); draw(); const { data } = c.getImageData(0, 0, n, n); return Uint8Array.from({ length: n * n }, (_, i) => +(data[i * 4 + 3] > 120)); };
  const trace = (line) => line.forEach(([x, z], j) => c[j ? "lineTo" : "moveTo"](x, z));
  const park = area(() => { for (const line of carParks) { c.beginPath(); trace(line); c.fill(); } });
  const { building } = tileLayers(key), house = area(() => {
    for (let i = 0; i < building.length; i++) { const f = building.feature(i), k = n / f.extent; c.beginPath(); for (const ring of f.loadGeometry()) trace(ring.map((p) => [p.x * k, p.y * k])); c.fill("evenodd"); }
  });
  const ground = (x, z) => { const i = floor(z) * n + floor(x); return x >= 0 && z >= 0 && x < n && z < n && (cover.hard[i] > 120 || park[i]) && cover.road[i] < 120 && !house[i]; };
  const found = [], side = n / parts;
  for (let row = 0; row < parts; row++) for (let column = 0; column < parts; column++) {
    const left = column * side, top = row * side, view = await sheet(folder, key, left - rim, top - rim, side + 2 * rim), all = [];
    for (let t = 0; t < 12; t++) {
      const yaw = t * PI / 12, u = cos(yaw), v = sin(yaw);
      const line = (x, z, reach, to, from, turned) => {
        const sum = [0, 0]; let count = 0;
        for (let d = -reach; d <= reach + 0.01; d += 0.3, count++) for (const e of [0, 1]) {
          const k = e ? 1 : -1, [a0, b0] = turned ? [k * to, d] : [d, k * to], [a1, b1] = turned ? [k * from, d] : [d, k * from];
          sum[e] += view.step(x + a0 * u - b0 * v, z + a0 * v + b0 * u, x + a1 * u - b1 * v, z + a1 * v + b1 * u);
        }
        return sum.map((s) => s / count);
      };
      for (let z = top; z < top + side; z += 0.3) for (let x = left; x < left + side; x += 0.3) {
        if (!ground(x, z)) continue;
        const flanks = line(x, z, halfLength - 0.4, halfWidth - 0.2, halfWidth + 0.25, false);
        if (min(...flanks) < 0.1) continue;
        const ends = line(x, z, halfWidth - 0.25, halfLength - 0.2, halfLength + 0.3, true);
        const score = min(...flanks) + 0.5 * max(...flanks) + 0.5 * min(...ends) + 0.2 * max(...ends);
        if (score > 0.42) all.push({ x, z, yaw, score });
      }
    }
    for (const place of apart(all.sort((a, b) => b.score - a.score), 1.7, 0.9)) {
      let best = { ...place, score: carScore(view.patch(place.x, place.z, place.yaw)) };
      // A looser limit finds more of the cars that stand off the grid, and takes more
      // than twice as long.
      if (best.score < -2.5) continue;
      for (const [du, dv, turn, reach] of [[0.45, 0.35, 0.13, 2], [0.2, 0.17, 0.06, 1], [0.1, 0.08, 0.03, 1]]) {
        const { x, z, yaw } = best;
        for (let a = -reach; a <= reach; a++) for (let i = -reach; i <= reach; i++) for (let j = -reach; j <= reach; j++) {
          const next = { x: x + i * du * cos(yaw) - j * dv * sin(yaw), z: z + i * du * sin(yaw) + j * dv * cos(yaw), yaw: yaw + a * turn };
          next.score = carScore(view.patch(next.x, next.z, next.yaw));
          if (next.score > best.score) best = next;
        }
      }
      found.push(best);
    }
  }
  const share = (mask, { x, z, yaw }) => {
    let on = 0, all = 0;
    for (let u = -2.1; u <= 2.11; u += 0.35) for (let v = -0.8; v <= 0.81; v += 0.4, all++) if (mask[min(n - 1, max(0, floor(z + u * sin(yaw) + v * cos(yaw)))) * n + min(n - 1, max(0, floor(x + u * cos(yaw) - v * sin(yaw))))]) on++;
    return on / all;
  };
  // A mapped car park makes a car likelier. Roofs lean over the ground beside them.
  return apart(found.sort((a, b) => b.score - a.score), 3.6, 1.55).map((car) => ({ ...car, parked: share(park, car) > 0.4 ? 1 : 0 }))
    .filter((car) => share(house, car) < 0.15 && car.score > (car.parked ? (sure ? 2 : 0.6) : sure ? Infinity : 1.2));
}

async function contactSheet(folder, key, cars, out) {
  const wide = 150, high = 104, columns = 10, c = createCanvas(columns * wide, ceil(cars.length / columns) * high).getContext("2d");
  const images = new Map(), side = tileSize / parts, k = wide / 8.6;
  c.font = "12px sans-serif";
  for (const [i, { x, z, yaw }] of cars.entries()) {
    const left = (i % columns) * wide, top = floor(i / columns) * high;
    c.save(); c.beginPath(); c.rect(left, top, wide - 3, high - 3); c.clip();
    c.translate(left + wide / 2, top + high / 2); c.scale(k, k); c.rotate(-yaw); c.translate(-x, -z);
    c.filter = "brightness(1.5)";
    for (let b = max(0, floor((z - 6) / side)); b <= min(parts - 1, floor((z + 6) / side)); b++) for (let a = max(0, floor((x - 6) / side)); a <= min(parts - 1, floor((x + 6) / side)); a++) {
      const name = `${a}-${b}.jpg`;
      if (!images.has(name)) images.set(name, await loadImage(join(folder, "photographs", key, name)));
      c.drawImage(images.get(name), a * side, b * side, side + 0.02, side + 0.02);
    }
    c.restore();
    c.strokeStyle = "#0ff"; c.strokeRect(left + wide / 2 - halfLength * k, top + high / 2 - halfWidth * k, 2 * halfLength * k, 2 * halfWidth * k);
    c.fillStyle = "#ff0"; c.fillText(String(i), left + 3, top + 12);
  }
  writeFileSync(out, c.canvas.toBuffer("image/jpeg", 88));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { values: { sheet: out, sure }, positionals: [folder, key] } = parseArgs({ allowPositionals: true, options: { sheet: { type: "string" }, sure: { type: "boolean" } } });
  const cars = await findCars(folder, key, sure), every = sure ? Math.max(1, cars.length / 50) : 1;
  writeFileSync(join(folder, `cars-${key}.json`), JSON.stringify(cars.map(({ x, z, yaw, score, parked }) => [x, z, yaw, score, parked].map((v) => Math.round(v * 100) / 100))));
  if (out) await contactSheet(folder, key, cars.filter((_, i) => i % every < 1), out);
  console.log(key, cars.length, "places");
}
