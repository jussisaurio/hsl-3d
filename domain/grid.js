// The source tile set is Web Mercator. Scene coordinates are metres
// east (+X) and south (+Z) of the Central Station tile's NW corner.
// Local tile ranges are half-open. Asset names use absolute tile indices.
import grid from "./grid.json" with { type: "json" };
export const { zoom, originX, originZ, tileSize, terrainStep, roofStep } = grid;
export const bundledBounds = Object.freeze(grid.bundledBounds);
export const halfTile = tileSize / 2;
export const bounds = Object.freeze(grid.bounds);
export const limits = Object.freeze([
  bounds.west * tileSize,
  bounds.east * tileSize,
  bounds.north * tileSize,
  bounds.south * tileSize,
]);
export const tilesAcross = 2 ** zoom;
const half = tilesAcross / 2;

export const xOf = (lon) =>
  ((lon / 360) * tilesAcross + half - originX) * tileSize;
export const zOf = (lat) =>
  (half * (1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) -
    originZ) *
  tileSize;
export const latitude = (z) =>
  (Math.atan(Math.sinh(Math.PI * (1 - (originZ + z / tileSize) / half))) *
    180) /
  Math.PI;
export const longitude = (x) =>
  ((x / tileSize + originX - half) * 360) / tilesAcross;
export function project(lat, lon) {
  return [xOf(lon), zOf(lat)];
}
export function unproject(x, z) {
  return [latitude(z), longitude(x)];
}
export function tileKey(column, row) {
  return originX + column + "-" + (originZ + row);
}
export function keyAt(x, z) {
  return tileKey(Math.floor(x / tileSize), Math.floor(z / tileSize));
}
export const stationTile = tileKey(0, 0);

// Asset names use absolute XYZ indices. A local row increases southward.
export function localTile(key) {
  const match = /^(\d+)-(\d+)$/.exec(key);
  if (!match) throw new RangeError("Invalid tile key " + key);
  const x = Number(match[1]),
    y = Number(match[2]);
  if (x >= tilesAcross || y >= tilesAcross)
    throw new RangeError("Tile outside grid " + key);
  return [x - originX, y - originZ];
}
