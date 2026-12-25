import test from "node:test";
import assert from "node:assert/strict";
import { ExternalTexture, PerspectiveCamera } from "three";
import { lampAir } from "../finish.js";
import { lightField } from "../light-field.js";
import { sky } from "../lighting.js";
import { lampHeads } from "../street-irradiance.js";
import { lightAir, prepareLampAir, rest } from "../lamp-air.js";
import { lampAirWGSL, mostLamps } from "../lamp-air-wgsl.js";
import { standInCard } from "./stand-in-card.js";

const card = standInCard(), known = new Map(), renderer = { getContext: () => card, domElement: { addEventListener() {} }, properties: { get: (texture) => known.get(texture) ?? known.set(texture, {}).get(texture) } };
const view = new PerspectiveCamera(45, 1.6, 0.1, 1000);
view.position.set(0, 1.7, 0);
view.updateMatrixWorld();
const heightAt = () => 0, street = { cars: [], actors: [], heightAt, thick: 0.01 };
const lampsIn = () => {
  const { bound } = card.passes.at(-1).steps[0], u = bound[0].resource.numbers, list = [];
  for (let i = 0; i < u[23]; i++) list.push(u.slice(32 + 12 * i, 44 + 12 * i));
  return list;
};
const put = (...points) => Object.assign(lampHeads, { points: new Float32Array(points.flat()), count: points.length, from: points.length, to: points.length, turn: lampHeads.turn + 1 });

test("nothing is lit by day, in dry air, or before the kernel is built", async () => {
  sky.lampMix.value = 1;
  lightField.cityGlow.value = new ExternalTexture({ gpu: {} });
  put([0, 8, -10]);
  assert.equal(lightAir(renderer, view, street), false);
  await prepareLampAir(renderer);
  assert.equal(lightAir(renderer, view, { ...street, thick: 0 }), false);
  sky.lampMix.value = 0;
  assert.equal(lightAir(renderer, view, street), false);
  assert.equal(lampAir.airSpan.value.z, 0);
  assert.equal(card.passes.length, 0);
});

test("lamps ahead shine, those behind the back and far away do not", () => {
  sky.lampMix.value = 1;
  put([0, 8, -10], [0, 8, 40], [0, 8, -400]);
  assert.equal(lightAir(renderer, view, street), true);
  assert.deepEqual(lampsIn().map(([x, y, z]) => [x, y, z]), [[0, 8, -10]]);
  assert.equal(lampAir.airSpan.value.z, 1);
  // Three.js binds a volume only by what it keeps for it.
  for (const { value } of [lampAir.airLight, lampAir.airSum]) assert.equal(known.get(value).__webglTexture, value.sourceTexture);
  rest();
  assert.equal(lampAir.airSpan.value.z, 0);
});

test("a car sends its beam the way it drives, and a tram has two and its lit panes", () => {
  put();
  const car = { x: 0, z: -20, dx: 0, dz: 1, shape: 0.3, alpha: 1 };
  lightAir(renderer, view, { ...street, cars: [car] });
  const [left, right, tail] = lampsIn();
  assert(left[6] > 0.9 && right[6] > 0.9 && left[2] > -20 && tail[2] < -20 && tail[6] < 0);
  assert(Math.abs(left[0] + right[0]) < 1e-5 && left[0] !== right[0]);
  lightAir(renderer, view, { ...street, actors: [{ x: 0, z: -30, angle: 0, mode: "tram" }, { x: 0, z: -30, angle: 0, mode: "ferry" }] });
  const kinds = lampsIn().map((l) => l[7]);
  assert.deepEqual(kinds, [1, 1, 1, 2]);
});

test("lamps of squares reach further, bulbs on a string count as one faint light", () => {
  put([0, 7, -10], [0, 14, -30], [1, 5, -21], [2, 5, -22], [3, 5, -23]);
  Object.assign(lampHeads, { from: 1, to: 2, turn: lampHeads.turn + 1 });
  lightAir(renderer, view, street);
  const [lamp, square, string, ...more] = lampsIn();
  assert.equal(more.length, 0);
  assert.equal(square[3], 2 * lamp[3]);
  assert.deepEqual(string.slice(0, 3), [2, 5, -22]);
  assert(string[8] < lamp[8] / 5);
});

test("the list never outgrows the kernel, and the nearest stay", () => {
  put(...Array.from({ length: 200 }, (_, i) => [0, 8, -5 - i / 2]));
  lightAir(renderer, view, street);
  const list = lampsIn();
  assert.equal(list.length, mostLamps);
  assert(list.every((l) => l[2] > -5 - mostLamps / 2));
});

test("the numbers stand where the kernel looks for them", () => {
  const struct = lampAirWGSL(160, 96).match(/struct Air\{(.*?)\}/)[1];
  assert.equal(struct, `toWorld:mat4x4f,rays:vec4f,depth:vec4f,low:vec3f,cells:f32,near:vec3f,panes:f32,lamps:array<vec4f,${mostLamps * 3}>`);
});

test("in fog the light is known, but the last pass adds nothing of its own", () => {
  put([0, 8, -10]);
  assert.equal(lightAir(renderer, view, { ...street, thick: 0, gather: false }), true);
  assert.deepEqual([lampAir.airSpan.value.z, lampAir.airSpan.value.w], [1, 0]);
  rest();
});

test("without a map of the city light the lamps shine all the same", () => {
  const { value } = lightField.cityGlow;
  lightField.cityGlow.value = null;
  put([0, 8, -10]);
  assert.equal(lightAir(renderer, view, street), true);
  lightField.cityGlow.value = value;
});
