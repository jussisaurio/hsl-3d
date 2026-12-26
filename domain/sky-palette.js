import { lightOf, noon } from "./daylight.js";

// Display-referred colours of the sky by apparent solar elevation in degrees.
// `sun` and `ambient`, the light on the city, are measured: see daylight.js.
//
// away, glow: the horizon opposite and towards the sun.
// fire: sunlight on a cloud, which still sees the sun after the streets have
// lost it. noon: how high the day is. veil: low-sun haze.
const rows = [
  { at: -12, away: [.105, .16, .265], glow: [.18, .175, .25], zenith: [.018, .035, .092], fire: [.02, .02, .04], noon: 0, veil: 0 },
  { at: -8.5, away: [.10, .20, .43], glow: [.52, .335, .33], zenith: [.032, .105, .31], fire: [.1, .055, .1], noon: 0, veil: 0 },
  { at: -5.5, away: [.19, .39, .67], glow: [.92, .57, .345], zenith: [.085, .26, .55], fire: [.42, .17, .22], noon: 0, veil: .04 },
  { at: -3, away: [.38, .57, .78], glow: [.97, .57, .33], zenith: [.17, .39, .68], fire: [.9, .33, .25], noon: 0, veil: .15 },
  { at: -.8, away: [.50, .56, .72], glow: [.98, .55, .30], zenith: [.20, .38, .64], fire: [1.08, .47, .26], noon: 0, veil: .42 },
  { at: 1.5, away: [.565, .62, .76], glow: [1, .68, .40], zenith: [.17, .34, .58], fire: [1.1, .64, .39], noon: 0, veil: .75 },
  // From here to the next is all that a day around Christmas has: golden walls
  // before a deep blue sky.
  { at: 3.5, away: [.55, .67, .80], glow: [1, .75, .50], zenith: [.13, .315, .52], fire: [1.09, .75, .52], noon: .16, veil: .52 },
  { at: 6, away: [.60, .72, .845], glow: [1, .82, .61], zenith: [.145, .37, .61], fire: [1.08, .83, .64], noon: .34, veil: .36 },
  { at: 14, away: [.66, .76, .85], glow: [.95, .86, .72], zenith: [.21, .44, .70], fire: [1.04, .92, .78], noon: .6, veil: .15 },
  { at: 32, away: [.64, .77, .87], glow: [.86, .88, .87], zenith: [.176, .451, .722], fire: [1, .97, .92], noon: 1, veil: 0 },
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
  // The fixed Day view asks for 90 and has the light that materials are painted for.
  result.height = elevation >= 90 ? noon : elevation;
  return Object.assign(result, lightOf(result.height));
}

// Lamps come on one by one after sunset and add to the remaining skylight. They shine
// long before they light the road: the sky gives as much as they do, some 20 lux, with
// the sun 4 degrees down. Until then only what stands close to a lamp is warm.
// The night materials own the scene once the blue has faded. In June the sun never gets that low.
export const dayShare = (elevation) => step(-11, -5.5, elevation);
export const lampShare = (elevation) => 1 - step(-8.5, -0.4, elevation);
export const starShare = (elevation) => 1 - step(-13, -5, elevation);
