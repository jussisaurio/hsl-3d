import * as T from "three";
import { computeOn } from "./gpu/compute.js";
import { compactDevice } from "./device.js";
import { sky } from "./lighting.js";
import { lampUniforms } from "./street-irradiance.js";
import { lightField } from "./light-field.js";
import { cells as wide, faces, settleWGSL, splatWGSL, storeys, traceWGSL, unrollWGSL } from "./bounce-wgsl.js";

// Light that bounces between houses, street and snow, around the eye. The
// finished picture knows the colour of every wall, lit window and lamp that is
// in it. Its light goes into cells of a metre and a half, which remember it
// when the eye turns away. From there it reaches the cells around it, and the
// next picture reads it from rows of the map of the city light that lie below
// the levels of the whole city. Where nobody has looked yet, a wall is grey.
const cell = 1.5;
let kit, turn = 0, last;
const inverse = new T.Matrix4(), numbers = new ArrayBuffer(256), f = new Float32Array(numbers), whole = new Int32Array(numbers);

function create(renderer) {
  const n = compactDevice() ? wide / 2 : wide, work = computeOn(renderer), all = n * n * storeys;
  kit = { n, work, seen: work.buffer(all * 16), known: work.buffer(all * 16), light: work.buffer(all * 32) };
  for (const [name, code] of Object.entries({ splat: splatWGSL, settle: settleWGSL, trace: traceWGSL, unroll: unrollWGSL }))
    kit[name] = work.kernel({ name: "bounce " + name, code: code(n) });
  renderer.domElement.addEventListener("webglcontextrestored", () => { kit = last = undefined; lightField.nearFrame.value.w = 0; }, { once: true });
}

// After each finished picture. `houses` is what city-light.js knows of them.
export function bounce(renderer, view, source, w, h, houses, floor) {
  const near = lightField.nearFrame.value;
  if (!lightField.cityGlow.value || view.position.y - floor > 70) { near.w = 0; last = undefined; return; }
  if (!kit) create(renderer);
  // The houses are being drawn anew. What is known stays as it is.
  if (!houses) return;
  const { n, work, seen, known, light, splat, settle, trace, unroll } = kit;
  if (![splat, settle, trace, unroll].every(({ ready }) => ready)) return;
  const eye = view.position, low = [Math.floor(eye.x / cell) - n / 2, Math.floor((floor - 3) / cell), Math.floor(eye.z / cell) - n / 2];
  const map = lightField.cityGlow.value, full = !last || last.map !== map || low.some((v, i) => v !== last.low[i]), high = full ? storeys : 4;
  last = { map, low };
  turn = (turn + 1) % 64;
  inverse.copy(view.projectionMatrixInverse);
  f.set(inverse.elements, 0);
  f.set(view.matrixWorld.elements, 16);
  f.set([w / source.width, h / source.height, w, h, turn * .7549 % 1, turn * .5698 % 1, turn % 4, .06], 32);
  whole.set(low, 40);
  const { frame } = houses;
  f.set([sky.dayMix.value, cell, 1 / frame.size, frame.x, frame.z], 43);
  f.set([...houses.ray, lightField.cityGlow.value.sourceTexture.h * 2 / 3], 48);
  f.set([...houses.power, 1, ...houses.air, sky.lampMix.value], 52);
  f.set([lampUniforms.lampCorner.value.x, lampUniforms.lampCorner.value.y, full ? 1 : 0], 60);
  const u = work.numbers(f);
  splat.run([{ bind: [u, source.texture, source.depthTexture, seen], groups: [Math.ceil(w / 64), Math.ceil(h / 64)] }]);
  settle.run([{ bind: [u, seen, known], groups: [n * 4 / 64, n * storeys / 4] }]);
  renderer.initTexture(lampUniforms.lampField.value);
  trace.run([{ bind: [u, known, light, houses.city, houses.ground, lampUniforms.lampField.value, houses.shade, work.soft], groups: [n / 4, high / 4, n / 4] }]);
  unroll.run([{ bind: [u, light, lightField.cityGlow.value], groups: [n * high / 8, n * faces / 8] }]);
  near.set(low[0], low[1], low[2], n);
}
