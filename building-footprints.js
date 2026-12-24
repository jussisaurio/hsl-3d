import { classifyRings } from "@mapbox/vector-tile";
import { alphabet, readFinish } from "./building-style.js";
import { kindTable } from "./building-kind.js";
import { tileSize } from "./domain/grid.js";

export const defaultBuildingHeight = 9;

// The map says 5 m wherever nobody has written a height, and counts storeys too
// high elsewhere. What the bakes measured comes as two letters for each
// footprint, in decimetres. Zero leaves the height of the map.
export const heightLetters = (metres) => {
  const n = Math.round(metres * 10);
  if (!(n >= 0 && n < 4096)) throw Error("Height " + metres);
  return alphabet[n >> 6] + alphabet[n & 63];
};
// Tiles from the map service: letters that do not fit their outlines belong to
// another version of the map.
export function fittingHeights(layer, heights) {
  let count = 0;
  for (const _ of buildingFootprints(layer)) count++;
  return heights?.length === 2 * count ? heights : undefined;
}
const measured = (heights, id) => (alphabet.indexOf(heights[2 * id]) * 64 + alphabet.indexOf(heights[2 * id + 1])) / 10;

// Holes wind the other way and take their share off.
function areaOf(rings) {
  let sum = 0;
  for (const ring of rings)
    for (let i = 1; i < ring.length; i++) sum += ring[i - 1].x * ring[i].y - ring[i].x * ring[i - 1].y;
  return Math.abs(sum) / 2;
}

// The on-disk ID is the ordinal of an eligible polygon within its tile.
// Holes belong to their exterior. A multi-polygon feature has several IDs.
// Assign IDs before any consumer-specific culling, including landmark swaps.
export function* buildingFootprints(layer, { key, finishes, ridges, kinds, heights } = {}) {
  let count = 0;
  const kindOf = kindTable(kinds);
  for (let i = 0; i < layer?.length; i++) {
    const feature = layer.feature(i);
    const { hide_3d, render_height, render_min_height } = feature.properties;
    const mapped = render_height || defaultBuildingHeight;
    const base = render_min_height || 0;
    // The IDs count what the map draws, whatever is measured.
    if (hide_3d || mapped <= base) continue;
    for (const rings of classifyRings(feature.loadGeometry())) {
      const id = count++, height = heights && measured(heights, id) || mapped;
      yield {
        id,
        feature,
        rings,
        height,
        base,
        finish:
          finishes == null ? undefined : readFinish(finishes[id], key, id),
        ridge: ridges?.[id],
        kind: kindOf(id, height, areaOf(rings) * (tileSize / feature.extent) ** 2),
      };
    }
  }
  if (finishes != null && finishes.length !== count)
    throw Error("Mismatched building finishes " + key);
  if (heights && heights.length !== 2 * count) throw Error("Mismatched building heights " + key);
}
