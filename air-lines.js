import { strip, typeUnit, metresToMm, vertexStride } from "./domain/street-strips.js";

// What a street strip still shows from high above: the tracks of trains, and the
// lane marks of a road wide enough to have them.
export const largeRoad = 4;
const isTrack = (kind) => kind === strip.railway || kind === strip.terminal;
export function lineKind(code) {
  const kind = Math.floor(code / typeUnit), half = (code % typeUnit) / metresToMm;
  return isTrack(kind) || (kind === strip.road && half >= largeRoad);
}

// At a turnout the map draws both tracks on one line before they part. Every
// line brightens the ground, so the shared stretch must be drawn once only.
const cell = 16, near = 1, turn = 0.2;
function sharedTracks(road) {
  const cells = new Map();
  // Side and distance along the strip are linear over a triangle.
  function plane(a, b, c) {
    const x = road[a], z = road[a + 2];
    const ux = road[b] - x, uz = road[b + 2] - z, vx = road[c] - x, vz = road[c + 2] - z;
    const area = ux * vz - uz * vx;
    if (Math.abs(area) < 1e-6) return;
    const slope = (k) => {
      const u = road[b + k] - road[a + k], v = road[c + k] - road[a + k];
      return [(u * vz - v * uz) / area, (v * ux - u * vx) / area];
    };
    return { x, z, ux, uz, vx, vz, area, side: road[a + 3], along: road[a + 4], across: slope(3), forth: slope(4) };
  }
  return function repeated(a, b, c) {
    const t = plane(a, b, c);
    if (!t) return true;
    // The point of the centre line beside the middle of the triangle.
    const side = (road[a + 3] + road[b + 3] + road[c + 3]) / 3;
    const [nx, nz] = t.across, steep = nx * nx + nz * nz;
    const x = (road[a] + road[b] + road[c]) / 3 - side * nx / steep;
    const z = (road[a + 2] + road[b + 2] + road[c + 2]) / 3 - side * nz / steep;
    const along = t.along + (x - t.x) * t.forth[0] + (z - t.z) * t.forth[1];
    for (const o of cells.get(Math.floor(x / cell) + 4096 * Math.floor(z / cell)) ?? []) {
      const dx = x - o.x, dz = z - o.z;
      const u = (dx * o.vz - dz * o.vx) / o.area, v = (dz * o.ux - dx * o.uz) / o.area;
      if (u < 0 || v < 0 || u + v > 1) continue;
      const off = o.side + dx * o.across[0] + dz * o.across[1];
      const there = o.along + dx * o.forth[0] + dz * o.forth[1];
      // The other half of the same piece of track has the same numbers.
      if (Math.abs(off) < 0.02 && Math.abs(there - along) < 0.5) continue;
      if (Math.abs(off) < near && Math.abs(nx * o.across[1] - nz * o.across[0]) < turn) return true;
    }
    const xs = [road[a], road[b], road[c]], zs = [road[a + 2], road[b + 2], road[c + 2]];
    for (let i = Math.floor(Math.min(...xs) / cell); i <= Math.floor(Math.max(...xs) / cell); i++)
      for (let j = Math.floor(Math.min(...zs) / cell); j <= Math.floor(Math.max(...zs) / cell); j++) {
        const key = i + 4096 * j, list = cells.get(key);
        if (list) list.push(t); else cells.set(key, [t]);
      }
    return false;
  };
}
// The strips lie draped over the terrain already. Views from the air borrow
// their vertices and bring only this list of triangles. The tracks come first, since
// the marks of roads are not always worth drawing.
export function airLines(road, index) {
  let n = 0, last = index.length;
  const kept = new index.constructor(index.length), repeated = sharedTracks(road);
  for (let i = 0; i < index.length; i += 3) {
    const code = road[index[i] * vertexStride + 5];
    if (!lineKind(code)) continue;
    if (!isTrack(Math.floor(code / typeUnit))) {
      last -= 3;
      for (const k of [0, 1, 2]) kept[last + k] = index[i + k];
      continue;
    }
    if (repeated(index[i] * vertexStride, index[i + 1] * vertexStride, index[i + 2] * vertexStride)) continue;
    kept[n++] = index[i];
    kept[n++] = index[i + 1];
    kept[n++] = index[i + 2];
  }
  kept.copyWithin(n, last);
  return kept.slice(0, n + index.length - last);
}
