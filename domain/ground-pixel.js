// How many metres of ground a pixel covers, along the view. Flat ground is seen at a
// slant, so in a street that is many times what it is across: 250 m away, from 20 m up,
// two metres. `pixel` is the size of one a metre away, `height` that of the eye over the
// sea. A slope may face the eye, up to `slope`. With `samples` a texture is read that many
// times along the view, and can show finer ground.
const slope = 0.12;
export function groundPixel(range, height, pixel, samples = 1) {
  const slant = Math.min(1, Math.max(0, height) / Math.max(range, 1) + slope);
  return range * pixel / Math.min(1, slant * samples);
}
// The shader of the ground reads the classes of a tile up to this size of a pixel, see
// presentation/ground-tone.js.
export const classesUpTo = 1.7;
// They come a little before and stay a little longer.
export const wantsClasses = (metres, held) => metres < classesUpTo * (held ? 1.5 : 1.25);
