// Shared by the tile worker, which measures the roofs, and the shaders.
export const roofTexels = 3, roofRow = 1024;
export const kinds = { felt: 0, gravel: 1, steel: 2, copper: 3, tile: 4, glass: 5, deck: 6, sedum: 7 };
// Cells of 4 m or more, at most 16 along each side of a plane, tell which of
// its edges are near, at most `roofNear` of them. A plane of one cell with no
// more edges than that needs none. The shader works out the same number from
// the record, and a quarter of a number is exact in both.
export const roofNear = 8;
export const roofCells = (metres) => Math.max(1, Math.min(16, Math.ceil(Math.fround(metres) / 4)));
export const roofCellsGLSL = "ivec2(clamp(ceil(b.xy*.25),1.,16.))";
export const edges = { eave: 1, verge: 2, ridge: 3, valley: 4, wall: 5 };
export const parts = { plain: 0, brick: 1, glass: 2, plant: 3, dormer: 4, gable: 5, rungs: 6, solar: 7, shrub: 8, pot: 9 };

// A piece takes four texels: its three axes and its foot in the world, with
// the paint and the kind in the fourth numbers.
export const kitTexels = 4, kitRow = 1024;

// Distance at which a box has become too thin to draw. The vertex shader
// folds it away there, so far pieces can be left out unseen. Bars closer
// together than a pixel would only flicker, and vents go before stacks.
const rungReach = 130, thin = 0.6, sizes = [380, 500];
export const kitRanges = [1100, 990, 900, 820, 740, 620, 520, 430, 340, 250, 170, 0], farthest = 1500;
export function reachOf(w, h, d, part) {
  if (part === parts.rungs) return rungReach;
  const longest = Math.max(w, h, d), middle = w + h + d - longest - Math.min(w, h, d);
  return sizes[middle < thin ? 0 : 1] * Math.sqrt(middle * Math.min(longest, 6 * middle));
}
export const reachGLSL = `float reachOf(vec3 s,float part){
 float longest=max(s.x,max(s.y,s.z)),middle=s.x+s.y+s.z-longest-min(s.x,min(s.y,s.z));
 return abs(part-${parts.rungs}.)<.5?${rungReach}.:(middle<${thin}?${sizes[0]}.:${sizes[1]}.)*sqrt(middle*min(longest,6.*middle));
}`;
