// A box can be rejected by an earlier cull only if a plane rejected
// every point on it. Bound how much each plane's signed distance could
// have increased anywhere in the resident geometry since that cull.
export function surveyEnvelope(padding) {
  if (!(padding >= 0 && Number.isFinite(padding)))
    throw Error("Invalid padding");
  const planes = new Float64Array(24);
  let ready = false;
  return {
    reset(frustum) {
      for (let i = 0; i < 6; i++) {
        const { normal, constant } = frustum.planes[i];
        normal.toArray(planes, i * 4);
        planes[i * 4 + 3] = constant;
      }
      ready = true;
    },
    covers(frustum, bounds) {
      if (!ready) return false;
      for (let i = 0; i < 6; i++) {
        const { normal, constant } = frustum.planes[i];
        const j = i * 4;
        const x = normal.x - planes[j],
          y = normal.y - planes[j + 1],
          z = normal.z - planes[j + 2];
        const increase =
          constant -
          planes[j + 3] +
          x * bounds[x > 0 ? 3 : 0] +
          y * bounds[y > 0 ? 4 : 1] +
          z * bounds[z > 0 ? 5 : 2];
        if (!(increase <= padding)) return false;
      }
      return true;
    },
  };
}
