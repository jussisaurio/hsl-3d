// The plan of one wall, worked out once so the shader only reads it.
// Six texels for each wall:
//  0: start x, start z, base y, seed
//  1: direction x, direction z, width, height
//  2: colour, style and 32 * the first shop cell of the wall, plus one
//  3: street level height, storeys, storey height, crown
//  4: bays, bay width, half pane width, half pane height
//  5: sill height, metres above the street, kit of parts, rails and bay window.
//     Without rails their place holds the kind of room behind the windows
export const recordTexels = 6;
export const recordFloats = recordTexels * 4;
export const shopStep = 32;
// Pixels of a row on the sheet of shop names.
export const signRow = 24;
// Fields of the kit: first bit and size. All 24 bits survive a float.
export const kitBits = Object.freeze({
  material: [0, 8], sash: [3, 4], surround: [5, 4], head: [7, 4], cornice: [9, 4],
  pilasters: [11, 2], quoins: [12, 2], rhythm: [13, 4], pairs: [15, 2], arcade: [16, 2],
  rough: [17, 2], plainBase: [18, 2], pipes: [19, 2], stagger: [20, 2], hoods: [21, 2],
  door: [22, 2], bands: [23, 2],
});
// A sheet brings whole rows of records. Without those at its end that hold no wall: a wall
// has a width.
export function usedRecords(records) {
  let end = records.length;
  while (end && !records[end - recordFloats + 6]) end -= recordFloats;
  return records.subarray(0, end);
}
// Four floats a bay, after the last wall: kind, 16 * bay within the shop and
// 256 * bays of the shop, then the place of its sign: left, row, width.
export function withShops(records, cells) {
  const width = 256 * recordFloats;
  const all = new Float32Array(Math.max(1, Math.ceil((records.length + cells.length) / width)) * width);
  all.set(records);
  all.set(cells, records.length);
  for (let o = 11; o < records.length; o += recordFloats) if (all[o] >= shopStep) all[o] += records.length / 4 * shopStep;
  return all;
}
// Repeats along a very long street front.
export const railPeriod = 15, bayPeriod = 14;

// A wall with no openings: style 13, and material 7 alone in its kit.
export function clearWall(r, o) {
  r[o + 11] = 13;
  r.set([0, 1, r[o + 7], 0, 1, r[o + 6], 0, 0, 0, r[o + 21], 7, 0], o + 12);
}
