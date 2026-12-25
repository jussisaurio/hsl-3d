export { lampPaths } from "./lamp-paths.js";
import { lampHeads, lampUniforms, shops } from "./street-irradiance.js";
import { recordFloats, shopBays } from "./wall-layout.js";
import { rooms } from "./facade-engine.js";

// Snap the field to a two-metre world lattice, preserving samples across
// the 85 m camera moves that refresh the street furniture.
const { data, width: size } = lampUniforms.lampField.value.image;
const step = 2, reach = 18;
const sums = new Float32Array(data.length);

// Points along the lit shop fronts of a tile: x, height of the light and z
// in metres, then its strength.
let cache = new WeakMap(), open;
function shopPoints(walls) {
  if (open !== rooms.value[3]) { open = rooms.value[3]; cache = new WeakMap(); }
  let points = cache.get(walls);
  if (points) return points;
  points = [];
  for (let i = 0; i < walls.length; i += recordFloats) {
    const bay = walls[i + 17], margin = (walls[i + 6] - walls[i + 16] * bay) / 2;
    shopBays(walls, i, (col, kind) => {
      if (!((rooms.value[3] >> kind) & 1)) return;
      const at = margin + (col + 0.5) * bay;
      points.push(walls[i] + walls[i + 4] * at, walls[i + 2] + 5, walls[i + 1] + walls[i + 5] * at, 0.7);
    });
  }
  points = new Float32Array(points);
  cache.set(walls, points);
  return points;
}

export function relight(x, z, points, count) {
  const left = Math.floor(x / step) * step - size,
    top = Math.floor(z / step) * step - size;
  lampUniforms.lampCorner.value.set(left, top);
  Object.assign(lampHeads, { points, count });
  sums.fill(0);
  for (let i = 0; i < count * 3; i += 3) {
    const u = points[i] - left,
      v = points[i + 2] - top,
      h = points[i + 1];
    if (
      u < -reach ||
      v < -reach ||
      u > 2 * size + reach ||
      v > 2 * size + reach
    )
      continue;
    addLamp(u, v, h);
  }
  shops.stale = false;
  for (const walls of shops.walls.values()) {
    const fronts = shopPoints(walls);
    for (let i = 0; i < fronts.length; i += 4) {
      const u = fronts[i] - left, v = fronts[i + 2] - top;
      if (u > 0 && v > 0 && u < 2 * size && v < 2 * size)
        addLamp(u, v, fronts[i + 1], 8, 20, fronts[i + 3]);
    }
  }
  data.fill(0);
  for (let start = 0; start < data.length; start += size * 4)
    packRow(start, start + size * 4);
  lampUniforms.lampField.value.needsUpdate = true;
  return data;
}

// Keep the hot loops small. A camera cut can be the first call with
// a full field of lights, after an empty or sparsely lit overview.
function addLamp(u, v, h, radius = reach, spread = 55, power = 1) {
  const endX = Math.min(size - 1, Math.floor((u + radius) / step)),
    endZ = Math.min(size - 1, Math.floor((v + radius) / step));
  for (let b = Math.max(0, Math.floor((v - radius) / step)); b <= endZ; b++)
    for (let a = Math.max(0, Math.floor((u - radius) / step)); a <= endX; a++) {
      const dx = u - (a + 0.5) * step,
        dz = v - (b + 0.5) * step,
        d2 = dx * dx + dz * dz;
      if (d2 >= radius * radius) continue;
      const fade = 1 - d2 / (radius * radius),
        w = (power * fade * fade) / (1 + d2 / spread);
      const k = 4 * (b * size + a);
      sums[k] += dx * w;
      sums[k + 1] += dz * w;
      sums[k + 2] += h * w;
      sums[k + 3] += w;
    }
}

function packRow(start, end) {
  for (let k = start; k < end; k += 4) {
    const w = sums[k + 3];
    if (w <= 0) continue;
    // Premultiply direction and height by energy for smooth interpolation
    // between occupied and empty grid cells.
    const a = Math.min(255, Math.round(128 * w));
    data[k] = Math.round(a * (0.5 + sums[k] / (36 * w)));
    data[k + 1] = Math.round(a * (0.5 + sums[k + 1] / (36 * w)));
    data[k + 2] = Math.round(
      a * Math.max(0, Math.min(1, (sums[k + 2] / w + 10) / 128)),
    );
    data[k + 3] = a;
  }
}
