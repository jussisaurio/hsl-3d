// Mean air of each month at Helsinki Kaisaniemi, 1991 to 2020, in degrees: the
// normals of the Finnish Meteorological Institute as the table in Wikipedia's
// article on Helsinki quotes them (read 25 December 2026; the institute's own
// table was not at hand). The normals that the Japan Meteorological Agency
// lists for the station are up to 0.9 degrees warmer, most so in late autumn.
const middle = [-3.1, -3.8, -0.7, 4.4, 10.4, 14.9, 18.1, 16.9, 12.3, 6.6, 2.4, -0.7];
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
