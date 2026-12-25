// Usual air of central Helsinki in the middle of each month, in degrees. Rounded
// from memory of the published means, good enough to choose a jacket by.
const middle = [-3, -4, -1, 4.5, 10.5, 15, 18, 17, 12.5, 6.5, 2.5, -1];
// `hour` is the clock in Helsinki. Warmest in the middle of the afternoon, and more so in the light half of the year.
export function usualAir(date, hour) {
  const year = new Date(date), month = year.getUTCMonth() + (year.getUTCDate() - 15) / 30.4;
  const from = Math.floor(month), t = month - from;
  const mean = middle[(from + 12) % 12] * (1 - t) + middle[(from + 13) % 12] * t;
  const sway = 1 + 2 * Math.max(0, Math.sin(((month - 2) / 6) * Math.PI));
  return mean + sway * Math.cos(((hour - 15) / 12) * Math.PI);
}
// Whether snow measured now may lie at another date: for some days it stays,
// then only where the usual air of that date would keep it.
export const snowKeeps = (date, now) => Math.abs(date - now) < 3 * 86400000 || usualAir(date, 13) < 1;
// How warmly people dress for it: 0 in July, 1 in January, more in a frost.
export const clothing = (air) => Math.min(1.35, Math.max(0, (19 - air) / 23));
