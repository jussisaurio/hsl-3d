// The source tile set is Web Mercator. Scene coordinates are metres
// east (+X) and south (+Z) of the Central Station tile's NW corner.
// Local tile ranges are half-open. Asset names use absolute tile indices.
export const zoom = 14;
export const originX = 9327,
  originZ = 4742;
export const tileSize = 1216;
export const bounds = Object.freeze({
  west: -23,
  east: 17,
  north: -22,
  south: 10,
});
export const limits = Object.freeze([
  bounds.west * tileSize,
  bounds.east * tileSize,
  bounds.north * tileSize,
  bounds.south * tileSize,
]);
export const tilesAcross = 2 ** zoom;
const half = tilesAcross / 2;

export function project(lat, lon) {
  return [
    ((lon / 360) * tilesAcross + half - originX) * tileSize,
    (half * (1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) -
      originZ) *
      tileSize,
  ];
}
export function unproject(x, z) {
  return [
    (Math.atan(Math.sinh(Math.PI * (1 - (originZ + z / tileSize) / half))) *
      180) /
      Math.PI,
    ((x / tileSize + originX - half) * 360) / tilesAcross,
  ];
}
export function tileKey(column, row) {
  return originX + column + "-" + (originZ + row);
}
export function keyAt(x, z) {
  return tileKey(Math.floor(x / tileSize), Math.floor(z / tileSize));
}
export const stationTile = tileKey(0, 0);
