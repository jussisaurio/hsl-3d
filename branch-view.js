import { Frustum, Matrix4, Vector3 } from "three";

const current = new Frustum(), clip = new Matrix4(), center = new Vector3();
const margin = 24;
export function branchView(range) {
  const saved = new Frustum(), eye = new Vector3();
  let active;
  function refresh(camera, filter) {
    if (filter) {
      current.setFromProjectionMatrix(clip.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
      // Express plane distances relative to the previous eye so turns
      // cost the same everywhere, including at the survey's boundaries.
      if (active && eye.distanceToSquared(camera.position) < 40 ** 2) {
        let i = 0;
        for (; i < 6; i++) {
          const a = current.planes[i], b = saved.planes[i];
          // Any contributing centre is within range + 40 of that eye.
          const shift = a.distanceToPoint(eye) - b.distanceToPoint(eye);
          if (shift + (range + 40) * a.normal.distanceTo(b.normal) >= margin) break;
        }
        if (i === 6) return false;
      }
      saved.copy(current);
      eye.copy(camera.position);
    }
    const changed = active !== filter || filter;
    active = filter;
    return changed;
  }
  function outside(x, y, z) {
    if (!active) return false;
    center.set(x, y, z);
    for (let i = 0; i < 6; i++)
      if (saved.planes[i].distanceToPoint(center) < -(32 + margin + 1)) return true;
    return false;
  }
  return { refresh, outside };
}
