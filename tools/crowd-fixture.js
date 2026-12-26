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
