// Suomenlinna church lighthouse. Camera heights are absolute N2000 metres.
export const centre = [2622.58, 2941.96];
export const towerView = [...centre, 56, -2.14, 0.68, 31];
export const axis = [0.88, 0.475];
export const bearing = Math.atan2(axis[1], axis[0]);
export function lighthouseHeight(x, z) {
  const dx = x - centre[0];
  return Math.abs(dx) < 1.8 && Math.hypot(dx, z - centre[1]) < 1.8
    ? 56.15
    : -Infinity;
}
