// The tone of a mapped roof in one letter: four families of twelve shades.
// bake-roofs.js reads it from the city's orthophotos and the shader of the
// mapped buildings paints with it.
export const shades = 12;
// Charcoal metal and felt, verdigris, red metal and tile, brown and sand.
export const hues = [[0.985, 1, 1.04], [0.88, 1.045, 1.02], [1.42, 0.865, 0.75], [1.12, 0.975, 0.87]];
const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuv";
export const toneLetter = (family, shade) => letters[family * shades + shade];
// The number a roof vertex carries. Roofs without a photograph are charcoal.
// The fraction is the way the roof runs, in half turns from east to south.
export function roofTone(letter, seed, along = seed) {
  const code = letter ? letters.indexOf(letter) : -1;
  return (code < 0 ? Math.floor(1 + seed * 3) : code) + along * 0.98;
}

// Which way the longest side of a ring runs. Rolls of felt lie along it.
export function roofRun(ring) {
  let longest = 0, run = 0;
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length];
    const x = b.x - a.x, y = b.y - a.y, long = Math.hypot(x, y);
    if (long <= longest) continue;
    longest = long;
    run = Math.atan2(y, x) / Math.PI;
  }
  return ((run % 1) + 1) % 1;
}
