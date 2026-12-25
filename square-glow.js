import { createCanvas } from "@napi-rs/canvas";
import { bundledKeys } from "./domain/map-source.js";
import { localTile, tileKey, tileSize } from "./domain/grid.js";
import { eachPool, mastLanes, mastKinds, poolAt } from "./domain/squares.js";
import { readTopic } from "./tile-props.js";

// Only for the bakes. The pools under the lamps of squares (bake-squares.js) on
// the night maps, in the shape that lamp-field.js gives them close to the eye.
// Houses stop the light, and lamps shine across the edge of their tile.
const n = 1024, step = tileSize / n;
// How groundLamps() in ground-tone.js reads the red of these maps as light, and
// the way back, so that a pool fades on the ground as it does in the lamp field.
const read = (r) => { const t = Math.min(1, Math.max(0, (r - 0.2) / 0.42)); return r * t * t * (3 - 2 * t); };
const paintFor = Float32Array.from({ length: 257 }, (_, i) => {
  let low = 0.2, high = 1;
  for (let k = 0; k < 20; k++) { const mid = (low + high) / 2; if (read(mid) < i / 256) low = mid; else high = mid; }
  return low;
});
const tint = [1, 0.77, 0.48], strength = 2.5;

let all;
// Every pool that can reach a tile, in metres from its corner.
function poolsNear(key) {
  all ??= Object.entries(readTopic("masts")).filter(([tile]) => bundledKeys().includes(tile));
  const [column, row] = localTile(key), pools = [];
  for (const [tile, list] of all) {
    const [c, r] = localTile(tile);
    if (Math.abs(c - column) > 1 || Math.abs(r - row) > 1) continue;
    for (let i = 0; i < list.length; i += mastLanes) {
      const x = list[i] / 10 + (c - column) * tileSize, z = list[i + 1] / 10 + (r - row) * tileSize;
      if (Math.min(x, z) < -30 || Math.max(x, z) > tileSize + 30) continue;
      eachPool(x, z, list[i + 2] / 100, list[i + 3], (u, v, height, ...shape) => pools.push([u, v, x, z, ...shape]));
    }
  }
  return pools;
}

// `houses` and `water` are paths in metres. The green of water holds the light of
// the lamps ashore and stays as it is. Returns whether the tile has any such lamp.
export function paintSquares(c, key, houses, water) {
  const pools = poolsNear(key);
  if (!pools.length) return false;
  const covered = (paths, side) => {
    const p = createCanvas(side, side).getContext("2d"), map = new Uint8Array(side * side);
    p.scale(side / tileSize, side / tileSize);
    for (const path of paths) p.fill(path, "evenodd");
    const { data } = p.getImageData(0, 0, side, side);
    for (let i = 0; i < map.length; i++) map[i] = data[4 * i + 3] > 127;
    return map;
  };
  const walls = covered(houses, n), wet = covered(water, c.canvas.width >> 1), light = new Float32Array(n * n);
  for (const [u, v, x, z, radius, spread, power] of pools) {
    const j0 = Math.max(0, Math.floor((v - radius) / step)), j1 = Math.min(n - 1, Math.ceil((v + radius) / step));
    const i0 = Math.max(0, Math.floor((u - radius) / step)), i1 = Math.min(n - 1, Math.ceil((u + radius) / step));
    for (let j = j0; j <= j1; j++)
      for (let i = i0; i <= i1; i++) {
        const a = (i + 0.5) * step, b = (j + 0.5) * step, w = poolAt(Math.hypot(a - u, b - v), radius, spread, power);
        if (w <= 0) continue;
        // From the mast itself, where its lamps hang.
        const steps = Math.ceil(Math.hypot(a - x, b - z) / step);
        let open = true;
        for (let k = 1; k < steps && open; k++) {
          const s = Math.floor((x + (a - x) * k / steps) / step), t = Math.floor((z + (b - z) * k / steps) / step);
          open = s < 0 || t < 0 || s >= n || t >= n || !walls[t * n + s];
        }
        if (open) light[j * n + i] += w;
      }
  }
  const { width, height } = c.canvas, picture = c.getImageData(0, 0, width, height), { data } = picture;
  // Between the four cells around a pixel of the map.
  const lightAt = (x, z) => {
    const u = Math.min(n - 1.001, Math.max(0, x - 0.5)), v = Math.min(n - 1.001, Math.max(0, z - 0.5)), i = u | 0, j = v | 0, a = u - i, b = v - j, k = j * n + i;
    return (light[k] * (1 - a) + light[k + 1] * a) * (1 - b) + (light[k + n] * (1 - a) + light[k + n + 1] * a) * b;
  };
  for (let y = 0, k = 0; y < height; y++)
    for (let x = 0; x < width; x++, k += 4) {
      const more = 1 - Math.exp(-strength * lightAt((x + 0.5) * n / width, (y + 0.5) * n / height));
      if (more < 0.004 || wet[(y >> 1) * (width >> 1) + (x >> 1)]) continue;
      // Light adds to the light of the street lamps that is there.
      const red = data[k] / 255, was = read(red), sum = 1 - (1 - Math.min(1, was)) * (1 - more);
      const now = Math.max(red, paintFor[Math.round(256 * sum)]), share = more / (more + was + 0.02);
      for (let e = 0; e < 3; e++) data[k + e] = 255 * now * (data[k + e] / Math.max(1, data[k]) * (1 - share) + tint[e] * share);
    }
  c.putImageData(picture, 0, 0);
  return true;
}
