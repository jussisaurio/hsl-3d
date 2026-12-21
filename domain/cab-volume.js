// Irradiance asset coordinates in the straight, unmirrored coach.
// Z is measured from the nose, Y from the road. Two packed bytes per cell.
const width = 88,
  height = 56,
  depth = 72,
  scale = 32;
const lower = 1.125,
  overhang = 0.375;
export const cabVolume = Object.freeze({
  width,
  height,
  depth,
  scale,
  lower,
  overhang,
  halfWidth: width / (2 * scale),
  end: depth / scale - overhang,
  cells: width * height * depth,
});
