// The plan of one wall, worked out once so the shader only reads it.
// Six texels for each wall:
//  0: start x, start z, base y, seed
//  1: direction x, direction z, width, height
//  2: colour, style
//  3: street level height, storeys, storey height, crown
//  4: bays, bay width, half pane width, half pane height
//  5: sill height, metres above the street, kit of parts, rails and bay window
export const recordTexels = 6;
export const recordFloats = recordTexels * 4;
// Fields of the kit: first bit and size. All 24 bits survive a float.
export const kitBits = Object.freeze({
  material: [0, 8], sash: [3, 4], surround: [5, 4], head: [7, 4], cornice: [9, 4],
  pilasters: [11, 2], quoins: [12, 2], rhythm: [13, 4], shops: [15, 2], arcade: [16, 2],
  rough: [17, 2], plainBase: [18, 2], pipes: [19, 2], stagger: [20, 2], hoods: [21, 2],
  door: [22, 2], bands: [23, 2],
});
// Repeats along a very long street front.
export const railPeriod = 15, bayPeriod = 14;

// A wall with no openings: style 13, and material 7 alone in its kit.
export function clearWall(r, o) {
  r[o + 11] = 13;
  r.set([0, 1, r[o + 7], 0, 1, r[o + 6], 0, 0, 0, r[o + 21], 7, 0], o + 12);
}
