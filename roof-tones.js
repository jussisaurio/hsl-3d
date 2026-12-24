// The tone of a mapped roof in one letter: four families of twelve shades.
// bake-roofs.js reads it from the city's orthophotos and the shader of the
// mapped buildings paints with it.
export const shades = 12;
// Charcoal metal and felt, verdigris, red metal and tile, brown and sand.
export const hues = [[0.985, 1, 1.04], [0.88, 1.045, 1.02], [1.42, 0.865, 0.75], [1.12, 0.975, 0.87]];
const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuv";
export const toneLetter = (family, shade) => letters[family * shades + shade];
// The number a roof vertex carries. Roofs without a photograph are charcoal.
export function roofTone(letter, seed) {
  const code = letter ? letters.indexOf(letter) : -1;
  return (code < 0 ? Math.floor(1 + seed * 3) : code) + seed * 0.98;
}
