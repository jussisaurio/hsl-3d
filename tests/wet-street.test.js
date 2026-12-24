import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { surfaceRain } from "../surface-rain.mjs";
import { roadUniforms } from "../road-light.js";
import { wetGLSL, wetStreet, wetUniforms } from "../wet-street.js";
import { nearestLamps } from "../wet-mirror.js";
import { createWeather } from "../weather-controller.mjs";

test("Streets get wet in seconds, puddles later, and both dry smoothly", () => {
  const film = surfaceRain(), pools = surfaceRain(6000, 26000), eye = { x: 0, z: 0 };
  film(0, 0, eye);
  pools(0, 0, eye);
  let now = 0, a, b, before;
  for (; now < 5000; ) { now += 50; a = film(now, 0.8, eye); b = pools(now, 0.8, eye); }
  assert.ok(a > 0.65 && b < 0.5, a + " " + b);
  for (before = a; now < 100000; before = a) {
    now += 50;
    a = film(now, 0, eye);
    b = pools(now, 0, eye);
    assert.ok(a <= before && before - a < 0.01);
    if (now === 25000) assert.ok(b > a);
  }
  assert.equal(a, 0);
});

test("Every cell knows the street lamp next to it", () => {
  const points = [100, 8, 100, 130, 6, 100, 9000, 8, 0], data = nearestLamps(new Float32Array(96 * 96 * 4), 0, 0, points, 3);
  const at = (x, z) => [...data.subarray(4 * (Math.floor(z / 4) * 96 + Math.floor(x / 4)), 4 * (Math.floor(z / 4) * 96 + Math.floor(x / 4)) + 4)];
  assert.deepEqual(at(104, 101), [100, 8, 100, 1]);
  assert.deepEqual(at(122, 95), [130, 6, 100, 1]);
  assert.equal(at(200, 200)[3], 0);
});

test("The ground materials share one mirror, and dry ones never read it", () => {
  for (const name in wetUniforms) assert.equal(roadUniforms[name], wetUniforms[name]);
  assert.equal(wetUniforms.wetShow.value, 0);
  assert.match(wetGLSL, /if\(wetShow>0\.\)/);
});

test("After rain is switched off, the street dries before the weather lets go", async () => {
  const module = await import("../precipitation.mjs");
  let now = 1e6, attached = null, disposed = 0;
  const mirror = Object.assign(() => {}, { expire() {}, dispose() { disposed++; } });
  const doc = new EventTarget(), scene = new T.Scene(), camera = new T.PerspectiveCamera();
  camera.position.set(245, 5, 420);
  const weather = createWeather({
    skyNoise: new T.Texture(), camera, scene,
    renderer: { domElement: { width: 800, height: 600 }, extensions: {} },
    heightAt: () => 2, roofAt: () => -Infinity, daylight: { value: true }, compact: false,
    wake() {}, live: () => true, attach: (to) => { attached = to; },
  }, { clock: () => now, doc, load: async () => ({ ...module, wetMirror: async () => mirror, linkRain: async () => {} }) });
  const run = (seconds) => { for (let i = 0; i < seconds * 10; i++) { now += 100; attached?.update(now, { online: true, regional: false }); } };
  weather.select("rain");
  await new Promise(setImmediate);
  run(10);
  const wet = roadUniforms.roadFilm.value;
  assert.ok(wet > 0.4, "wet " + wet);
  assert.equal(wetStreet.mirror, mirror);
  weather.select("off");
  assert.ok(attached, "the weather stays until the street is dry");
  run(3);
  assert.ok(roadUniforms.roadFilm.value > 0.6 * wet && roadUniforms.roadFilm.value < wet);
  assert.equal(wetStreet.mirror, mirror);
  run(150);
  assert.equal(roadUniforms.roadFilm.value, 0);
  assert.equal(wetStreet.mirror, null);
  assert.equal(attached, null);
  assert.equal(scene.children.length, 0);
  assert.equal(disposed, 1, "the images of the mirror are freed");
});
