import { strip, typeUnit, metresToMm, vertexStride } from "./domain/street-strips.js";

// What a street strip still shows from high above: the tracks of trains, and the
// lane marks of a road wide enough to have them.
export const largeRoad = 4;
export function lineKind(code) {
  const kind = Math.floor(code / typeUnit), half = (code % typeUnit) / metresToMm;
  return kind === strip.railway || kind === strip.terminal ||
    (kind === strip.road && half >= largeRoad);
}
// The strips lie draped over the terrain already. Views from the air borrow
// their vertices and bring only this list of triangles.
export function airLines(road, index) {
  let n = 0;
  const kept = new index.constructor(index.length);
  for (let i = 0; i < index.length; i += 3) {
    if (!lineKind(road[index[i] * vertexStride + 5])) continue;
    kept[n++] = index[i];
    kept[n++] = index[i + 1];
    kept[n++] = index[i + 2];
  }
  return kept.slice(0, n);
}
