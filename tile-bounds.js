import { surveyBounds } from "./survey-view.js";
import { vertexStride } from "./domain/street-strips.js";
import { drape } from "./surface.js";
import { airLines } from "./air-lines.js";

import { meshSphere } from "./mesh-sphere.js";
export { meshSphere };

export function roadMesh(strips, grid, surface, cut) {
  const { road, index } = drape(strips, grid, true, surface, cut);
  return {
    road,
    index,
    bounds: meshSphere(road, vertexStride),
    boxes: surveyBounds(road, vertexStride, index),
    lines: airLines(road, index),
  };
}
