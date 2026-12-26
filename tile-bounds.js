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

// The lines for views from the air with corners of their own. They use a few of those
// of the strips, and would keep all of them on the card where no strip is drawn.
export function ownCorners(road, index, stride) {
  const swap = new Map();
  for (const i of index) if (!swap.has(i)) swap.set(i, swap.size);
  const corners = new Float32Array(swap.size * stride);
  for (const [from, to] of swap) corners.set(road.subarray(from * stride, (from + 1) * stride), to * stride);
  return { corners, index: new (swap.size > 65535 ? Uint32Array : Uint16Array)(Array.from(index, (i) => swap.get(i))) };
}
