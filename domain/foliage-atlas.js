// Layout of foliage.webp, shared by the bake and the shaders. Sprays fill
// the left half. Each tree column on the right holds one view per elevation.
export const atlas = Object.freeze({
  width: 1024, height: 512, spray: 256, tree: [85, 170],
  elevations: [6, 38, 78],
  // Half extents of a tree cell in crown radii and half-heights.
  wide: 1.3, high: 1.2, middle: -0.04,
});
// Genera follow bake-trees.py. This one marks the bushes of mapped beds.
export const shrub = 19;
// A tree stores the scale of its model. The top is this many times higher.
export const crownTop = (genus) => (genus === shrub ? 1.42 : 2.11);
