import test from "node:test";
import assert from "node:assert/strict";
import { cloudOverhead, exposed, illuminance, lightOf, noon, onScreen } from "../domain/daylight.js";

const ground = ({ rise, sun, sky }) => sun[1] * rise + sky[1];
const near = (value, low, high, what) => assert(value >= low && value <= high, `${what}: ${value}`);

// Thousand lux on open level ground, as handbooks and weather stations give it.
test("sun and sky give the light that is measured", () => {
  near(ground(illuminance(53)), 80, 100, "a clear June noon in Helsinki");
  near(ground(illuminance(6.4)), 5, 10, "a clear noon at Christmas");
  near(ground(illuminance(53, 1)), 14, 22, "overcast in June");
  near(ground(illuminance(6.4, 1)), 1.5, 4, "overcast at Christmas");
  near(ground(illuminance(0)), .3, 1.2, "sunset");
  near(ground(illuminance(-6)), .002, .02, "the end of civil dusk");
});

test("a low sun is warm, the sky is blue and cloud is nearly neutral", () => {
  const low = illuminance(6).sun, high = illuminance(53).sun;
  // 3,200 K and 5,100 K.
  near(low[0] / low[2], 6, 8.5, "six degrees");
  near(high[0] / high[2], 1.4, 1.7, "June");
  assert(illuminance(30).sky[2] > 1.3 * illuminance(30).sky[0]);
  const [r, , b] = illuminance(30, 1).sky;
  assert(r / b > .8 && r / b < 1);
});

test("in the picture shade is deeper in June than at Christmas", () => {
  const share = (h) => { const { sun, sky } = exposed(h); return sky[1] / (sun[1] * Math.sin(h * Math.PI / 180) + sky[1]); };
  near(share(53), .12, .22, "June");
  near(share(6.4), .6, .85, "Christmas");
  assert(exposed(6.4).sky[1] > exposed(53).sky[1]);
});

test("the camera keeps up with the day, and night falls all the same", () => {
  const level = (h, cloud) => { const { sun, sky } = exposed(h, cloud); return Math.sqrt(sun[1] * Math.max(0, Math.sin(h * Math.PI / 180)) + sky[1]); };
  for (let h = 5; h < 55; h++) for (const cloud of [0, .5, 1]) near(level(h, cloud), .7, 1.4, `${h} degrees, cloud ${cloud}`);
  assert(level(-3) < .5 && level(-6) < .3);
  for (const v of [...lightOf(noon).sun, ...lightOf(noon).ambient]) assert.equal(v, 1);
});
test("under cloud the sky is brighter than any wall", () => {
  for (const h of [6, 14, 34, 53]) assert(cloudOverhead(h) > onScreen(Math.sqrt(exposed(h, 1).sky[1])));
});

test("a white wall in a low sun is orange on the screen, not lemon", () => {
  const { sun, sky } = exposed(6), facing = Math.cos(6 * Math.PI / 180), wall = sun.map((v, i) => .86 * Math.sqrt(v * facing + .6 * sky[i]));
  const peak = Math.max(...wall), [r, g, b] = wall.map((v) => v * onScreen(peak) / peak);
  assert(r < 1);
  near(g / r, .78, .86, "green");
  near(b / r, .45, .62, "blue");
  for (let v = 0; v < 5; v += .1) assert(onScreen(v + .1) > onScreen(v) && onScreen(v) < 1);
});

test("what paints its own light is never lit twice as strong as at noon", () => {
  for (let h = -12; h < 55; h++) for (const cloud of [0, 1]) for (const v of lightOf(h, cloud).ambient) assert(v < 1.1, `${h}: ${v}`);
  assert(Math.min(...lightOf(6).ambient) > .85);
});
