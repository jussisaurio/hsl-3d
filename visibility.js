// Bound every possible terrain height before sampling it. The elevation
// grid is 0..118.4 m. Include bridge offsets for walkers and roundoff.
// The precise sphere test still runs on survivors.
export function outsideView(planes, x, z, raise, radius) {
  for (let i = 0; i < 4; i++) {
    const { normal, constant } = planes[i];
    const y = raise + (normal.y > 0 ? 121 : 0);
    if (normal.x*x + normal.y*y + normal.z*z + constant < -radius - .001)
      return true;
  }
  return false;
}

// What of the crowd can be seen in a picture, for simulation/foot-traffic.js: from the eye
// and in the glass that mirrors the street. Without the planes of both nobody can say.
export function crowdSight(eye, { planes }, mirror) {
  if (mirror && !mirror.planes) return;
  return { eye, sees: (x, z, raise) => !outsideView(planes, x, z, raise, 4) || !!mirror && !outsideView(mirror.planes, x, z, raise, 4) };
}

// A tile centre can be almost 860 m from a camera touching its corner.
export function tileDistance(eye, tile, size) {
  const x = eye.x - tile.x * size,
    z = eye.z - tile.y * size;
  return Math.hypot(Math.max(-x, x - size, 0), Math.max(-z, z - size, 0));
}

// Retire outgoing resources only when their slots are needed. The caller
// binds replacements and restores all displaced base geometry in one turn.
export function retireSurplus(resident, wanted, remove) {
  let extra = resident.size - wanted.size;
  if (extra <= 0) return;
  for (const key of resident.keys()) {
    if (wanted.has(key)) continue;
    remove(key);
    if (--extra === 0) break;
  }
}

// A low, oblique camera can be a whole block away from its orbit centre.
// Move the street simulation towards the eye at grazing angles.
export function streetFocus(out, x, z, range, eye) {
  const horizontal = Math.hypot(eye.x - x, eye.z - z);
  const height = Math.sqrt(
    Math.max(0, range * range - horizontal * horizontal),
  );
  const k = Math.min(
    1,
    Math.max(0, (horizontal / Math.max(1, range) - 0.78) / 0.2),
  );
  const blend = k * k * (3 - 2 * k);
  out.x = x + (eye.x - x) * blend;
  out.z = z + (eye.z - z) * blend;
  out.range = range + (Math.min(range, height * 2 + 35) - range) * blend;
  return out;
}

// The intermediate walker mesh is built with a 6 mm absolute error limit.
// Keep its projected error below a third of a pixel on approach. The 20%
// exit margin keeps small changes in camera position from switching meshes.
export const walkerMeshError = 0.006;
export function walkerDetailRange(height, projectionY) {
  const focalPixels = 0.5 * height * projectionY;
  return 3 * walkerMeshError * focalPixels;
}

// Where a figure is 8 pixels tall. Three centimetres are a seventh of one there.
export function walkerCoarseRange(fineRange) {
  return (1.75 * fineRange) / (3 * walkerMeshError) / 8;
}

// Keep the full silhouette and wardrobe for figures over 40 pixels tall.
// Bound the transition to the existing street band at either extreme.
export function walkerWardrobeRange(fineRange) {
  const focalPixels = fineRange / (3 * walkerMeshError);
  return Math.min(52, Math.max(36, (1.75 * focalPixels) / 40));
}
