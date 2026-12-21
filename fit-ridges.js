// Offline only. Sample the highest municipal surface at 1 m centres.
// Use the vector footprint itself as the mask, so mismatched outlines,
// adjacent buildings and gardens aren't assumed to belong to one house.
import { readFileSync as read, writeFileSync as save } from "node:fs";
import { VectorTile, classifyRings } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { pitch } from "./pitched-roof.js";
import { fitProfile } from "./roof-profile.js";
import { alphabet } from "./building-style.js";

import { bundledBounds, localTile, tileSize } from "./domain/grid.js";
import { bundledTile } from "./domain/map-source.js";

const west = bundledBounds.west * tileSize,
  north = bundledBounds.north * tileSize,
  width = bundledBounds.east * tileSize - west,
  depth = bundledBounds.south * tileSize - north;
const surface = new Float32Array(width * depth).fill(-Infinity);
const raw = read(0);
if (!raw.length || raw.length % 36) throw Error("Incomplete triangles");
const data = new Float32Array(raw.buffer, raw.byteOffset, raw.length / 4);
for (let i = 0; i < data.length; i += 9) {
  const x = data[i] - west,
    y = data[i + 2] - north,
    h = data[i + 1],
    u = data[i + 3] - west - x,
    v = data[i + 5] - north - y,
    a = data[i + 6] - west - x,
    b = data[i + 8] - north - y,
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
  let total = 0,
    interior = 0,
    coveredInterior = 0;
  const left = Math.min(...xs),
    right = Math.max(...xs),
    start = Math.min(...zs),
    end = Math.max(...zs);
  if (
    left < 0 ||
    start < 0 ||
    right > tileSize ||
    end > tileSize ||
    right - left > 80 ||
    end - start > 80
  )
    return;
  for (let z = Math.ceil(start - 0.5) + 0.5; z < end; z++) {
    for (let x = Math.ceil(left - 0.5) + 0.5; x < right; x++) {
      let inside = false,
        edge = false;
      for (let a = p.at(-1), i = 0; i < p.length; a = p[i++]) {
        const b = p[i];
        // Ignore the outer metre only for the coverage check. It often
        // contains sky where a mapped overhang extends past survey walls.
        const dx = b.x - a.x,
          dz = b.y - a.y;
        const t = Math.max(
          0,
          Math.min(
            1,
            ((x - a.x) * dx + (z - a.y) * dz) / (dx * dx + dz * dz || 1),
          ),
        );
        if ((x - a.x - t * dx) ** 2 + (z - a.y - t * dz) ** 2 < 1) edge = true;
        if (
          a.y > z != b.y > z &&
          x < a.x + ((b.x - a.x) * (z - a.y)) / (b.y - a.y)
        )
          inside = !inside;
      }
      if (!inside) continue;
      total++;
      const h = surface[(z0 + z - 0.5) * width + x0 + x - 0.5];
      if (!edge) {
        interior++;
        if (Number.isFinite(h)) coveredInterior++;
      }
      if (Number.isFinite(h)) samples.push({ x, z, h });
    }
  }
  if (samples.length < 32 || samples.length < 0.68 * total) return;
  if (
    samples.length < 0.88 * total &&
    (interior < 20 || coveredInterior < 0.96 * interior)
  )
    return;
  return fitProfile(p, height, samples);
}
let gables = 0,
  flat = 0,
  added = 0;
const covered = JSON.parse(read("public/city/index.json"));
for (const [key, codes] of Object.entries(
  JSON.parse(read("building-styles.json")),
)) {
  if (covered[key]) continue;
  const [x, z] = localTile(key);
  if (!bundledTile(x, z)) throw Error("Outside roof raster " + key);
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
      const p = rings[0].slice(0, -1).map(({ x, y }) => ({
        x: (x * tileSize) / f.extent,
        y: (y * tileSize) / f.extent,
      }));
      const old = pitch(p, height, alphabet.indexOf(codes[id]) % 9);
      const result = fit(p, x * tileSize - west, z * tileSize - north, height);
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
