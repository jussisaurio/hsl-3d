// Display-referred colours by apparent solar elevation in degrees. `sun` and
// `ambient` multiply the daylight calibration that every material already
// has, so the highest row reproduces the fixed Day view exactly.
//
// away, glow: the horizon opposite and towards the sun.
// photo: share of the photographed noon sky. veil: low-sun haze.
const rows = [
  { at: -12, away: [.122, .196, .321], glow: [.335, .232, .262], zenith: [.018, .035, .092], sun: [0, 0, 0], ambient: [.17, .24, .42], photo: 0, veil: 0 },
  { at: -7, away: [.17, .225, .375], glow: [.50, .31, .32], zenith: [.05, .105, .27], sun: [0, 0, 0], ambient: [.27, .36, .60], photo: 0, veil: .05 },
  { at: -3.5, away: [.33, .37, .56], glow: [.82, .47, .35], zenith: [.12, .21, .45], sun: [0, 0, 0], ambient: [.45, .53, .77], photo: 0, veil: .2 },
  { at: -.8, away: [.49, .46, .61], glow: [.98, .55, .30], zenith: [.18, .27, .49], sun: [.1, .035, .01], ambient: [.58, .63, .82], photo: 0, veil: .5 },
  { at: 1.5, away: [.62, .58, .69], glow: [1, .66, .37], zenith: [.23, .335, .56], sun: [1.75, .86, .34], ambient: [.66, .71, .87], photo: 0, veil: .85 },
  { at: 6, away: [.68, .71, .79], glow: [1, .79, .53], zenith: [.24, .41, .65], sun: [1.85, 1.32, .78], ambient: [.79, .83, .95], photo: .05, veil: .7 },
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

// Street lamps come on just after sunset and add to the remaining skylight.
// The night materials own the scene once civil twilight has faded.
export const dayShare = (elevation) => step(-10, -4.5, elevation);
export const lampShare = (elevation) => 1 - step(-4.2, -0.6, elevation);
export const starShare = (elevation) => 1 - step(-13, -5, elevation);
