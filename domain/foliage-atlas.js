// Layout of foliage.webp, shared by the bake and the shaders. Leafy sprays fill
// the upper left: broad, birch, spruce and pine. Each tree column beside them holds one view per elevation.
// The lower half holds a bare winter branch of a broad crown and one of a birch.
export const atlas = Object.freeze({
  width: 1024, height: 1024, spray: 256, bare: 512, tree: [85, 170],
  elevations: [6, 38, 78],
  // Half extents of a tree cell in crown radii and half-heights.
  wide: 1.3, high: 1.2, middle: -0.04,
});
// Texture coordinates of a spray, with (0,0) at the left of its foot.
export const sprayGLSL = `
vec2 leafySpray(vec2 st,float sheet){return vec2(.25*(st.x+mod(sheet,2.)),.75-.25*floor(sheet*.5)+.25*st.y);}
vec2 bareSpray(vec2 st,bool birch){return .5*vec2(st.x+(birch?1.:0.),st.y);}
`;
// Genera follow bake-trees.py. This one marks the bushes of mapped beds.
export const shrub = 19;
// A tree stores the scale of its model. The top is this many times higher.
export const crownTop = (genus) => (genus === shrub ? 1.42 : 2.11);
