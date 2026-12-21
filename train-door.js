// Exposed edges of the same doorway on the street and cabin meshes.
export const trainStep = Object.freeze({
  offset: 1.608,
  height: 0.64,
  size: 0.074,
});

export function doorTrim(box, side, { z, step, drip }) {
  const { offset, height, size } = trainStep;
  box(side * offset, height, z, size, size, step, "#ffd964");
  box(side * 1.621, 3.265, z, 0.046, 0.069, drip, "#98a2aa");
}
