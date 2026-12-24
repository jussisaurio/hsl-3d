import { tileSize } from "./grid.js";

// One square per material in public/paving, stacked from the top. `metres`
// is the ground covered by a square; `relief` scales baked slopes to the
// range that the texels can hold.
export const layerSize = 512;
export const layers = Object.freeze([
  { name: "asphalt", metres: 1.6, relief: 0.8 },
  { name: "rows", metres: 2.4, relief: 0.75 },
  { name: "fan", metres: 2.4, relief: 0.75 },
  { name: "slabs", metres: 2.4, relief: 1.1 },
  { name: "gravel", metres: 1.6, relief: 0.8 },
  { name: "turf", metres: 1.5, relief: 0 },
  { name: "wear", metres: 9.6, relief: 0 },
]);
export const layer = Object.freeze(
  Object.fromEntries(layers.map(({ name }, i) => [name, i])),
);

// Ground classes of the cover map. Each of its three channels is either
// full or empty, so bilinear filtering of the painted coverage leaves one
// crisp boundary between any two of them: bit 0 red, 1 green, 2 blue.
export const cover = Object.freeze({
  yard: 0,
  grass: 1,
  slabs: 2,
  gravel: 3,
  rows: 4,
  rock: 5,
  fan: 6,
  ballast: 7,
});
export const coverSide = 768;
// Pixels per metre between the centres of the outer pixels.
export const coverScale = (coverSide - 1) / tileSize;
// Their colours in daylight, in the order above. The distant picture, the
// view from the roofs and the pavement underfoot all start from these.
export const tones = Object.freeze([
  [0.286, 0.295, 0.310],
  [0.368, 0.446, 0.250],
  [0.545, 0.542, 0.532],
  [0.560, 0.520, 0.455],
  [0.434, 0.430, 0.423],
  [0.480, 0.458, 0.440],
  [0.500, 0.488, 0.474],
  [0.364, 0.352, 0.339],
]);
