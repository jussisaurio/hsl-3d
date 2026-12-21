import { classifyRings } from "@mapbox/vector-tile";
import { readFinish } from "./building-style.js";

export const defaultBuildingHeight = 9;

// The on-disk ID is the ordinal of an eligible polygon within its tile.
// Holes belong to their exterior. A multi-polygon feature has several IDs.
// Assign IDs before any consumer-specific culling, including landmark swaps.
export function* buildingFootprints(layer, { key, finishes, ridges } = {}) {
  let count = 0;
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
      };
    }
  }
  if (finishes != null && finishes.length !== count)
    throw Error("Mismatched building finishes " + key);
}
