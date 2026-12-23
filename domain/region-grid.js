import { originX, originZ, tileSize } from "./grid.js";
import { regionalMap, rasterTiles } from "./map-frame.js";

// The shipped backdrop uses XYZ zoom 11. The parent level also ships
// bundled vector tiles for the flat overview. All bounds are half open.
export const regionZoom = 11;
export const regionPixels = 1024;
export const regionGridBounds = rasterTiles(regionalMap, regionZoom);
export const regionSpan = regionGridBounds.size;
export const regionTiles = regionGridBounds.scale;
// The same bounds in scene metres.
export const regionEdge = {
  west: (regionGridBounds.west * regionTiles - originX) * tileSize,
  east: (regionGridBounds.east * regionTiles - originX) * tileSize,
  north: (regionGridBounds.north * regionTiles - originZ) * tileSize,
};
const parent = rasterTiles(regionalMap, regionZoom - 1);

export function bundledVector(level, x, y) {
  const box =
    level === regionZoom
      ? regionGridBounds
      : level === regionZoom - 1
        ? parent
        : null;
  return (
    !!box && x >= box.west && x < box.east && y >= box.north && y < box.south
  );
}

export function regionSheets() {
  const { west, north, east, south } = regionGridBounds;
  const sheets = [];
  for (let x = west; x < east; x++)
    for (let y = north; y < south; y++) {
      const dx = x * regionTiles - originX,
        dz = y * regionTiles - originZ;
      sheets.push({ key: x + "-" + y, dx, dz });
    }
  return sheets;
}
