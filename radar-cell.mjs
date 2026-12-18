// Fixed 128² FMI CRS:84 grid. Edges are west/north inclusive.
export function cellAt(lat, lon) {
  if (!(lat > 59.8 && lat <= 60.7 && lon >= 24 && lon < 25.8)) return -1;
  const col = Math.floor(((lon - 24) * 128) / 1.8);
  const row = Math.floor(((60.7 - lat) * 128) / 0.9);
  return col < 128 && row < 128 ? row * 128 + col : -1;
}
export function cameraCell(x, z) {
  const lat =
    (Math.atan(Math.sinh(Math.PI * (1 - (4742 + z / 1216) / 8192))) * 180) /
    Math.PI;
  const lon = ((x / 1216 + 9327 - 8192) * 360) / 16384;
  return cellAt(lat, lon);
}
export const worldX = (col) =>
  (((24 + (col * 1.8) / 128) / 360) * 16384 + 8192 - 9327) * 1216;
export const worldZ = (row) =>
  (8192 *
    (1 -
      Math.asinh(Math.tan(((60.7 - (row * 0.9) / 128) * Math.PI) / 180)) /
        Math.PI) -
    4742) *
  1216;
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
