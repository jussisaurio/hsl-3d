// Shared by the tile worker, which measures the roofs, and the shaders.
export const roofTexels = 3, roofRow = 1024;
export const kinds = { felt: 0, gravel: 1, steel: 2, copper: 3, tile: 4, glass: 5, deck: 6, sedum: 7 };
export const edges = { eave: 1, verge: 2, ridge: 3, valley: 4, wall: 5 };
export const parts = { plain: 0, brick: 1, glass: 2, plant: 3, dormer: 4, gable: 5, rungs: 6, solar: 7, shrub: 8 };

// Bars closer together than a pixel would only flicker.
export const rungReach = 170;
// Distance at which a box of rooftop equipment has shrunk to about a pixel.
// The vertex shader folds it away there, so instances sorted by reach can
// be dropped unseen.
export const kitRanges = [1100, 700, 420, 220, 0];
export function reachOf(w, h, d, part) {
  if (part === parts.rungs) return rungReach;
  const [, middle, longest] = [w, h, d].sort((a, b) => a - b);
  return 500 * Math.sqrt(middle * Math.min(longest, 6 * middle));
}
