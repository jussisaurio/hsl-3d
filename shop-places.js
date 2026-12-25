import { litFront, mapped } from "./domain/shop-kinds.js";
import { tileSize as size, roofStep } from "./domain/grid.js";
import { recordFloats, shopStep, signRow } from "./wall-record.js";

// Shop windows with a trade and a name stand only where the map has a shop. Lit
// glass without either fills some bays round busy squares. Each place goes to the
// street wall next to it and takes the bays around its own point.
const reach = 7, bays = { 1: 2, 2: 2, 3: 2, 4: 2, 5: 3, 6: 1, 7: 2, 8: 1, 9: 2 };
const streetClass = new Set(["primary", "secondary", "tertiary", "trunk", "minor", "busway"]);
const paths = new Set(["pedestrian", "footway"]);

export function mappedPlaces(layer) {
  const places = [];
  for (let i = 0; i < (layer?.length ?? 0); i++) {
    const f = layer.feature(i), shop = mapped(f);
    if (!shop) continue;
    const { x, y } = f.loadGeometry()[0][0], k = size / f.extent;
    places.push({ x: x * k, z: y * k, ...shop });
  }
  return places;
}

// Coarse map of carriageways and pedestrian streets, in eight-metre cells.
const cell = 8, across = Math.ceil(size / cell) + 8;
const at = (x, z) => (Math.floor(z / cell) + 4) * across + Math.floor(x / cell) + 4;
export function streetMap(layer) {
  const map = new Uint8Array(across * across);
  const mark = (x, z) => { if (x > -30 && z > -30 && x < size + 30 && z < size + 30) map[at(x, z)] = 1; };
  for (let i = 0; i < (layer?.length ?? 0); i++) {
    const f = layer.feature(i), { class: group, subclass, brunnel } = f.properties;
    if (brunnel || !(streetClass.has(group) || (group === "path" && paths.has(subclass)))) continue;
    const k = size / f.extent;
    for (const ring of f.loadGeometry())
      for (let j = 1; j < ring.length; j++) {
        const a = ring[j - 1], b = ring[j], dx = (b.x - a.x) * k, dz = (b.y - a.y) * k;
        const n = Math.max(1, Math.ceil(Math.hypot(dx, dz) / 4));
        for (let t = 0; t <= n; t++) mark(a.x * k + (dx * t) / n, a.y * k + (dz * t) / n);
      }
  }
  return map;
}

export const onStreet = (map, x, z) => (map[at(x, z)] & 1) === 1;

// The same cells for the ground inside mapped squares.
const least = 1500, square = 2;
function markSquares(map, layer) {
  for (let i = 0; i < (layer?.length ?? 0); i++) {
    const f = layer.feature(i), { class: group, subclass, brunnel } = f.properties;
    if (f.type !== 3 || brunnel || group !== "path" || subclass !== "pedestrian") continue;
    const k = size / f.extent, rings = f.loadGeometry().map((ring) => ring.map((p) => [p.x * k, p.y * k]));
    let area = 0, west = size, east = 0, north = size, south = 0;
    for (const ring of rings) for (let j = 0; j < ring.length; j++) {
      const [x, z] = ring[j], [u, v] = ring[(j + 1) % ring.length];
      area += x * v - u * z;
      west = Math.min(west, x); east = Math.max(east, x); north = Math.min(north, z); south = Math.max(south, z);
    }
    if (Math.abs(area) < 2 * least) continue;
    for (let z = Math.max(0, north) + cell / 2; z < Math.min(size, south); z += cell)
      for (let x = Math.max(0, west) + cell / 2; x < Math.min(size, east); x += cell) {
        let odd = false;
        for (const ring of rings) for (let j = 0; j < ring.length; j++) {
          const [a, b] = ring[j], [u, v] = ring[(j + 1) % ring.length];
          if (b > z !== v > z && x < (u - a) * (z - b) / (v - b) + a) odd = !odd;
        }
        if (odd) map[at(x, z)] |= square;
      }
  }
  return map;
}
// Open ground from the wall to such a square, over a street if one lies between.
function facesSquare(x, z, nx, nz, map, heights) {
  const cells = Math.sqrt(heights.length);
  for (let d = 4; d <= 46; d += 3) {
    const a = x + nx * d, b = z + nz * d;
    if (a < 0 || b < 0 || a >= size || b >= size) return false;
    if (heights[Math.min(cells - 1, Math.floor(b / roofStep)) * cells + Math.min(cells - 1, Math.floor(a / roofStep))] > 3) return false;
    if (map[at(a, b)] & square) return true;
  }
  return false;
}
// Bays of a wall on a busy square that stay lit after closing time: groups of one
// to three with dark ones between. Busy is where the map has shops all around.
const busy = 8, around = 110;
function litBays(front, places, map, heights) {
  const [r, o, x0, z0] = front, count = r[o + 16], bay = r[o + 17], margin = (r[o + 6] - count * bay) / 2, lit = [];
  const spot = (u) => [x0 + r[o + 4] * u, z0 + r[o + 5] * u], [x, z] = spot(r[o + 6] / 2);
  let near = 0;
  for (const p of places) if (Math.hypot(p.x - x, p.z - z) < around + r[o + 6] / 2) near++;
  if (near < busy) return lit;
  for (let c = 0; c < count;) {
    const dice = Math.abs(Math.sin((c + 1) * 12.9898 + r[o + 3] * 78.233) * 43758.5453) % 1, wide = 1 + Math.floor(dice * 7 % 3);
    if (dice < 0.7 && facesSquare(...spot(margin + (c + 0.5) * bay), r[o + 5], -r[o + 4], map, heights)) lit.push([c, wide]);
    c += wide + (dice > 0.45 ? 1 : 0);
  }
  return lit;
}

// Open ground from the wall to a street. Courtyards end at another wing.
function facesStreet(x, z, nx, nz, streets, heights) {
  const cells = Math.sqrt(heights.length);
  for (let d = 4; d <= 26; d += 2) {
    const a = x + nx * d, b = z + nz * d;
    if (a < 0 || b < 0 || a >= size || b >= size) return false;
    if (heights[Math.min(cells - 1, Math.floor(b / roofStep)) * cells + Math.min(cells - 1, Math.floor(a / roofStep))] > 3) return false;
    if (onStreet(streets, a, b)) return true;
  }
  return false;
}

// The door of the house keeps its bay. Same rule as holeAt in the shader.
export const isEntry = (col, count, seed) =>
  count > 1 && (((col - Math.floor((seed * 7.7 % 1) * Math.min(count, 6))) % 6) + 6) % 6 === 0;

// `sets` lists [records, x, z] with the origin of each table inside the tile.
// Returns four floats for each bay of the walls that have a shop. A record
// carries the first of them, plus one, in its style: see shopAt.
export function placeShops(places, sets, roads, heights) {
  const streets = markSquares(streetMap(roads), roads), walls = new Map(), signs = [], fronts = [];
  // Whole storeys above a street level, standing on the pavement.
  for (const [r, ox, oz] of sets)
    for (let o = 0; o < r.length; o += recordFloats)
      if (r[o + 12] > 0 && r[o + 21] <= 1.2 && r[o + 6] >= 2.1) fronts.push([r, o, ox + r[o], oz + r[o + 1]]);
  for (const place of places) {
    const near = [];
    for (const front of fronts) {
      const [r, o, x0, z0] = front, tx = r[o + 4], tz = r[o + 5], dx = place.x - x0, dz = place.z - z0;
      const u = dx * tx + dz * tz, out = dx * tz - dz * tx;
      const off = Math.abs(out) + Math.max(0, -u, u - r[o + 6]) * 2;
      if (off < reach && out < 4) near.push({ front, off, u: Math.min(r[o + 6] - 0.5, Math.max(0.5, u)) });
    }
    const wall = near.sort((a, b) => a.off - b.off).find(({ front: [r, o, x0, z0], u }) =>
      facesStreet(x0 + r[o + 4] * u, z0 + r[o + 5] * u, r[o + 5], -r[o + 4], streets, heights));
    if (!wall) continue;
    if (!walls.has(wall.front)) walls.set(wall.front, []);
    walls.get(wall.front).push({ ...place, u: wall.u });
  }
  const cells = [];
  if (places.length) for (const front of fronts) if (!walls.has(front)) walls.set(front, []);
  for (const [front, found] of walls) {
    const [r, o] = front;
    const count = r[o + 16], bay = r[o + 17], margin = (r[o + 6] - count * bay) / 2, owner = new Array(count).fill(null);
    const free = (c) => c >= 0 && c < count && !owner[c] && !isEntry(c, count, r[o + 3]);
    found.sort((a, b) => a.u - b.u);
    for (const p of found) {
      const col = Math.min(count - 1, Math.max(0, Math.floor((p.u - margin) / bay)));
      const own = [0, -1, 1, -2, 2].map((d) => col + d).find(free);
      if (own === undefined) continue;
      owner[own] = p;
      p.from = p.to = own;
    }
    // Then let each grow over free bays until it has a usual front.
    const step = bay < 2 ? 2 : 1;
    for (let round = 1; round < 6; round++)
      for (const p of found) {
        if (p.from === undefined || p.to - p.from + 1 >= bays[p.kind] * step) continue;
        const next = free(p.to + 1) ? ++p.to : free(p.from - 1) ? --p.from : -1;
        if (next >= 0) owner[next] = p;
      }
    for (const [from, wide] of litBays(front, places, streets, heights)) {
      if (!free(from)) continue;
      let to = from;
      while (to + 1 < from + wide && free(to + 1)) to++;
      const p = { kind: litFront, from, to };
      for (let c = from; c <= to; c++) owner[c] = p;
    }
    if (!owner.some(Boolean)) continue;
    r[o + 11] += shopStep * (cells.length / 4 + 1);
    for (let c = 0; c < count; c++) {
      const p = owner[c];
      if (!p) { cells.push(0, 0, 0, 0); continue; }
      if (p.slot === undefined) p.slot = p.sign ? signs.push(p.sign) - 1 : -1;
      // Sign numbers become places on the sheet once it is painted.
      cells.push(p.kind + 16 * (c - p.from) + 256 * (p.to - p.from + 1), p.slot, 0, 0);
    }
  }
  return { cells: Float32Array.from(cells), signs };
}

// Names on one small sheet for the tile. Rows are 24 pixels, and what does
// not fit within the limit stays off the wall.
export const signWidth = 1024, signLimit = 2048 * 1024;
const letterings = [
  ["500 17px Georgia, 'Times New Roman', serif", "1px"], ["600 16px 'Avenir Next', 'Helvetica Neue', Arial, sans-serif", "0.6px"],
  ["italic 500 18px Georgia, 'Times New Roman', serif", "0.3px"], ["500 16px 'Gill Sans', 'Trebuchet MS', Verdana, sans-serif", "1.6px"],
];
export function paintSigns(cells, signs) {
  if (!signs.length) return null;
  const probe = new OffscreenCanvas(8, 8).getContext("2d"), slots = [];
  const wide = signs.length > 260 ? 2 * signWidth : signWidth, rows = signLimit / wide / signRow | 0;
  let x = 0, row = 0;
  for (const [i, text] of signs.entries()) {
    [probe.font, probe.letterSpacing] = letterings[(text.length * 7 + text.charCodeAt(0)) % 4];
    const w = Math.min(320, Math.ceil(probe.measureText(text).width) + 8);
    if (x + w > wide) { x = 0; row++; }
    if (row >= rows) break;
    slots[i] = [x, row, w];
    x += w;
  }
  const height = Math.min(rows, row + 1) * signRow, canvas = new OffscreenCanvas(wide, height);
  const g = canvas.getContext("2d", { willReadFrequently: true });
  g.fillStyle = "#fff";
  g.textBaseline = "middle";
  for (const [i, [a, b, w]] of slots.entries()) {
    [g.font, g.letterSpacing] = letterings[(signs[i].length * 7 + signs[i].charCodeAt(0)) % 4];
    g.fillText(signs[i], a + 4, b * signRow + signRow / 2 + 1, w - 8);
  }
  const pixels = g.getImageData(0, 0, wide, height).data, data = new Uint8Array(wide * height);
  for (let i = 0; i < data.length; i++) data[i] = pixels[i * 4 + 3];
  for (let i = 0; i < cells.length; i += 4) {
    const slot = cells[i] ? slots[cells[i + 1]] : null;
    cells.set(slot ?? [0, 0, 0], i + 1);
  }
  return { data, width: wide, height };
}
