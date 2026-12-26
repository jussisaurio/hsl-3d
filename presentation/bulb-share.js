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

// Rows that belong together on the plan, each with its number in the whole list.
export function plots(rows, place, size) {
  const cells = new Map();
  rows.forEach((row, i) => {
    const [x, z] = place(row), key = Math.floor(x / size) + "," + Math.floor(z / size);
    if (!cells.has(key)) cells.set(key, []);
    cells.get(key).push([row, i]);
  });
  return [...cells.values()];
}
// One list of several streets for a view from above, where many draws cost more than
// many bulbs. A part of it holds the same part of every street, bulb for bulb.
export function joinBulbs(streets) {
  const order = [], count = streets.reduce((sum, { bulbs }) => sum + bulbs.length / 3, 0);
  for (const [s, { bulbs, haze }] of streets.entries()) for (let i = 0, n = bulbs.length / 3; i < n; i++)
    order.push([i < haze ? -1 : (i - haze) / (n - haze), s, i]);
  order.sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2]);
  const bulbs = new Float32Array(3 * count), glass = new Uint8Array(8 * count);
  for (const [to, [, s, i]] of order.entries()) {
    bulbs.set(streets[s].bulbs.subarray(3 * i, 3 * i + 3), 3 * to);
    glass.set(streets[s].glass.subarray(8 * i, 8 * i + 8), 8 * to);
  }
  const { wide } = streets.reduce((a, b) => (b.bulbs.length > a.bulbs.length ? b : a));
  return { bulbs, glass, wide, haze: streets.reduce((sum, { haze }) => sum + haze, 0) };
}
