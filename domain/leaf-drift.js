import { cover, coverScale, coverSide } from "./paving-layers.js";

// Where fallen leaves come to lie around a tree: which way the nearest edge of
// the paving runs, how far off it is, and what lies on either side. Read once
// from the painted ground classes of the tile when the tree is planted.
export const beds = Object.freeze({ soft: 0, paving: 1, road: 2 });
const bedOf = [];
for (const [name, kind] of Object.entries(cover))
  bedOf[kind] = name === "grass" || name === "rock" ? beds.soft : name === "yard" || name === "ballast" ? beds.road : beds.paving;
// Five or six bits of coverage for each of three channels, see ground-cover.js.
const channels = [(p) => (p >> 11) / 31, (p) => ((p >> 5) & 63) / 63, (p) => ((p >> 1) & 31) / 31];
const last = coverSide - 1;
const texel = (map, x, z) => map[Math.min(last, Math.max(0, x)) + coverSide * Math.min(last, Math.max(0, z))];
function bedAt(map, x, z) {
  const u = x * coverScale, v = z * coverScale, i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j;
  const p = texel(map, i, j), q = texel(map, i + 1, j), r = texel(map, i, j + 1), s = texel(map, i + 1, j + 1);
  let kind = 0;
  for (let k = 0; k < 3; k++) {
    const read = channels[k];
    if ((read(p) * (1 - a) + read(q) * a) * (1 - b) + (read(r) * (1 - a) + read(s) * a) * b > 0.5) kind |= 1 << k;
  }
  return bedOf[kind];
}
const turns = 16, stride = 0.5;
export const reach = 6.3;
const ways = Array.from({ length: turns }, (_, k) => [Math.cos((k * 2 * Math.PI) / turns), Math.sin((k * 2 * Math.PI) / turns)]);
// A carriageway this wide is a main street, and the city sweeps it.
const mainStreet = 13;
// `map` is the cover of the tile, x and z are metres from its corner.
export function edgeNear(map, x, z) {
  const here = bedAt(map, x, z);
  for (let d = stride; d <= reach; d += stride)
    for (let k = 0; k < turns; k++) {
      const [c, s] = ways[k];
      if (bedAt(map, x + c * d, z + s * d) === here) continue;
      let low = d - stride, high = d;
      for (let i = 0; i < 3; i++) {
        const middle = (low + high) / 2;
        if (bedAt(map, x + c * middle, z + s * middle) === here) low = middle;
        else high = middle;
      }
      const beyond = bedAt(map, x + c * (high + 0.3), z + s * (high + 0.3));
      const other = beyond === here ? bedAt(map, x + c * d, z + s * d) : beyond;
      let wide = 0;
      if (other === beds.road) while (wide < mainStreet && bedAt(map, x + c * (high + wide + 0.5), z + s * (high + wide + 0.5)) === beds.road) wide++;
      return { turn: k, distance: high, here, beyond: other, swept: wide >= mainStreet };
    }
  return { turn: 0, distance: reach, here, beyond: here, swept: false };
}
// Fifteen bits. tile.worker.js puts them beside what the shade of a tree
// already carries.
// root-shade.js takes them apart.
export const packEdge = ({ turn, distance, here, beyond, swept }) =>
  turn + 16 * Math.min(63, Math.round(distance * 10)) + 1024 * here + 4096 * beyond + 16384 * Number(swept);
