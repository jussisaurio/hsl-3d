// Offline only. Sample the highest municipal surface at 1 m centres.
// Use the vector footprint itself as the mask, so mismatched outlines,
// adjacent buildings and gardens aren't assumed to belong to one house.
import { readFileSync as read, writeFileSync as save } from "node:fs";
import { VectorTile, classifyRings } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { pitch, measuredRoof } from "./pitched-roof.js";
import { alphabet } from "./building-style.js";

const width = 8 * 1216,
  depth = 7 * 1216;
const surface = new Float32Array(width * depth).fill(-Infinity);
const raw = read(0);
if (!raw.length || raw.length % 36) throw Error("Incomplete triangles");
const data = new Float32Array(raw.buffer, raw.byteOffset, raw.length / 4);
for (let i = 0; i < data.length; i += 9) {
  const x = data[i] + 4864,
    y = data[i + 2] + 3648,
    h = data[i + 1],
    u = data[i + 3] + 4864 - x,
    v = data[i + 5] + 3648 - y,
    a = data[i + 6] + 4864 - x,
    b = data[i + 8] + 3648 - y,
    det = u * b - v * a;
  if (Math.abs(det) < 0.01) continue;
  const left = Math.max(0, Math.ceil(x + Math.min(0, u, a) - 0.5)),
    right = Math.min(width - 1, x + Math.max(0, u, a) - 0.5);
  const end = Math.min(depth - 1, y + Math.max(0, v, b) - 0.5);
  for (
    let z = Math.max(0, Math.ceil(y + Math.min(0, v, b) - 0.5));
    z <= end;
    z++
  ) {
    for (let j = left; j <= right; j++) {
      const dx = j + 0.5 - x,
        dy = z + 0.5 - y,
        s = (dx * b - dy * a) / det,
        t = (dy * u - dx * v) / det;
      if (s < 0 || t < 0 || s + t > 1) continue;
      const k = z * width + j;
      surface[k] = Math.max(
        surface[k],
        h + s * (data[i + 4] - h) + t * (data[i + 7] - h),
      );
    }
  }
}
function fit(p, x0, z0, height) {
  const xs = p.map((q) => q.x),
    zs = p.map((q) => q.y),
    samples = [];
  let total = 0;
  const left = Math.min(...xs),
    right = Math.max(...xs),
    start = Math.min(...zs),
    end = Math.max(...zs);
  if (
    left < 0 ||
    start < 0 ||
    right > 1216 ||
    end > 1216 ||
    right - left > 80 ||
    end - start > 80
  )
    return;
  for (let z = Math.ceil(start - 0.5) + 0.5; z < end; z++) {
    for (let x = Math.ceil(left - 0.5) + 0.5; x < right; x++) {
      let inside = false;
      for (let a = p.at(-1), i = 0; i < p.length; a = p[i++]) {
        const b = p[i];
        if (
          a.y > z != b.y > z &&
          x < a.x + ((b.x - a.x) * (z - a.y)) / (b.y - a.y)
        )
          inside = !inside;
      }
      if (!inside) continue;
      total++;
      const h = surface[(z0 + z - 0.5) * width + x0 + x - 0.5];
      if (Number.isFinite(h)) samples.push({ x, z, h });
    }
  }
  if (samples.length < 32 || samples.length < 0.88 * total) return;
  // Reject isolated chimneys, gaps at the eaves and lower annexes.
  samples.sort((a, b) => a.h - b.h);
  const median = samples[samples.length >> 1].h;
  const lower =
    median -
    Math.max(
      0.5,
      2.4 * (median - samples[Math.floor(0.25 * samples.length)].h),
    );
  const upper =
    median +
    Math.max(
      0.5,
      2.4 * (samples[Math.floor(0.75 * samples.length)].h - median),
    );
  const valid = samples.filter((q) => q.h >= lower && q.h <= upper);
  if (valid.length >= 0.86 * samples.length)
    samples.splice(0, samples.length, ...valid);
  const mean = samples.reduce((n, q) => n + q.h, 0) / samples.length;
  const variance =
    samples.reduce((n, q) => n + (q.h - mean) ** 2, 0) / samples.length;
  if (variance < 0.012) return 0;
  // Fit two opposing planes around each candidate ridge parallel to a wall.
  let best = 0.8,
    code;
  const seen = new Set();
  for (let i = 0; i < p.length; i++) {
    const a = p[i],
      b = p[(i + 1) % p.length];
    if (Math.hypot(a.x - b.x, a.y - b.y) < 3) continue;
    const angle =
      (Math.round((Math.atan2(b.x - a.x, a.y - b.y) * 180) / Math.PI) + 360) %
      180;
    if (seen.has(angle)) continue;
    seen.add(angle);
    const axis = measuredRoof(p, height, angle * 100 + 10);
    if (!axis || axis.width > 36) continue;
    let sd = 0,
      sd2 = 0,
      cov = 0;
    for (const q of samples) {
      const d = Math.abs(axis.x * q.x + axis.z * q.z - axis.mid);
      sd += d;
      sd2 += d * d;
      cov += (mean - q.h) * d;
    }
    const slope = cov / (sd2 - (sd * sd) / samples.length),
      rise = (slope * axis.width) / 2;
    const score = (slope * cov) / (variance * samples.length);
    if (
      score > best &&
      variance * (1 - score) < 0.16 &&
      slope > 0.12 &&
      slope < 1.6 &&
      rise >= 0.8 &&
      rise <= 7 &&
      rise <= height - 2.5
    ) {
      best = score;
      code = angle * 100 + Math.round(rise * 10);
    }
  }
  return code;
}
let gables = 0,
  flat = 0,
  added = 0;
const covered = JSON.parse(read("public/city/index.json"));
for (const [key, codes] of Object.entries(
  JSON.parse(read("building-styles.json")),
)) {
  if (covered[key]) continue;
  const [x, z] = key.split("-").map(Number);
  const layer = new VectorTile(
    new PbfReader(read("public/tiles/" + key + ".pbf")),
  ).layers.building;
  let j = 0;
  const ridges = {};
  for (let i = 0; i < layer.length; i++) {
    const f = layer.feature(i),
      r = f.properties,
      height = r.render_height || 9;
    if (r.hide_3d || height <= (r.render_min_height || 0)) continue;
    for (const rings of classifyRings(f.loadGeometry())) {
      const id = j++;
      if (
        r.render_min_height ||
        rings.length !== 1 ||
        height < 3.8 ||
        height > 30 ||
        rings[0].length > 65
      )
        continue;
      const p = rings[0]
        .slice(0, -1)
        .map(({ x, y }) => ({
          x: (x * 1216) / f.extent,
          y: (y * 1216) / f.extent,
        }));
      const old = pitch(p, height, alphabet.indexOf(codes[id]) % 9);
      const result = fit(p, (x - 9323) * 1216, (z - 4739) * 1216, height);
      if (result === undefined || (!result && !old)) continue;
      if (result) {
        gables++;
        if (!old) added++;
      } else {
        flat++;
      }
      ridges[id] = result;
    }
  }
  if (j !== codes.length) throw Error(key);
  const file = "public/props/" + key + ".json",
    props = JSON.parse(read(file));
  props.ridges = Object.keys(ridges).length ? ridges : undefined;
  save(file, JSON.stringify(props));
}
console.log({ gables, flat, added });
