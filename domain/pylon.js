// The pylon of Kruunuvuorensilta. In a file of its own, because the opening
// needs it without the other monuments.
export const pylon = Object.freeze({ x: 3480.6, z: 5.9 });
// Its foot as seen from a vehicle, for the camera behind one.
export function pylonNear(x, z, range, obstacles) {
  const dx = pylon.x - x, dz = pylon.z - z;
  if (Math.abs(dx) < range && Math.abs(dz) < range) obstacles.push(dx, dz, 3.5);
  return obstacles;
}
