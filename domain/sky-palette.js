// Display-referred colours by apparent solar elevation in degrees. `sun` and
// `ambient` multiply the daylight calibration that every material already
// has, so the highest row reproduces the fixed Day view exactly.
//
// away, glow: the horizon opposite and towards the sun.
// photo: share of the photographed noon sky. veil: low-sun haze.
const rows = [
  { at: -12, away: [.122, .196, .321], glow: [.335, .232, .262], zenith: [.018, .035, .092], sun: [0, 0, 0], ambient: [.17, .24, .42], photo: 0, veil: 0 },
  { at: -8.5, away: [.135, .205, .385], glow: [.52, .335, .33], zenith: [.036, .088, .255], sun: [0, 0, 0], ambient: [.23, .32, .54], photo: 0, veil: 0 },
  { at: -5.5, away: [.25, .325, .53], glow: [.92, .57, .345], zenith: [.085, .18, .41], sun: [0, 0, 0], ambient: [.35, .445, .70], photo: 0, veil: .04 },
  { at: -3, away: [.37, .395, .585], glow: [.97, .57, .33], zenith: [.125, .235, .475], sun: [0, 0, 0], ambient: [.47, .545, .78], photo: 0, veil: .15 },
  { at: -.8, away: [.49, .46, .61], glow: [.98, .55, .30], zenith: [.18, .27, .49], sun: [.1, .035, .01], ambient: [.58, .63, .82], photo: 0, veil: .42 },
  { at: 1.5, away: [.62, .58, .69], glow: [1, .66, .37], zenith: [.23, .335, .56], sun: [1.73, .96, .43], ambient: [.66, .71, .87], photo: 0, veil: .85 },
  { at: 6, away: [.68, .71, .79], glow: [1, .775, .53], zenith: [.24, .41, .65], sun: [1.85, 1.32, .78], ambient: [.79, .83, .95], photo: .05, veil: .7 },
  { at: 14, away: [.66, .76, .85], glow: [1, .86, .65], zenith: [.21, .44, .70], sun: [1.35, 1.13, .86], ambient: [.92, .94, .99], photo: .45, veil: .2 },
  { at: 32, away: [.64, .77, .87], glow: [.99, .88, .716], zenith: [.176, .451, .722], sun: [1, 1, 1], ambient: [1, 1, 1], photo: 1, veil: 0 },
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

// Lamps and windows come on one by one from sunset to the end of civil
// twilight and add to the remaining skylight. The night materials own the
// scene once the blue has faded. In June the sun never gets that low.
export const dayShare = (elevation) => step(-11, -5.5, elevation);
export const lampShare = (elevation) => 1 - step(-5.5, -0.4, elevation);
// Homes go dark one by one towards one o'clock and wake from half past five.
export const asleepShare = (hour) =>
  0.8 * step(21.5, 25, hour < 12 ? hour + 24 : hour) * (hour < 12 ? 1 - step(5.5, 8, hour) : 1);
export const starShare = (elevation) => 1 - step(-13, -5, elevation);
