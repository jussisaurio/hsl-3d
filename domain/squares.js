// Lamps of the open squares, of pedestrian streets and of platforms. Where they
// stand and how they look is illustrative, see bake-squares.js. `tileProps` has
// them as `masts`: x and z in decimetres from the corner of the tile, the yaw in
// hundredths and the kind.
export const mastLanes = 4;
export const mast = Object.freeze({ tall: 0, lantern: 1, branched: 2 });
// Metres to the light, then the pools it throws: how far from the foot each lies,
// how many there are, and the radius, spread and strength of one. lamp-field.js
// lights what stands there with them and square-glow.js paints them on the ground
// maps, so both have the same shape. Neither can hold a light above eight metres
// or a pool wider than 18, which is why a tall mast throws several.
export const mastKinds = Object.freeze([
  { head: 11.2, light: 7.4, out: 7.5, pools: 4, radius: 17, spread: 70, power: 0.42 },
  { head: 4.5, light: 4.4, out: 0, pools: 1, radius: 13, spread: 30, power: 0.75 },
  { head: 6.1, light: 5.8, out: 4, pools: 4, radius: 14, spread: 45, power: 0.34 },
]);
// The ground near the eye already has the pools of its map. The field adds this
// share of them there, and all that people and walls get.
export const nearShare = 0.55;
// Calls back with x, z, height above the foot, radius, spread and strength.
export function eachPool(x, z, yaw, kind, visit) {
  const { light, out, pools, radius, spread, power } = mastKinds[kind];
  for (let i = 0; i < pools; i++) {
    const a = yaw + (i + 0.5) * 2 * Math.PI / pools;
    visit(x + out * Math.cos(a), z - out * Math.sin(a), light, radius, spread, power);
  }
}
// How much of its light a pool leaves `away` metres from its middle.
export function poolAt(away, radius, spread, power) {
  const fade = Math.max(0, 1 - (away / radius) ** 2);
  return power * fade * fade / (1 + away * away / spread);
}
