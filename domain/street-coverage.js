import { bounds, tileKey, tileSize } from "./grid.js";
import { bundledTile, regionalTileURL } from "./map-source.js";

// Distances are measured to tile centres. Keep the immediate neighbourhood
// in all directions so turning around doesn't require a new street load.
const allDirections = 1300;
// `less` is for a phone that has lost its card, see gpu/card.js.
export const streetRadius = (quality, less) => (less ? 1500 : quality < 0.8 ? 2450 : 3650);
// What is loaded stays through a slow spell, only requests follow the quality. A phone
// keeps less. But it must keep all that it asks for: a good one asked for blocks up to
// 3650 m away and let go of them at 3400, so it loaded the same ones with every picture.
export const retirementRange = (quality, compact, less) => less ? streetRadius(quality, less) + 300 :
  Math.max(streetRadius(compact ? 0 : 1) + 950, streetRadius(quality) + 300);

export function streetRequests({
  x,
  z,
  radius,
  quality,
  compact,
  visible,
  terrainReady,
}) {
  const west = Math.max(bounds.west, Math.floor((x - radius) / tileSize));
  const east = Math.min(bounds.east, Math.floor((x + radius) / tileSize) + 1);
  const north = Math.max(bounds.north, Math.floor((z - radius) / tileSize));
  const south = Math.min(bounds.south, Math.floor((z + radius) / tileSize) + 1);
  const requests = [];
  for (let column = west; column < east; column++) {
    const cx = (column + 0.5) * tileSize;
    for (let row = north; row < south; row++) {
      const cz = (row + 0.5) * tileSize;
      const range = Math.hypot(cx - x, cz - z);
      if (range > radius || (range > allDirections && !visible(cx, cz)))
        continue;
      if (!terrainReady(column, row, range)) continue;
      const key = tileKey(column, row);
      const local = bundledTile(column, row);
      requests.push({
        key,
        x: column,
        y: row,
        range,
        quality,
        compact,
        local,
        url: local ? "/tiles/" + key + ".pbf" : regionalTileURL(column, row),
      });
    }
  }
  return requests;
}
