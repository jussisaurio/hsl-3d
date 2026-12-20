import { latitude, longitude, xOf, zOf } from "./domain/grid.js";
// Fixed 128² FMI CRS:84 grid. Edges are west/north inclusive.
export function cellAt(lat, lon) {
  if (!(lat > 59.8 && lat <= 60.7 && lon >= 24 && lon < 25.8)) return -1;
  const col = Math.floor(((lon - 24) * 128) / 1.8);
  const row = Math.floor(((60.7 - lat) * 128) / 0.9);
  return col < 128 && row < 128 ? row * 128 + col : -1;
}
export function cameraCell(x, z) {
  return cellAt(latitude(z), longitude(x));
}
export const worldX = col => xOf(24 + (col * 1.8) / 128);
export const worldZ = row => zOf(60.7 - (row * 0.9) / 128);
export function destination(cell, limits) {
  if (!limits || !Number.isInteger(cell) || cell < 0 || cell >= 16384)
    return null;
  const x = worldX((cell % 128) + 0.5);
  const z = worldZ(Math.floor(cell / 128) + 0.5);
  return x >= limits[0] + 250 &&
    x <= limits[1] - 250 &&
    z >= limits[2] + 250 &&
    z <= limits[3] - 250
    ? { x, z }
    : null;
}
