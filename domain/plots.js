import { coverSide } from "./paving-layers.js";
import { tileSize } from "./grid.js";

// What a survey shows on the ground behind the pavements, one file for each tile
// that has been read (bake-plots.js): the kind of ground for every pixel of the
// cover map, and the cars that stand on the plots.
export const plotTiles = new Set([
  "9324-4743", "9324-4744", "9323-4743", "9323-4742", "9324-4742", // Lauttasaari
  "9327-4739", "9326-4739", "9328-4739", "9324-4739", "9325-4739", "9324-4740", // from Meilahti to Kumpula
  "9330-4740", "9330-4742", "9329-4740", "9329-4741", "9330-4741", // the east
  "9323-4739", "9323-4741", "9323-4740", // the west
]);
// Tiles of the streamed map, which are not bundled: only their ground is surveyed. Without
// it the page could but guess what lies where the map is silent.
export const groundTiles = new Set(["9331-4739", "9333-4737", "9333-4736"]); // Siilitie, Myllypuro, Kontula
// Parking is an area the city registers as such: asphalt up to the street, where
// other hard ground beside a street is its pavement.
export const plot = Object.freeze({ green: 0, hard: 1, gravel: 2, rock: 3, parking: 4 });
const side = coverSide, unit = 65535 / tileSize, turn = 256;

// Rows of the map differ little from the one before. Runs of the difference are
// numbers of seven bits a byte, with the difference in the lowest three bits.
export function packPlots({ ground, cars }) {
  const runs = [];
  for (let i = 0; i < ground.length;) {
    const change = (k) => ground[k] ^ (k < side ? 0 : ground[k - side]), first = change(i);
    let end = i + 1;
    while (end < ground.length && change(end) === first) end++;
    let v = (end - i) * 8 + first;
    for (; v > 127; v = Math.floor(v / 128)) runs.push(v % 128 | 128);
    runs.push(v);
    i = end;
  }
  const n = cars.length, bytes = new Uint8Array(4 + runs.length + 5 * n), sorted = [...cars].sort((a, b) => a.x - b.x || a.z - b.z);
  new DataView(bytes.buffer).setUint32(0, runs.length, true);
  bytes.set(runs, 4);
  const planes = bytes.subarray(4 + runs.length);
  for (const [i, { x, z, yaw }] of sorted.entries()) {
    const u = Math.round(x * unit), v = Math.round(z * unit);
    planes[i] = u >> 8; planes[n + i] = u & 255; planes[2 * n + i] = v >> 8; planes[3 * n + i] = v & 255;
    planes[4 * n + i] = Math.round((yaw * turn) / (2 * Math.PI)) & (turn - 1);
  }
  return bytes;
}

export function plotGround(buffer) {
  const bytes = new Uint8Array(buffer), length = new DataView(buffer).getUint32(0, true), ground = new Uint8Array(side * side);
  let at = 4, i = 0;
  while (at < 4 + length) {
    let v = 0, scale = 1, byte;
    do { byte = bytes[at++]; v += (byte & 127) * scale; scale *= 128; } while (byte & 128);
    const change = v & 7;
    for (const end = i + Math.floor(v / 8); i < end; i++) ground[i] = change ^ (i < side ? 0 : ground[i - side]);
  }
  if (i !== ground.length || (bytes.length - at) % 5) throw Error("Invalid plots");
  return ground;
}
// Where cars stand, in metres of the tile, without unpacking the ground.
export function plotCars(buffer) {
  const planes = new Uint8Array(buffer).subarray(4 + new DataView(buffer).getUint32(0, true)), n = planes.length / 5;
  return Array.from({ length: n }, (_, k) => ({
    x: (planes[k] << 8 | planes[n + k]) / unit, z: (planes[2 * n + k] << 8 | planes[3 * n + k]) / unit, yaw: (planes[4 * n + k] * 2 * Math.PI) / turn,
  }));
}
