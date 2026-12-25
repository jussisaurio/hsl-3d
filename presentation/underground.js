import { Color, Scene, WebGLRenderTarget } from "three";
import { daylight, sky } from "../lighting.js";

// What is drawn while the eye is below the ground, in place of the city. Its
// parts may belong to the city's scene as well: they are listed here, not moved.
const scene = new Scene();
scene.background = new Color(0);
scene.userData.sealed = true;
const always = new Set();
const people = [];
let aboard = false, afoot = false, company = false, rest = [];
function fill() {
  scene.children.length = 0;
  scene.children.push(...always, ...rest, ...(afoot || company ? people : []));
}
export const below = {
  scene,
  // Whether the eye is under the ground, and metres of track to the open air.
  // A ride sets it, and somebody who walks down there says so with walk().
  get deep() { return aboard || afoot; },
  set deep(on) {
    if (aboard && !on) { rest = []; fill(); }
    aboard = on;
  },
  walk(on) { if (on !== afoot) { afoot = on; fill(); } },
  get afoot() { return afoot; },
  // Whether the train with the visitor is at a hall that has people. Then nobody of
  // the street is drawn, only they are.
  get company() { return company; },
  set company(on) { if (on !== company) { company = on; fill(); } },
  // The figures of the crowd. From a train they would walk in the rock overhead.
  people(...meshes) { people.push(...meshes); fill(); },
  portal: Infinity,
  // What the ride sounds like, see metro.js. Undefined when nobody is aboard.
  ride: undefined,
  // What a place on foot sounds like, see metro-way.js, and whether the street is
  // overhead there, so that neither rain nor snow falls.
  place: undefined,
  sheltered: false,
  add: (...objects) => { for (const object of objects) always.add(object); fill(); },
  remove: (...objects) => { for (const object of objects) always.delete(object); fill(); },
  // The rest is told anew for every picture.
  show(objects) {
    rest = objects;
    fill();
  },
};
// On a ride the streets are not worth any work until the way out comes near. Whoever
// walks down there stands on a floor that belongs to the block of the station.
export const cityWaits = () => aboard && !afoot && below.portal > 700;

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

// Somebody who boards below ground comes out into a city that was never drawn,
// and what the driver has not drawn yet stays out of the picture at first. So
// it is drawn on a stamp beforehand, now and then, until nothing is missing.
// Again shortly before the way out, when other things have come into view.
const early = 450, late = 140;
let stamp, rehearsed = 0, turn = 0;
export function rehearseCity(renderer, roots, camera) {
  const part = below.portal > early ? 0 : below.portal > late ? 1 : 2;
  if (part <= rehearsed) {
    rehearsed = part;
    return;
  }
  if (turn++ % 4) return;
  stamp ??= new WebGLRenderTarget(4, 4, { samples: renderer.sceneSamples || 0 });
  const before = renderer.getRenderTarget();
  renderer.setRenderTarget(stamp);
  for (const root of roots) renderer.render(root, camera);
  renderer.setRenderTarget(before);
  if (!renderer.absent?.()) rehearsed = part;
}
