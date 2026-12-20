import { limits, originX, originZ, tileKey, tileSize, zoom } from "./grid.js";

// A rectangular cutout in scene metres. Texture coordinates increase east
// and south, matching canvas and the source XYZ tiles.
export function mapFrame(west, north, width, height = width) {
  if (
    ![west, north, width, height].every(Number.isFinite) ||
    width <= 0 ||
    height <= 0
  )
    throw new RangeError("Invalid map bounds");
  return Object.freeze({
    west,
    north,
    width,
    height,
    u: (x) => (x - west) / width,
    v: (z) => (z - north) / height,
    x: (u) => west + u * width,
    z: (v) => north + v * height,
  });
}

export const regionalMap = mapFrame(
  limits[0],
  limits[2],
  limits[1] - limits[0],
  limits[3] - limits[2],
);
export const archiveMap = mapFrame(-3600, -7800, 12000);
export const puzzleMap = mapFrame(-2150, -1800, 5200);

export function rasterTiles(frame, level = zoom) {
  const scale = 2 ** (zoom - level);
  const size = tileSize * scale;
  return {
    size,
    scale,
    west: Math.floor((originX + frame.west / tileSize) / scale),
    north: Math.floor((originZ + frame.north / tileSize) / scale),
    east: Math.ceil((originX + frame.x(1) / tileSize) / scale),
    south: Math.ceil((originZ + frame.z(1) / tileSize) / scale),
  };
}

export function mapTiles(frame) {
  const bounds = rasterTiles(frame);
  const result = [];
  for (let row = bounds.north; row < bounds.south; row++)
    for (let col = bounds.west; col < bounds.east; col++) {
      const i = col - originX,
        j = row - originZ;
      result.push({
        key: tileKey(i, j),
        u: frame.u(i * tileSize),
        v: frame.v(j * tileSize),
        width: tileSize / frame.width,
        height: tileSize / frame.height,
      });
    }
  return result;
}
