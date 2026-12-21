// Vertical field of view in degrees. Near clipping planes and ranges in metres.
export const regionalStart = 3900;
export const mapLens = Object.freeze({ fov: 45, near: 1 });
export const cabinLens = Object.freeze({ fov: 74, portrait: 86, near: 0.169 });
export const roofLens = Object.freeze({ fov: 54, near: 0.169 });

export function verticalSpan(fov = mapLens.fov) {
  return 2 * Math.tan((fov * Math.PI) / 360);
}
export const mapSpan = verticalSpan();

export function metresPerPixel(range, height, fov = mapLens.fov) {
  return (range * verticalSpan(fov)) / height;
}

export function rangeForScale(scale, height, fov = mapLens.fov) {
  return (scale * height) / verticalSpan(fov);
}

// Angles in radians below the horizon. Keep a small horizontal component
// at the pole so camera lookAt retains a defined compass heading.
export const overheadPitch = 1.5707;
export const obliquePitch = 0.76;
export const overheadView = (pitch, regional) => regional || pitch > 1.5;

// Tilt progressively into the overhead regional view.
// Leave a horizontal component so the compass still has a bearing.
export const regionalTiltStart = 2300;
export function mapPitch(elevation, distance) {
  const t = Math.min(
    1,
    Math.max(
      0,
      (distance - regionalTiltStart) / (regionalStart - regionalTiltStart),
    ),
  );
  return elevation + (Math.PI / 2 - 0.000001 - elevation) * t * t * (3 - 2 * t);
}
