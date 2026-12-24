import { buildingFootprints } from "./building-footprints.js";
import { tileSize as size, roofStep } from "./domain/grid.js";
import { streetMap, onStreet } from "./shop-places.js";

// The mapped footprints of a tile, by place. Each carries what the city
// register says about the house: its age, material and use, as one finish, and
// what it is for if nobody lives there.
const cell = 64, across = Math.ceil(size / cell) + 2;
const slot = (x, z) => (Math.floor(z / cell) + 1) * across + Math.floor(x / cell) + 1;

export function buildingRegister(layer, finishes, kinds, heights) {
  const cells = new Map();
  for (const { id, feature, rings, finish, kind } of buildingFootprints(layer, { finishes, kinds, heights })) {
    const k = size / feature.extent;
    let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
    for (const { x, y } of rings[0]) {
      x0 = Math.min(x0, x * k); x1 = Math.max(x1, x * k);
      z0 = Math.min(z0, y * k); z1 = Math.max(z1, y * k);
    }
    const house = { id, finish, kind, rings, k, x0, x1, z0, z1 };
    for (let z = Math.max(-1, Math.floor(z0 / cell)); z <= Math.min(across - 2, Math.floor(z1 / cell)); z++)
      for (let x = Math.max(-1, Math.floor(x0 / cell)); x <= Math.min(across - 2, Math.floor(x1 / cell)); x++) {
        const at = slot(x * cell, z * cell);
        if (!cells.has(at)) cells.set(at, []);
        cells.get(at).push(house);
      }
  }
  // In metres from the corner of the tile.
  return (x, z) => cells.get(slot(x, z))?.find((h) => {
    if (x < h.x0 || x > h.x1 || z < h.z0 || z > h.z1) return false;
    let inside = false;
    for (const ring of h.rings)
      for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
        const a = ring[i], b = ring[j];
        if (a.y * h.k > z !== b.y * h.k > z && x < h.k * (a.x + (z / h.k - a.y) * (b.x - a.x) / (b.y - a.y))) inside = !inside;
      }
    return inside;
  });
}

// What lies in front of a wall. A courtyard ends at another wing before any
// street. A party wall has the neighbour against it, and shows only where it
// rises above his roof.
export const outlook = Object.freeze({ street: 0, yard: 1, party: 2 });
export function wallOutlook(roads, heights, find) {
  const streets = streetMap(roads), side = Math.sqrt(heights.length);
  const roof = (x, z) => x < 0 || z < 0 || x >= size || z >= size ? -1 :
    heights[Math.min(side - 1, Math.floor(z / roofStep)) * side + Math.min(side - 1, Math.floor(x / roofStep))];
  function look(x, z, nx, nz, top) {
    const beside = find(x + nx * 0.9, z + nz * 0.9), own = beside && find(x - nx * 0.9, z - nz * 0.9);
    if (own && beside.id !== own.id && !(own.kind?.one && own.kind === beside.kind) && beside.finish?.code !== own.finish?.code && roof(x + nx * 2.4, z + nz * 2.4) > top - 9) return outlook.party;
    return enclosed(x, z, nx, nz) ? outlook.yard : outlook.street;
  }
  // Another wing before any street.
  function enclosed(x, z, nx, nz, reach = 34) {
    for (let d = 4; d <= reach; d += 2) {
      const a = x + nx * d, b = z + nz * d, h = roof(a, b);
      if (h < 0 || onStreet(streets, a, b)) return false;
      if (h > 3) return true;
    }
    return false;
  }
  // Start and direction of the wall, its length and its top, all in the tile.
  return (x, z, tx, tz, width, top) => {
    const seen = [0, 0, 0];
    for (const t of [0.2, 0.5, 0.8]) seen[look(x + tx * width * t, z + tz * width * t, tz, -tx, top)]++;
    if (seen[outlook.party] > 1) return outlook.party;
    if (seen[outlook.street]) return outlook.street;
    // A villa in its garden has houses across from it too, but the street
    // shows between them on one side or the other.
    const cx = x + tx * width * 0.5, cz = z + tz * width * 0.5, k = Math.SQRT1_2;
    return enclosed(cx, cz, (tz + tx) * k, (tz - tx) * k, 48) && enclosed(cx, cz, (tz - tx) * k, (-tx - tz) * k, 48) ? outlook.yard : outlook.street;
  };
}
