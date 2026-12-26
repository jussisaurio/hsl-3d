// Lamps of the open squares, of pedestrian streets and of platforms. Where they
// stand and how they look is illustrative, see bake-squares.js. `tileProps` has
// them as `masts`: x and z in decimetres from the corner of the tile, the yaw in
// hundredths and the kind.
export const mastLanes = 4;
export const mast = Object.freeze({ tall: 0, lantern: 1, branched: 2 });
// Metres to the head and to its light, then the pool below it: the radius, spread and
// strength. lamp-field.js lights what stands there with it and square-glow.js paints it
// on the ground maps, so both have the same shape. The masts stand 34, 21 and 27 metres
// apart. Midway between four of them the ground keeps three tenths of its light under a
// lamp: enough for the pools to run together, little enough for the sky to show between
// them. The field cannot hold a light above eight metres.
export const mastKinds = Object.freeze([
  { head: 11.2, light: 7.4, radius: 37, spread: 88, power: 0.605 },
  { head: 4.5, light: 4.4, radius: 23, spread: 32, power: 0.64 },
  { head: 6.1, light: 5.8, radius: 30, spread: 48, power: 0.68 },
]);
// The ground near the eye already has the pools of its map. The field adds this
// share of them there, and all that people and walls get.
export const nearShare = 0.32;
// How much of its light a pool leaves `away` metres from its middle.
export function poolAt(away, radius, spread, power) {
  const fade = Math.max(0, 1 - (away / radius) ** 2);
  return power * fade * fade / (1 + away * away / spread);
}
