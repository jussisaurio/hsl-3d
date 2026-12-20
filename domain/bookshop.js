// Academic Bookstore, in station tile metres. Local u follows the shopfront,
// positive depth points out onto the pavement. Heights use the survey datum.
export const nx = 0.04933181,
  nz = 0.99878245;
export const X = 234.87806,
  Z = 727.2268;
export const width = 40.063,
  foot = 5.11,
  roof = 31.193,
  soffit = 10.63;
export const piers = [22.47, 33.47];
export const point = (u, depth) => [
  X + nz * u + nx * depth,
  Z - nx * u + nz * depth,
];

// Measured storefront runs. The recessed entrance meets a narrower aisle
// behind it. The two offsets differ because the aisle is slightly skewed.
export const upper = {
  start: 0.24,
  pitch: 2.777,
  bays: 14,
  rows: 5,
  sill: 11.42,
  rise: 4.038,
};
export const aisle = { left: 25.44, right: 30.9 };
export const entrance = { center: 28.46, width: 5.7 };
export const shopfronts = [
  {
    start: 0.17,
    pitch: 2.78,
    bays: 6,
    base: 6.93,
    depth: 0.041,
    stand: { inset: 0.44, y: 6.96, z: -0.43 },
  },
  {
    start: 17.06,
    pitch: 2.85,
    bays: 8,
    base: 6.098,
    depth: -3.14,
    stand: { inset: 0.59, y: 6.23, z: -3.7 },
    entrance,
  },
];

export function shopBays(run) {
  return Array.from({ length: run.bays }, (_, i) => {
    const left = run.start + i * run.pitch;
    const right = left + run.pitch;
    const door =
      !!run.entrance &&
      Math.abs((left + right) / 2 - run.entrance.center) <
        run.entrance.width / 2;
    return {
      left,
      right,
      door,
      stand: door ? null : { ...run.stand, x: left + run.stand.inset },
    };
  });
}
