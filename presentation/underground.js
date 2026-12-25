import { Color, Scene } from "three";
import { daylight, sky } from "../lighting.js";

// What is drawn while the eye is below the ground, in place of the city. Its
// parts may belong to the city's scene as well: they are listed here, not moved.
const scene = new Scene();
scene.background = new Color(0);
scene.userData.sealed = true;
const always = new Set();
export const below = {
  scene,
  // Whether the eye is under the ground, and metres of track to the open air.
  deep: false,
  portal: Infinity,
  // What the ride sounds like, see metro.js. Undefined when nobody is aboard.
  ride: undefined,
  add: (object) => { always.add(object); },
  remove: (object) => { always.delete(object); },
  // The rest is told anew for every picture.
  show(objects) {
    scene.children.length = 0;
    scene.children.push(...always, ...objects);
  },
};
// The streets are not worth any work until the way out comes near.
export const cityWaits = () => below.deep && below.portal > 700;

// Day and night are the same down there: every material shows its night.
export function inTheDark(draw) {
  const day = daylight.value, mix = sky.dayMix.value, lamps = sky.lampMix.value;
  daylight.value = false;
  sky.dayMix.value = 0;
  sky.lampMix.value = 1;
  try {
    draw();
  } finally {
    daylight.value = day;
    sky.dayMix.value = mix;
    sky.lampMix.value = lamps;
  }
}
