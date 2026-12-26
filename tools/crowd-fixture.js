import { sampleCrowd } from "../street-population.js";
import { drawCrowd } from "../crowd.js";

export function updateCrowd(
  x,
  z,
  range,
  time,
  eye,
  level,
  frustum,
  mirrorView,
) {
  const crowd = sampleCrowd(
    { x, z, range },
    time,
    undefined,
    level,
  );
  drawCrowd(crowd, { eye, frustum, mirrorView });
  return crowd.actors;
}

// How many bodies are drawn, in whatever form. Each of them has one shadow.
export const bodies = (scene) => scene.children.reduce((sum, mesh) => sum + (mesh.stream && mesh.name !== "shadow" ? mesh.count : 0), 0);
