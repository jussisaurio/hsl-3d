import { classifyRings } from "@mapbox/vector-tile";
import { readFinish } from "./building-style.js";
import { kindTable } from "./building-kind.js";
import { tileSize } from "./domain/grid.js";

export const defaultBuildingHeight = 9;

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
export function* buildingFootprints(layer, { key, finishes, ridges, kinds } = {}) {
  let count = 0;
  const kindOf = kindTable(kinds);
  for (let i = 0; i < layer?.length; i++) {
    const feature = layer.feature(i);
    const { hide_3d, render_height, render_min_height } = feature.properties;
    const height = render_height || defaultBuildingHeight;
    const base = render_min_height || 0;
    if (hide_3d || height <= base) continue;
    for (const rings of classifyRings(feature.loadGeometry())) {
      const id = count++;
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
}
