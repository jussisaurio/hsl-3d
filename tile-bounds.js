import { surveyBounds } from "./survey-view.js";
import { drape } from "./surface.js";

import { meshSphere } from "./mesh-sphere.js";
export { meshSphere };

export function roadMesh(strips, grid) {
  const { road, index } = drape(strips, grid, true);
  return { road, index, bounds: meshSphere(road, 6), boxes: surveyBounds(road, 6, index) };
}
