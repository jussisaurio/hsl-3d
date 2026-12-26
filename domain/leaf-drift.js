import { cover, coverScale, coverSide } from "./paving-layers.js";

// Where fallen leaves come to lie around a tree: which way the nearest edge of
// the paving runs, how far off it is, and what lies on either side. Read once
// from the painted ground classes of the tile when the tree is planted.
export const beds = Object.freeze({ soft: 0, paving: 1, road: 2 });
const bedOf = [];
for (const [name, kind] of Object.entries(cover))
  bedOf[kind] = name === "grass" || name === "rock" ? beds.soft : name === "yard" || name === "ballast" ? beds.road : beds.paving;
// Five or six bits of coverage for each of three channels, see ground-cover.js.
const shifts = [11, 5, 1], tops = [31, 63, 31];
const last = coverSide - 1;
const texel = (map, x, z) => map[Math.min(last, Math.max(0, x)) + coverSide * Math.min(last, Math.max(0, z))];
function bedAt(map, x, z) {
  const u = x * coverScale, v = z * coverScale, i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j;
  const p = texel(map, i, j), q = texel(map, i + 1, j), r = texel(map, i, j + 1), s = texel(map, i + 1, j + 1);
  let kind = 0;
  for (let k = 0; k < 3; k++) {
    const by = shifts[k], top = tops[k];
    if (((p >> by & top) / top * (1 - a) + (q >> by & top) / top * a) * (1 - b) + ((r >> by & top) / top * (1 - a) + (s >> by & top) / top * a) * b > 0.5) kind |= 1 << k;
  }
  return bedOf[kind];
}
// The same from the nearest texel alone. A tile holds a thousand trees and
// more, and most of the way there is nothing to interpolate.
function coarse(map, x, z) {
  const u = Math.min(last, Math.max(0, Math.round(x * coverScale))), v = Math.min(last, Math.max(0, Math.round(z * coverScale)));
  const p = map[u + coverSide * v];
  return bedOf[(p >> 15) | ((p >> 9) & 2) | ((p >> 3) & 4)];
}
const turns = 16, stride = 0.9;
export const reach = 6.3;
const cosines = Float64Array.from({ length: turns }, (_, k) => Math.cos((k * 2 * Math.PI) / turns)), sines = Float64Array.from({ length: turns }, (_, k) => Math.sin((k * 2 * Math.PI) / turns));
// A carriageway this wide is a main street, and the city sweeps it.
const mainStreet = 13;
// `map` is the cover of the tile, x and z are metres from its corner.
export function edgeNear(map, x, z) {
  const here = coarse(map, x, z);
  for (let d = stride; d <= reach; d += stride) {
    // Several ways cross an edge at once. It lies across the middle of them.
    let east = 0, south = 0, first = -1;
    for (let k = 0; k < turns; k++) {
      const c = cosines[k], s = sines[k];
      if (coarse(map, x + c * d, z + s * d) === here) continue;
      if (first < 0) first = k;
      east += c;
      south += s;
    }
    if (first < 0) continue;
    let k = (Math.round((Math.atan2(south, east) * turns) / (2 * Math.PI)) + turns) % turns;
    if (coarse(map, x + cosines[k] * d, z + sines[k] * d) === here) k = first;
    const c = cosines[k], s = sines[k], other = coarse(map, x + c * d, z + s * d);
    let low = Math.max(0, d - stride), high = Math.min(reach, d + 0.5);
    for (let i = 0; i < 4; i++) {
      const middle = (low + high) / 2;
      if (bedAt(map, x + c * middle, z + s * middle) === here) low = middle;
      else high = middle;
    }
    let wide = 0;
    if (other === beds.road) while (wide < mainStreet && coarse(map, x + c * (high + wide + 0.5), z + s * (high + wide + 0.5)) === beds.road) wide++;
    return { turn: k, distance: high, here, beyond: other, swept: wide >= mainStreet };
  }
  return { turn: 0, distance: reach, here, beyond: here, swept: false };
}
// Fifteen bits. tile.worker.js puts them beside what the shade of a tree
// already carries.
// root-shade.js takes them apart.
export const packEdge = ({ turn, distance, here, beyond, swept }) =>
  turn + 16 * Math.min(63, Math.round(distance * 10)) + 1024 * here + 4096 * beyond + 16384 * Number(swept);
