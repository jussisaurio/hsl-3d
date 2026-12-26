// How much light the sun and the sky give, by the height of the sun and the
// share of cloud, and how far a camera opens for it.
//
// Illuminance in thousand lux: IES Lighting Handbook, daylight availability
// (Gillette and Pierpoint). The colour of the sun: what the air lets
// through, after Leckner (molecules, ozone) and Angstrom (haze, clean northern air).
// Air mass: Kasten and Young 1989. Sky light: about 11,000 K when clear, 6,500 K
// under cloud. The clear sky has a little more red here than its .81: balancing white for
// each channel by itself, as a screen has to, would turn shade cyan. A camera set to
// noon light has its white where sun and sky meet.
const radians = Math.PI / 180;
const airMass = (h) => 1 / (Math.sin(h * radians) + .50572 * (h + 6.07995) ** -1.6364);
// The sun outside the air on a screen, 5,800 K, and the thickness of the air for red,
// green and blue, from the whole spectrum seen through it. The wide colours of a screen
// part more than single waves do. It gives 3,000 K at 5 degrees and 3,750 K at 10.
const outside = [1.11, .977, .912], depth = [.175, .229, .380];
const clearSky = [.86, 1, 1.42], dusk = [.62, 1, 2.2], cloudSky = [.95, 1, 1.10];
const mix = (a, b, t) => a + (b - a) * t;

// Direct sun on a surface that faces it, and the sky on open level ground.
export function illuminance(h, cloud = 0) {
  const up = Math.max(0, h), rise = Math.sin(up * radians), m = airMass(up);
  // The disc comes up over the haze of the horizon, as a square because light is one here.
  const risen = Math.min(1, Math.max(0, h + .8) / 1.6) ** 2;
  const sun = depth.map((d, i) => 127.5 * outside[i] * Math.exp(-d * m) * (1 - cloud) * risen);
  // Below the horizon the sky fades by the hour of dusk, half a degree above it is still .4.
  // The formula is steeper than any sunrise at the horizon itself, so round it off there.
  const clear = h > 0 ? .8 + 15.5 * (Math.sqrt(rise + .005) - .0707 * Math.exp(-rise / .05)) : .8 * 10 ** (h * .36);
  const covered = h > 0 ? .3 + 21 * rise : .3 * 10 ** (h * .36);
  // Without the sun the ozone of the high air makes it bluer (Lee and Hernandez-Andres 2003).
  const blue = Math.min(1, Math.max(0, (2 - h) / 8));
  return { rise, sun, sky: clearSky.map((c, i) => mix(clear * mix(c, dusk[i], blue), covered * cloudSky[i], cloud)) };
}

// What a light meter in the street sees: paving, a wall in the sun, two in the
// shade, and part of the sky above them. In thousand lux on something white. Houses keep a
// low sun out: most places are streets as wide as high, one in seven is a square.
const paving = .2, wall = .4;
function metered({ rise, sun, sky }, i = 1) {
  const across = Math.sqrt(1 - rise * rise), direct = sun[i] * (.15 + .85 * Math.min(1, rise / across));
  const level = direct * rise + sky[i], shade = .5 * sky[i] + .5 * paving * level;
  return paving * level + wall * (direct * across + 2 * shade) + .6 * sky[i];
}
// The sun of the fixed Day view, for which the materials are painted.
export const noon = 34.053;
const day = illuminance(noon), full = metered(day);
// Daylight film shows white paper on the ground at noon nearly white, a little warm.
const paper = day.sun.map((v, i) => v * day.rise + day.sky[i]), film = paper.map((v) => (paper[1] / v) ** .65);
// Full light on white is 1. A camera follows the light of the day, of dusk only a
// part. Of the colour of the light it leaves a quarter, of the blue hour more than half.
// Under a low sun whole streets lie in the shade. A photographer opens up for them, by
// .8 of a stop at most, and takes two fifths of their blue out, which makes the sun more
// orange. Chosen by eye.
const white = 36, dim = 5, follows = .62, balance = [.4, .75], shaded = .75, warmed = .4;
export function exposed(h, cloud = 0) {
  const light = illuminance(h, cloud), seen = [0, 1, 2].map((i) => metered(light, i));
  const up = Math.min(1, Math.max(0, h / 3)), low = (1 - cloud) * Math.min(up, Math.max(0, 1 - h / 25)), blue = light.sky.map((v) => v / light.sky[1]);
  const open = full / Math.max(seen[1], dim) * (dim / Math.min(seen[1], dim)) ** follows / white * (1 + shaded * low);
  const gain = seen.map((v, i) => open * film[i] * (seen[1] / v) ** mix(...balance, up) * blue[i] ** (-warmed * low));
  return { sun: light.sun.map((v, i) => v * gain[i]), sky: light.sky.map((v, i) => v * gain[i]) };
}
const known = exposed(noon);
export const noonSun = known.sun, noonSky = known.sky;
// The powers are light, for streetLight() in look.js. The others are factors on display
// colours, whose square is light: `sun` on glints and patches of sun, `ambient` on what
// paints its own light, such as water, mirrored skies and cabins. That sees sky and sun
// together, with eyes that adapt.
export function lightOf(h, cloud = 0) {
  const { sun, sky } = exposed(h, cloud), rise = Math.sin(Math.max(0, h) * radians);
  return {
    sunPower: sun, skyPower: sky, sun: sun.map((v, i) => Math.sqrt(v / noonSun[i])),
    ambient: sun.map((v, i) => ((v * rise + sky[i]) / (noonSun[i] * day.rise + noonSky[i])) ** .35),
  };
}
// The curve of a film, for the brightest channel: from the root of light to the screen.
// It never passes 1. A curve that does cuts off the red of a low sun and leaves lemon.
export const curve = [1.4, 1, 7];
export function onScreen(v) {
  const steep = curve[0] + v * (curve[1] + v * curve[2]);
  return v * steep / (1 + v * steep);
}
// How bright a closed deck of cloud stands overhead, on the screen. It shines nine
// sevenths as bright as white paper under it (Moon and Spencer 1942, CIE overcast
// sky), and goes through the same curve.
export function cloudOverhead(h) {
  return onScreen(Math.sqrt(9 / 7 * exposed(h, 1).sky[1]));
}
