import { surveyBounds } from "./survey-view.js";
import { vertexStride } from "./domain/street-strips.js";
import { drape } from "./surface.js";
import { airLines } from "./air-lines.js";

import { meshSphere } from "./mesh-sphere.js";
export { meshSphere };

export function roadMesh(strips, grid, surface, cut) {
  const { road, index, marks } = drape(strips, grid, true, surface, cut);
  return {
    road,
    index,
    bounds: meshSphere(road, vertexStride),
    // The strips are drawn in parts, from mark to mark. Each has boxes of its own.
    parts: [0, ...marks, index.length].slice(1).map((end, i) => ({ start: marks[i - 1] ?? 0, count: end - (marks[i - 1] ?? 0) }))
      .map(({ start, count }) => ({ start, count, boxes: surveyBounds(road, vertexStride, index.subarray(start, start + count)) })),
    lines: airLines(road, index),
  };
}
