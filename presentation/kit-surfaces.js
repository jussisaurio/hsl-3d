// Surface roles in the street kit shader.
export const surface = Object.freeze({
  paint: 0,
  metal: 1,
  wood: 2,
  leaf: 3,
  cloth: 4,
  light: 5,
  poster: 6,
  name: 7,
  stone: 8,
  sheet: 9,
});
// Metres of hedge in the unit of a texture coordinate, which the kit stores in
// 16 bits. Beyond `twigs` metres the hedge is bare.
export const patch = 128;
export const twigs = 100;
