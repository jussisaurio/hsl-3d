// Display-referred colours by apparent solar elevation in degrees. `sun` and
// `ambient` multiply the daylight calibration that every material already
// has, so the highest row reproduces the fixed Day view exactly.
//
// away, glow: the horizon opposite and towards the sun.
// fire: sunlight on a cloud, which still sees the sun after the streets have
// lost it. noon: how high the day is. veil: low-sun haze.
const rows = [
  { at: -12, away: [.105, .16, .265], glow: [.18, .175, .25], zenith: [.018, .035, .092], sun: [0, 0, 0], ambient: [.17, .24, .42], fire: [.02, .02, .04], noon: 0, veil: 0 },
  { at: -8.5, away: [.135, .205, .385], glow: [.52, .335, .33], zenith: [.036, .088, .255], sun: [0, 0, 0], ambient: [.23, .32, .54], fire: [.1, .055, .1], noon: 0, veil: 0 },
  { at: -5.5, away: [.25, .325, .53], glow: [.92, .57, .345], zenith: [.085, .18, .41], sun: [0, 0, 0], ambient: [.35, .445, .70], fire: [.42, .17, .22], noon: 0, veil: .04 },
  { at: -3, away: [.37, .395, .585], glow: [.97, .57, .33], zenith: [.125, .235, .475], sun: [0, 0, 0], ambient: [.47, .545, .78], fire: [.9, .33, .25], noon: 0, veil: .15 },
  { at: -.8, away: [.49, .46, .61], glow: [.98, .55, .30], zenith: [.18, .27, .49], sun: [.1, .035, .01], ambient: [.58, .63, .82], fire: [1.08, .47, .26], noon: 0, veil: .42 },
  { at: 1.5, away: [.565, .60, .725], glow: [1, .68, .40], zenith: [.145, .275, .515], sun: [1.75, .98, .45], ambient: [.75, .77, .86], fire: [1.1, .64, .39], noon: 0, veil: .75 },
  // From here to the next is all that a day around Christmas has: golden walls
  // before a deep blue sky, and shade that is grey rather than blue.
  { at: 3.5, away: [.60, .70, .815], glow: [1, .78, .56], zenith: [.125, .305, .57], sun: [1.82, 1.18, .63], ambient: [.86, .86, .91], fire: [1.09, .75, .52], noon: .16, veil: .52 },
  { at: 6, away: [.64, .75, .86], glow: [1, .87, .71], zenith: [.14, .365, .65], sun: [1.82, 1.34, .82], ambient: [.90, .90, .945], fire: [1.08, .83, .64], noon: .34, veil: .36 },
  { at: 14, away: [.66, .76, .85], glow: [.95, .87, .74], zenith: [.21, .44, .70], sun: [1.35, 1.13, .86], ambient: [.92, .94, .99], fire: [1.04, .92, .78], noon: .6, veil: .15 },
  { at: 32, away: [.64, .77, .87], glow: [.86, .88, .87], zenith: [.176, .451, .722], sun: [1, 1, 1], ambient: [1, 1, 1], fire: [1, .97, .92], noon: 1, veil: 0 },
];

const mix = (a, b, t) => Array.isArray(a)
  ? a.map((v, i) => v + (b[i] - v) * t)
  : a + (b - a) * t;
const step = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

export function skyPalette(elevation) {
  let i = 1;
  while (i < rows.length - 1 && elevation > rows[i].at) i++;
  const a = rows[i - 1], b = rows[i];
  const t = Math.min(1, Math.max(0, (elevation - a.at) / (b.at - a.at)));
  const result = {};
  for (const key of Object.keys(a))
    if (key !== "at") result[key] = mix(a[key], b[key], t);
  return result;
}

// Lamps come on one by one after sunset, all of them while there is still blue
// in the sky, and add to the remaining skylight. The night materials own the
// scene once the blue has faded. In June the sun never gets that low.
export const dayShare = (elevation) => step(-11, -5.5, elevation);
export const lampShare = (elevation) => 1 - step(-3.4, -0.4, elevation);
export const starShare = (elevation) => 1 - step(-13, -5, elevation);
