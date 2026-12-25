import { facade, familyCount } from "./building-style.js";

// Seven paints for each family of the register, from dark to light in no strict
// order. The finish of a house names its family and one of these. No open data
// holds the colour of a house, so they are illustrative: the tones that
// photographs of Helsinki show on houses of that age and material.
export const paints = {
  // Before 1918: granite and soapstone, red-brown, grey-brown, ochre, pale yellow, white, grey.
  [facade.ornate]: [[.35, .33, .31], [.45, .28, .22], [.54, .46, .38], [.78, .64, .46], [.90, .81, .62], [.86, .86, .83], [.67, .64, .59]],
  [facade.classic]: [[.47, .32, .25], [.57, .49, .41], [.68, .49, .39], [.77, .64, .47], [.88, .79, .62], [.84, .84, .81], [.67, .64, .58]],
  [facade.plaster]: [[.50, .42, .34], [.58, .57, .54], [.76, .56, .43], [.82, .71, .53], [.90, .84, .71], [.88, .88, .85], [.73, .72, .68]],
  // The last two are brick under render.
  [facade.brick]: [[.35, .21, .17], [.51, .28, .21], [.45, .32, .25], [.61, .38, .28], [.73, .59, .40], [.84, .83, .78], [.78, .66, .49]],
  [facade.concrete]: [[.41, .40, .38], [.51, .45, .39], [.61, .60, .57], [.86, .86, .82], [.82, .74, .58], [.75, .74, .71], [.90, .89, .86]],
  [facade.timber]: [[.60, .26, .19], [.90, .86, .76], [.86, .72, .43], [.60, .63, .53], [.66, .62, .53], [.92, .89, .81], [.74, .60, .42]],
  [facade.glazed]: [[.25, .23, .21], [.37, .38, .39], [.50, .44, .38], [.60, .62, .63], [.74, .73, .69], [.86, .86, .83], [.66, .63, .57]],
  [facade.factory]: [[.35, .21, .17], [.51, .28, .21], [.45, .32, .25], [.61, .38, .28], [.73, .59, .40], [.84, .83, .78], [.78, .66, .49]],
  [facade.modernBrick]: [[.36, .35, .34], [.56, .32, .24], [.43, .34, .29], [.66, .45, .34], [.74, .57, .40], [.88, .87, .83], [.79, .76, .69]],
};
export const rendered = 5;
export const paintOf = ({ family, variation }) => paints[family][variation];
export const luma = (c) => c[0] * .26 + c[1] * .65 + c[2] * .09;

// Which of the seven suit a house by its age, material and storeys.
function suited(family, { year, material, storeys }) {
  switch (family) {
    case facade.ornate:
      if (material === 4) return [0, 6, 2];
      if (year && year < 1870) return [3, 4, 5];
      // Dark stone and dark render came with the new century, on tall houses.
      return !year || year < 1898 ? [2, 3, 4, 5, 6] : storeys > 3 ? [0, 1, 2, 3, 4, 5, 6] : [2, 3, 4, 5, 6];
    case facade.brick:
      return year && year < 1870 ? [5, 6] : year >= 1960 ? [0, 1, 2, 3, 4, 5] : [0, 1, 2, 3, 5, 6];
    case facade.concrete: return year >= 1960 && year < 1980 ? [2, 3, 4, 5, 6] : year >= 1980 ? [0, 1, 2, 3, 4, 5, 6] : [1, 2, 4, 5];
    case facade.glazed: return material === 6 ? [0, 1, 3] : material === 1 ? [2, 4, 5, 6] : material === 3 ? [0, 1, 2, 3, 5] : [0, 1, 2, 3, 4, 5, 6];
    case facade.plaster: return year >= 1990 ? [1, 3, 4, 5, 6] : [0, 1, 2, 3, 4, 5, 6];
  }
  return [0, 1, 2, 3, 4, 5, 6];
}

// The paint that fits what is known best. `look` is the photograph of the
// house against all walls that face the same way: `level` as a ratio, `warm`
// as a difference. `taken` holds the paints of the houses that touch it.
export function choosePaint(family, facts, look, taken = new Set()) {
  const set = suited(family, facts);
  // Without a photograph the years and storeys spread the houses of a street.
  const start = ((facts.year || 0) + 3 * (facts.storeys || 0) + Math.round(facts.height * 10)) % set.length;
  let best, least = Infinity;
  for (const [i, n] of set.entries()) {
    const c = paints[family][n], l = luma(c);
    // Haze and exposure squeeze the photographs, so their ratio is stretched.
    const away = look
      ? Math.abs(Math.log(l / Math.min(.88, .62 * look.level ** 2))) + .3 * Math.abs((c[0] - c[2]) / l - (.32 + 4 * look.warm))
      : ((i - start + set.length) % set.length) * .1;
    const cost = away + (taken.has(n) ? .35 : 0);
    if (cost < least) { least = cost; best = n; }
  }
  return best;
}
export const finishCode = (family, paint) => family + familyCount * paint;
