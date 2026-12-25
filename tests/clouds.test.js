import test from "node:test";
import assert from "node:assert/strict";
import { cloudNoise, noiseSize as n } from "../cloud-noise.js";
import { cloudGround, cloudSky, cloudSunGLSL, deck, setClouds } from "../cloud-sky.js";
import { createClouds } from "../clouds.js";
import { setSkyTime } from "../lighting.js";
import { deckOf } from "../weather-sky.mjs";
import { parseHelsinki } from "../domain/helsinki-day.js";

const quiet = { cloud: null, cover: 0, mist: 0, rate: null, windX: 0, windZ: 0 };

test("cloud noise repeats without a seam and covers what is asked of it", () => {
  const data = cloudNoise(), at = (x, y, z, k) => data[2 * ((z * n + y) * n + x) + k];
  assert.equal(data.length, 2 * n ** 3);
  for (const k of [0, 1]) {
    // The step over the edge is no larger than the steps inside.
    const step = (a, b) => {
      let sum = 0;
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) sum += Math.abs(at(a, i, j, k) - at(b, i, j, k));
      return sum / n ** 2;
    };
    const inside = [10, 20, 30, 40, 50].map((x) => step(x, x + 1));
    assert.ok(step(n - 1, 0) < 1.4 * Math.max(...inside), `field ${k}: ${step(n - 1, 0)} against ${inside}`);
  }
  for (const share of [.2, .5, .8]) {
    let covered = 0;
    for (let i = 0; i < data.length; i += 2) covered += data[i] > 255 * (1 - share);
    assert.ok(Math.abs(covered / n ** 3 - share) < .02, `${share}: ${covered / n ** 3}`);
  }
});

test("the weather decides the clouds, and without it nothing is claimed", () => {
  assert.equal(deckOf(quiet), null);
  setClouds({ share: 1 });
  setClouds(null);
  assert.equal(deck.asked.share, .25);
  const clear = deckOf({ ...quiet, cloud: 0 });
  assert.equal(clear.share, 0);
  assert.equal(clear.ice, 0);
  const broken = deckOf({ ...quiet, cloud: .5 }), closed = deckOf({ ...quiet, cloud: 1 });
  assert.equal(broken.share, .5);
  assert.equal(broken.sheet, 0);
  assert.ok(closed.share > 1 && closed.sheet === 1, "eight eighths leave no gap");
  const rain = deckOf({ ...quiet, cloud: 1, rate: 3 });
  assert.ok(rain.low < closed.low && rain.thick > closed.thick, "rain cloud is low and dark");
});

test("a material that is out of textures brings the share of sun as a varying", () => {
  assert.match(cloudSunGLSL("fragment"), /#ifdef CLOUD_ABOVE\nvarying float cloudAbove;/);
  assert.doesNotMatch(cloudSunGLSL("vertex"), /varying/);
  // Sixteen textures are all there are: the ground of the clouds takes one.
  assert.equal(cloudSunGLSL("fragment").match(/uniform sampler/g).length, 1);
});

// Counts what would be drawn. Nothing reaches a GPU.
function bench() {
  const drawn = [];
  let target = null;
  return {
    drawn, autoClear: true, info: { programs: [] },
    properties: { get: () => ({ currentProgram: { isReady: () => true, getUniforms() {} } }) },
    compile() {}, getContext: () => ({ whole: async () => {} }),
    getScissorTest: () => false, setScissorTest() {}, getScissor: (to) => to, setScissor() {},
    getRenderTarget: () => target,
    setRenderTarget(to) { target = to; },
    render(mesh) {
      // Asks for the pipeline and covers nothing.
      if (target.scissorTest && !target.scissor.z) return;
      const { drift, eye, tile } = mesh.material.uniforms;
      drawn.push({ map: target, drift: drift.value.toArray(), eye: eye.value.toArray(), tile: tile.value.toArray() });
    },
  };
}
const run = (update, from, seconds, eye = { x: 0, z: 0 }) => {
  for (let i = 0; i <= seconds * 60; i++) update(from + i * 1000 / 60, eye);
};

test("one tile a frame once a sky stands, and the same clouds at the same time", async () => {
  setSkyTime(parseHelsinki("2026-06-21T14:00"));
  setClouds(null);
  const one = bench(), update = await createClouds(one);
  run(update, 600_000, 8);
  assert.equal(cloudSky.cloudBlend.value.y, 1, "a sky is on show");
  assert.ok(cloudGround.cloudFrame.value.w > 0, "and its shadows");
  const before = one.drawn.length;
  update(608_100, { x: 0, z: 0 });
  update(608_120, { x: 0, z: 0 });
  assert.ok(one.drawn.length - before <= 2, "no frame draws more than one tile");
  // A map that is on show is never drawn into.
  const shown = cloudSky.cloudNext.value;
  for (let i = 0; i < 60; i++) {
    const count = one.drawn.length, blending = cloudSky.cloudBlend.value.x < 1;
    update(608_140 + i * 16, { x: 0, z: 0 });
    for (const { map } of one.drawn.slice(count))
      if (!blending && cloudSky.cloudNext.value === shown) assert.notEqual(map.texture, shown);
  }
  // The next map takes over without a jump: each instant of it moves the sky
  // as far as the wind blows.
  let place = cloudSky.cloudWind.value.clone();
  for (let i = 0; i < 600; i++) {
    update(609_120 + i * 16, { x: 0, z: 0 });
    assert.ok(place.distanceTo(cloudSky.cloudWind.value) < 2e-4);
    place = cloudSky.cloudWind.value.clone();
  }
  // Another visit that arrives at the same instant finds the same sky.
  const two = bench(), other = await createClouds(two);
  run(other, 600_000, 0);
  assert.deepEqual(two.drawn[0].drift, one.drawn[0].drift);
  // And so does the same page after its clock went back.
  const from = one.drawn.length;
  run(update, 600_000, 0);
  assert.deepEqual(one.drawn[from].drift, two.drawn[0].drift);
});

test("on a phone a finished sky rests, but not when another one is asked for", async () => {
  setSkyTime(parseHelsinki("2026-06-21T14:00"));
  setClouds(null);
  const phone = bench(), update = await createClouds(phone, { compact: true, touch: true });
  const still = [];
  let most = 0;
  for (let i = 0; i < 40 * 60; i++) {
    const count = phone.drawn.length;
    update(600_000 + i * 1000 / 60, { x: 0, z: 0 });
    most = Math.max(most, phone.drawn.length - count);
    if (i > 5 * 60) still.push(phone.drawn.length === count);
  }
  const share = still.filter(Boolean).length / still.length;
  assert.ok(share > .85, `nothing is drawn in ${share} of the pictures`);
  assert.ok(share < 1, "the clouds go on");
  assert.ok(most <= 2, `${most} draws in one picture`);
  // It rests now. The weather changes, and the next picture begins a new sky.
  const at = 640_000;
  setClouds({ share: 1 });
  const before = phone.drawn.length;
  for (let i = 0; i < 5; i++) update(at + i * 16, { x: 0, z: 0 });
  assert.ok(phone.drawn.length > before);
  setClouds(null);
});

test("below the ground no cloud is drawn, and the sky goes on afterwards", async () => {
  setSkyTime(parseHelsinki("2026-06-21T14:00"));
  setClouds(null);
  const down = bench(), update = await createClouds(down, { compact: false, touch: false });
  let at = 600_000;
  const run = (seconds, seen) => { const from = down.drawn.length; for (let i = 0; i < seconds * 60; i++) update(at += 1000 / 60, { x: 0, z: 0 }, seen); return down.drawn.length - from; };
  assert.ok(run(5, true) > 0);
  assert.equal(run(30, false), 0);
  assert.ok(run(5, true) > 0);
});

test("pages with different pasts show one sky ninety frames after the clock is set", async () => {
  setSkyTime(parseHelsinki("2026-06-21T14:00"));
  setClouds(null);
  const seen = [];
  for (const seconds of [4, 7.3]) {
    const gpu = bench(), update = await createClouds(gpu);
    run(update, 1000, seconds);
    for (let i = 0; i < 90; i++) update(600_000 + i * 1000 / 60, { x: 0, z: 0 });
    const from = gpu.drawn.map(({ tile }, i) => tile[0] === 0 && tile[1] === 0 && tile[3] < .2 ? i : -1).filter((i) => i >= 0);
    seen.push([cloudSky.cloudBlend.value.toArray(), cloudSky.cloudDrift.value.toArray(), cloudGround.cloudFrame.value.toArray(),
      cloudGround.cloudTurn.value, from.slice(-2).map((i) => gpu.drawn[i].drift)]);
    assert.ok(cloudSky.cloudBlend.value.x === 1, "nothing of the past is left");
  }
  assert.deepEqual(seen[0], seen[1]);
});

test("a change of the weather never leaves the sky without an end", async () => {
  setSkyTime(parseHelsinki("2026-06-21T14:00"));
  setClouds(null);
  const gpu = bench(), update = await createClouds(gpu);
  run(update, 600_000, 5);
  const first = cloudSky.cloudNext.value;
  // Readings that keep changing, faster than a sky can be finished.
  let swaps = 0, last = first;
  for (let i = 0; i < 60 * 30; i++) {
    if (i % 20 === 0) setClouds(deckOf({ ...quiet, cloud: (i / 20 % 2) ? 1 : 0, windX: i % 7 }));
    update(605_020 + i * 1000 / 60, { x: 0, z: 0 });
    if (cloudSky.cloudNext.value !== last) { swaps++; last = cloudSky.cloudNext.value; }
    for (const v of [...cloudSky.cloudDrift.value.toArray(), ...cloudGround.cloudFrame.value.toArray()]) assert.ok(Number.isFinite(v));
  }
  assert.ok(swaps > 2, `${swaps} skies in thirty seconds`);
  // A clock that jumps while the next one is half done.
  update(900_000, { x: 0, z: 0 });
  update(300_000, { x: 9000, z: 0 });
  run(update, 300_016, 5);
  assert.equal(cloudSky.cloudBlend.value.y, 1);
  setClouds(null);
});

test("the map of the sky finds the direction it was marched for", async () => {
  // Both ways in plain JavaScript, taken from the shaders themselves.
  const { skyRayGLSL, cloudMapGLSL, skyShare } = await import("../cloud-sky.js");
  const vec2 = (x, y) => ({ x, y }), vec3 = (x, y, z) => ({ x, y, z });
  const js = (glsl) => glsl.replace(/vec[23] (\w+)\((?:vec\d) (\w+)\)/, "return function $1($2)").replace(/\b(float|vec2) (?=[a-z])/g, "let ");
  const tools = { cos: Math.cos, sin: Math.sin, sqrt: Math.sqrt, atan: Math.atan2, asin: Math.asin, max: Math.max, clamp: (x, a, b) => Math.min(b, Math.max(a, x)), step: (e, x) => +(x >= e), vec2, vec3 };
  const make = (glsl) => new Function(...Object.keys(tools), js(glsl))(...Object.values(tools));
  const ray = make(skyRayGLSL), uv = make(cloudMapGLSL.slice(cloudMapGLSL.indexOf("vec2 cloudUV"), cloudMapGLSL.indexOf("// Where a ray meets")));
  for (let up = .002; up < 1.55; up += .037) for (let side = -3.1; side < 3.14; side += .21) {
    const to = vec3(Math.cos(side) * Math.cos(up), Math.sin(up), Math.sin(side) * Math.cos(up));
    const at = uv(to), back = ray({ x: at.x / skyShare, y: at.y });
    const apart = Math.hypot(to.x - back.x, to.y - back.y, to.z - back.z);
    assert.ok(apart < 1e-4, `${up.toFixed(3)}, ${side.toFixed(2)}: ${apart}`);
    assert.ok(at.x > 0 && at.x < skyShare && at.y > 0 && at.y < 1);
  }
});
