// How many of the bulbs of a street are drawn. From the air each is far finer than a
// pixel, and still covered seven of them with a hundredth of its light: 44,000 bulbs
// cost a phone more than the whole city around them. While they are that fine, some
// stand for all, each with the light of those it stands for.
const halo = 6, least = 2.6, fewest = 1 / 16;

// Shuffles the bulbs, so that the first so many are spread over the whole street. The
// haze over it comes before them and is always drawn. looks: eight bytes each, the
// fifth is the width of the glass in millimetres, the last the width of a haze.
export function spreadBulbs(places, looks) {
  const count = places.length / 3, order = [], small = [];
  for (let i = 0; i < count; i++) (looks[i * 8 + 7] ? order : small).push(i);
  const haze = order.length;
  // Always the same shuffle, or two visits would not see the same street.
  for (let i = small.length - 1, seed = 1; i > 0; i--) {
    seed = seed * 16807 % 2147483647;
    const j = seed % (i + 1);
    [small[i], small[j]] = [small[j], small[i]];
  }
  order.push(...small);
  const bulbs = new Float32Array(places.length), glass = new looks.constructor(looks.length);
  order.forEach((from, i) => {
    for (let k = 0; k < 3; k++) bulbs[i * 3 + k] = places[from * 3 + k];
    for (let k = 0; k < 8; k++) glass[i * 8 + k] = looks[from * 8 + k];
  });
  const widths = small.map((i) => looks[i * 8 + 4]).sort((a, b) => a - b);
  return { bulbs, glass, haze, wide: (widths[widths.length >> 1] ?? 0) / 1000 };
}

// range: metres to the nearest one, lens: pixels that a metre covers one metre away.
export function bulbsDrawn({ haze, wide, count }, range, lens) {
  const across = lens * wide * halo / Math.max(.3, range), share = Math.min(1, Math.max(fewest, 2 * across / least)), bulbs = count - haze;
  const drawn = Math.ceil(bulbs * share);
  return { count: haze + drawn, light: drawn ? bulbs / drawn : 1 };
}
