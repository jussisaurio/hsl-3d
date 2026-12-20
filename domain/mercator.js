import { localTile, originX, originZ, tilesAcross, tileSize } from "./grid.js";

// EPSG:3857 uses metres east and north from the equator and prime meridian.
// The scene's positive Z points south. Preserve full precision for WMS seams.
const circumference = 2 * Math.PI * 6378137;
const tilesPerMetre = tilesAcross / circumference;
const west = originX - tilesAcross / 2;
const north = tilesAcross / 2 - originZ;
const metres = (tiles) => (tiles * circumference) / tilesAcross;

export function projectMercator(easting, northing) {
  return [
    (easting * tilesPerMetre - west) * tileSize,
    (north - northing * tilesPerMetre) * tileSize,
  ];
}

// Local half-open tile bounds to WMS order, minX, minY, maxX, maxY.
export function mercatorBounds(bounds) {
  return [
    metres(west + bounds.west),
    metres(north - bounds.south),
    metres(west + bounds.east),
    metres(north - bounds.north),
  ];
}

export function mercatorTile(key) {
  const [x, z] = localTile(key);
  return mercatorBounds({ west: x, north: z, east: x + 1, south: z + 1 });
}
