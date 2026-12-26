import { apparentElevation, celestialMatrix, moon, sunDirection } from "./domain/sun.js";
import { seasonAt } from "./domain/season.js";
import { dateSea } from "./sea-winter.js";
import { dayShare, lampShare, skyPalette, starShare } from "./domain/sky-palette.js";

// Which side of dusk dominates. Caches, crowds and scenery visibility read
// this flag. Materials cross-dissolve with sky.dayMix instead.
export const daylight = { value: false };

// The daylight calibration of every material assumes this fixed key light.
export const sunAxis = [0.72, 1, 0.54];
const length = Math.hypot(...sunAxis);
export const referenceSun = Object.freeze(sunAxis.map((v) => v / length));
// The Day view shows a summer afternoon. Seen from the opening camera the sun
// then stands to the right, lights the fronts along the streets and throws
// their shadows across.
const daySun = Object.freeze([-0.79, 0.56, 0.25].map((v, _, ray) => v / Math.hypot(...ray)));
export const sunGLSL = "vec3(.53517,.743294,.401379)";

// Uniforms shared by identity across all lit materials. See lit-shader.js.
// Keep vector values in typed arrays. Plain arrays reach the same Three.js
// helpers as matrix elements and make V8 box every matrix in the city.
const palette = skyPalette(90);
const vector = (values) => ({ value: new Float32Array(values) });
export const sky = {
  dayMix: { value: 0 },
  lampMix: { value: 1 },
  sunRay: vector(referenceSun),
  // Unit direction towards the sun along the ground.
  sunSide: vector([0.8, 0.6]),
  sunLight: vector(palette.sun),
  skyLight: vector(palette.ambient),
  // Sun and sky as light, see domain/daylight.js.
  sunPower: vector(palette.sunPower),
  skyPower: vector(palette.skyPower),
  skyAway: vector(palette.away),
  skyGlow: vector(palette.glow),
  skyZenith: vector(palette.zenith),
  // How high the day is, low-sun haze, agreement with baked shadows, stars.
  skyParams: vector([1, 0, 1, 0]),
  // Sunlight on a cloud, which only the sky asks for.
  skyFire: vector(palette.fire),
  // Overcast share, and haze from rain, snow or fog for each metre.
  weatherAir: vector([0, 0]),
};
export const celestial = {
  moonRay: vector([0, -1, 0]),
  starFrame: vector([1, 0, 0, 0, 1, 0, 0, 0, 1]),
};

// Leaves on the trees and how far they have turned. A dated sky sets both.
// The fixed rigs have no date, but their sun stands as high as in summer.
export const season = vector([1, 0]);

// Bumped when a cached image of the city would look out of date.
let epoch = 0;
const shown = { mix: 0, lamps: 1, elevation: 90, ray: [...referenceSun] };
export const skyEpoch = () => epoch;
export const bumpSky = () => { epoch++; };
export const lampsLit = () => sky.lampMix.value > 0;
// Both sets of materials contribute to the picture.
export const inTwilight = () => lampsLit() && sky.dayMix.value > 0;
// Whether the sky will need the other set of programs, twilight or settled,
// between two times of the same day.
export function twilightTurns(from, to, now = inTwilight()) {
  for (let ms = from; ; ms = Math.min(to, ms + 120000)) {
    const elevation = apparentElevation(sunDirection(ms));
    if ((lampShare(elevation) > 0 && dayShare(elevation) > 0) !== now) return true;
    if (ms >= to) return false;
  }
}
export const sunIsBaked = () => sky.skyParams.value[2] === 1;

// `grade` turns the colours of a clear sky into those under cloud. It comes
// with the weather modules, which load on demand.
let lastSky, overcast, drawnGloom = 0;
export function setWeatherAir(gloom, fog, grade) {
  overcast = grade;
  const air = sky.weatherAir.value;
  if (Math.abs(gloom - air[0]) < 0.004 && gloom && gloom !== 1 && fog === air[1]) return;
  const changed = gloom !== air[0];
  air[0] = gloom;
  air[1] = fog;
  if (!changed || !lastSky) return;
  publish(...lastSky);
  if (Math.abs(gloom - drawnGloom) > 0.05) { drawnGloom = gloom; epoch++; }
}
function publish(ray, elevation, mix, lamps, baked, stars) {
  lastSky = [ray, elevation, mix, lamps, baked, stars];
  const colors = skyPalette(elevation), gloom = sky.weatherAir.value[0];
  if (gloom) {
    overcast?.(colors, gloom);
    // Only the neutral rig skips the relighting in look.js.
    baked = Math.min(0.99, baked);
    stars *= 1 - gloom;
  }
  sky.sunRay.value.set(ray);
  const level = Math.hypot(ray[0], ray[2]) || 1;
  sky.sunSide.value.set([ray[0] / level, ray[2] / level]);
  sky.sunLight.value.set(colors.sun);
  sky.skyLight.value.set(colors.ambient);
  sky.sunPower.value.set(colors.sunPower);
  sky.skyPower.value.set(colors.skyPower);
  sky.skyAway.value.set(colors.away);
  sky.skyGlow.value.set(colors.glow);
  sky.skyZenith.value.set(colors.zenith);
  sky.skyFire.value.set(colors.fire);
  sky.skyParams.value.set([colors.noon, colors.veil, baked, stars]);
  sky.dayMix.value = mix;
  sky.lampMix.value = lamps;
  daylight.value = mix > 0.5;
  const aligned = ray.reduce((sum, v, i) => sum + v * shown.ray[i], 0);
  if (Math.abs(mix - shown.mix) < 0.012 && Math.abs(elevation - shown.elevation) < 0.12 &&
      aligned > 0.999995 && (mix === 0) === (shown.mix === 0) && (lamps === 0) === (shown.lamps === 0))
    return false;
  Object.assign(shown, { mix, lamps, elevation, ray });
  epoch++;
  return true;
}

// The light of the Day view, for whatever is prepared before it shows.
export function dayRig() {
  const colors = skyPalette(90), gloom = sky.weatherAir.value[0];
  if (gloom) overcast?.(colors, gloom);
  return { ray: new Float32Array(daySun), sun: new Float32Array(colors.sunPower), air: new Float32Array(colors.skyPower) };
}

// The two fixed rigs. Links, replays and the toggle keep using them.
export function setFixedLight(day, ms) {
  season.value.set(ms ? seasonAt(ms) : [1, 0]);
  dateSea(ms);
  celestial.moonRay.value.set([0, -1, 0]);
  return publish([...(day ? daySun : referenceSun)], 90, day ? 1 : 0, day ? 0 : 1, day ? 0 : 1, 0);
}

// Lower or raise the sun between the current sky and a fixed rig. Both ends
// meet the rig's own light, so the last step into it is not visible.
export function sunCrossing(day) {
  const [x, y, z] = sky.sunRay.value, turn = 0.7;
  const degrees = (v) => (v * 180) / Math.PI;
  const home = Math.atan2(daySun[2], daySun[0]), high = degrees(Math.asin(daySun[1]));
  const from = sky.dayMix.value ? degrees(Math.asin(y)) : -13;
  const start = sky.dayMix.value ? Math.atan2(z, x) : home - turn;
  const to = day ? high : -13;
  const end = day ? home : start + turn;
  const angle = day ? Math.atan2(Math.sin(end - start), Math.cos(end - start)) : end - start;
  celestial.moonRay.value.set([0, -1, 0]);
  return (t) => {
    const elevation = from + (to - from) * t, e = (elevation * Math.PI) / 180, a = start + angle * t;
    const ray = [Math.cos(e) * Math.cos(a), Math.sin(e), Math.cos(e) * Math.sin(a)];
    return publish(ray, day && t >= 1 ? 90 : elevation, dayShare(elevation), lampShare(elevation), 0, 0);
  };
}

// Place the sun, moon and stars where they are above Helsinki at `ms`.
export function setSkyTime(ms) {
  season.value.set(seasonAt(ms));
  dateSea(ms);
  const ray = sunDirection(ms);
  const elevation = apparentElevation(ray);
  celestial.moonRay.value.set(moon(ms).direction);
  celestial.starFrame.value.set(celestialMatrix(ms));
  const aligned = ray.reduce((sum, v, i) => sum + v * referenceSun[i], 0);
  // Shadows baked for the reference sun only hold within a few degrees.
  const baked = Math.min(0.99, Math.max(0, (aligned - 0.95) / 0.05));
  return publish(ray, elevation, dayShare(elevation), lampShare(elevation), baked, starShare(elevation));
}
