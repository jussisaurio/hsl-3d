export { lampPaths, paintLampPaths } from "./lamp-paths.js";
import { lampHeads, lampUniforms, shops } from "./street-irradiance.js";
import { recordFloats, shopBays, stairwell } from "./wall-layout.js";
import { rooms } from "./facade-engine.js";
import { doorsOf, doorTop } from "./garden.js";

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

// The lamp beside each door of a suburban tile, as the wall shader draws it, and
// the lit stairs of a house with three storeys of homes: x, height and z in
// metres, radius, spread and strength. A step from the wall, so that the light
// falls on the snow or grass before the house.
const doorLanes = 6, doorCache = new WeakMap();
export function doorPoints({ walls, x, z }) {
  let points = doorCache.get(walls);
  if (points) return points;
  points = [];
  for (let o = 0; o < walls.length; o += recordFloats) {
    // The same walls as in bake-yards.js: the others stand on a roof or hold no door.
    if (!walls[o + 6] || walls[o + 7] < 2.8 || walls[o + 21] > 2.5) continue;
    const ux = walls[o + 4], uz = walls[o + 5], foot = walls[o + 2], stairs = stairwell(walls, o);
    for (const t of doorsOf(walls, o)) {
      const at = (out) => [x + walls[o] + ux * t + uz * out, z + walls[o + 1] + uz * t - ux * out];
      const [a, b] = at(0.9);
      points.push(a, foot + doorTop(walls, o), b, 8, 9, 0.8);
      if (!stairs) continue;
      const [c, d] = at(1.6);
      points.push(c, foot + 5.2, d, 11, 30, 0.22);
    }
  }
  points = new Float32Array(points);
  doorCache.set(walls, points);
  return points;
}

// `pools` lists the light of squares: x, height, z, radius, spread and strength of
// each. The heads of their lamps, `from` to `to` in the points, hang too high for
// the field and only mirror in wet ground.
const poolLanes = 6;
export function relight(x, z, points, count, pools = [], from = count, to = count) {
  const left = Math.floor(x / step) * step - size,
    top = Math.floor(z / step) * step - size;
  lampUniforms.lampCorner.value.set(left, top);
  Object.assign(lampHeads, { points, count, from, to, turn: lampHeads.turn + 1 });
  sums.fill(0);
  for (let i = 0; i < count * 3; i += 3) {
    if (i === 3 * from) i = 3 * to;
    if (i >= 3 * count) break;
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
  for (let i = 0; i < pools.length; i += poolLanes) {
    const u = pools[i] - left, v = pools[i + 2] - top, wide = pools[i + 3];
    if (u > -wide && v > -wide && u < 2 * size + wide && v < 2 * size + wide)
      addLamp(u, v, pools[i + 1], wide, pools[i + 4], pools[i + 5]);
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
  // The doors of a new tile take a millisecond or more: one tile a frame.
  let fresh = 0;
  for (const tile of shops.doors.values()) {
    if (!doorCache.has(tile.walls) && fresh++) { shops.stale = true; continue; }
    const lamps = doorPoints(tile);
    for (let i = 0; i < lamps.length; i += doorLanes) {
      const u = lamps[i] - left, v = lamps[i + 2] - top;
      if (u > 0 && v > 0 && u < 2 * size && v < 2 * size)
        addLamp(u, v, lamps[i + 1], lamps[i + 3], lamps[i + 4], lamps[i + 5]);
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
      // The way to the light has room for 18 metres. From further off only its direction counts.
      const way = d2 > reach * reach ? w * reach / Math.sqrt(d2) : w;
      const k = 4 * (b * size + a);
      sums[k] += dx * way;
      sums[k + 1] += dz * way;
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
