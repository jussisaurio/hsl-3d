// One of the quick checks: npm run test:contracts
import { reportWarmup } from "../presentation/warmup-state.js";
import { PerspectiveCamera, Vector4 } from "three";
import assert from "node:assert/strict";
import { setFixedLight } from "../lighting.js";
import { readFileSync } from "node:fs";
const source = readFileSync("optics.js", "utf8");
assert(source.includes("rayScale.value.set(m[0], m[5])"));
assert(source.includes("rayOrigin.value.set(m[12], m[13], m[14])"));
assert(source.includes("depthScale.value.set(m[11], m[15])"));
let count = 0,
  worst = 0;
for (const [w, h] of [
  [1766, 1096],
  [390, 844],
  [1921, 1081],
]) {
  for (const [fov, near] of [
    [45, 1],
    [86, 0.169],
    [54, 0.169],
  ]) {
    const camera = new PerspectiveCamera(fov, w / h, near, 90000);
    for (const shift of [0, 154]) {
      camera.setViewOffset(w, h, 0, shift, w, h);
      const inv = camera.projectionMatrixInverse,
        m = inv.elements;
      for (const depth of [0, 0.5, 0.9, 0.999, 0.99999, 1])
        for (const [x, y] of [
          [0.5, 0.5],
          [w - 0.5, h - 0.5],
          [w / 2, h / 2],
          [13.5, 241.5],
        ])
          for (let offset = -48; offset <= 48; offset++) {
            const u = x / w,
              v = y / h,
              a = offset / w,
              b = -offset / h;
            const ref = new Vector4(
              (u + a) * 2 - 1,
              (v + b) * 2 - 1,
              depth * 2 - 1,
              1,
            ).applyMatrix4(inv);
            const divisor = m[11] * (depth * 2 - 1) + m[15];
            const ray = [
              m[12] + m[0] * (2 * u - 1) + 2 * m[0] * a,
              m[13] + m[5] * (2 * v - 1) + 2 * m[5] * b,
              m[14],
            ];
            for (let k = 0; k < 3; k++)
              worst = Math.max(
                worst,
                Math.abs(ray[k] / divisor - ref.getComponent(k) / ref.w),
              );
            count++;
          }
    }
  }
}
assert(worst < 1e-8);
console.log("Perspective contact samples", count, "worst error (m)", worst);

// Contact shade measures how far opposite samples fold towards the eye.
// Any plane must read as flat, however it is seen; an inside corner must
// not, and an outside corner must bend away.
{
  const unit = v => { const l = Math.hypot(...v); return v.map(x => x / l); };
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const hit = (ray, n, d) => ray.map(x => x * d / dot(ray, n));
  const fold = (p, a, b) => {
    const u = unit(a.map((x, i) => x - p[i])), v = unit(b.map((x, i) => x - p[i]));
    const sum = u.map((x, i) => x + v[i]);
    return dot(sum, p) < 0 ? Math.hypot(...sum) : -Math.hypot(...sum);
  };
  for (const n of [[0, 1, 0], [.3, .2, .9], [.01, 1, .02]])
    for (const [x, y] of [[.03, 0], [.002, .02], [-.01, .015]]) {
      const at = (s) => hit([.1 + s * x, -.2 + s * y, -1], n, -1.6);
      assert(Math.abs(fold(at(0), at(1), at(-1))) < 1e-9);
    }
  const p = [0, -1.6, -10];
  assert(fold(p, [0, -.6, -10.1], [0, -1.6, -9]) > .5, "wall behind paving");
  assert(fold(p, [0, -1.6, -11], [0, -2.6, -10]) < 0, "edge of a platform");
}

// Shader warm-up must select the same colour space as the city pass and
// leave no staging target bound, including on synchronous compiler errors.
const { compileCity } = await import("../optics.js");
for (const [cores, quality, maxSamples, offscreen] of [
  [8, 1, 4, true],
  [8, 0.8, 4, true],
  // Quality takes pixels, not passes.
  [8, 0.55, 4, true],
  [8, 1, 2, false],
  [4, 1, 4, false],
]) {
  Object.defineProperty(navigator, "hardwareConcurrency", { value: cores, configurable: true });
  for (const fail of [true, false]) {
    const object = {}, camera = {}, scene = {};
    let bound = null, disposed = 0, calls = 0;
    const renderer = {
      capabilities: { maxSamples },
      getRenderTarget: () => bound,
      setRenderTarget(target) { bound = target; },
      compileAsync(o, c, s) {
        calls++;
        assert.equal(o, object);
        assert.equal(c, camera);
        assert.equal(s, scene);
        assert.equal(!!bound, offscreen);
        bound?.addEventListener("dispose", () => disposed++);
        if (fail) throw Error("compile failed");
        return Promise.resolve();
      },
    };
    const run = () => compileCity(renderer, object, camera, quality, scene);
    if (fail) assert.throws(run, /compile failed/);
    else run();
    assert.equal(bound, null);
    assert.equal(calls, 1);
    assert.equal(disposed, Number(offscreen));
  }
}
delete navigator.hardwareConcurrency;

// Aerial programs are optional. A late completion after tile eviction
// must never replace a program on any material in the old tile.
const { prepareAtlas, prepareTerrainShader } = await import("../aerial-atlas.js");
const { ShaderMaterial, Box3, Vector3, BufferGeometry } = await import("three");
const idle = [];
globalThis.requestIdleCallback = fn => idle.push(fn);
reportWarmup(1, 1, true);
for (const scenario of ["compact", "compact-ready", "early", "late", "ready", "failed"]) {
  const view = new PerspectiveCamera();
  view.position.y = 710;
  view.updateMatrixWorld();
  const entry = {
    compact: scenario.startsWith("compact"),
    quality: .7,
    city: [40, 100].map(value => ({
      geometry: Object.assign(new BufferGeometry(), {
        boundingBox: new Box3(new Vector3(0,0,0), new Vector3(1200,value,1200)),
      }),
      material: new ShaderMaterial({ uniforms: { roofLimit: { value } } }),
    })),
  };
  const [low, high] = entry.city.map(m => m.material);
  const original = low.customProgramCacheKey();
  const general = low.onBeforeRender;
  let bound = null, finish, warmed, disposed = 0;
  const renderer = {
    sceneSamples: entry.compact ? 0 : 4,
    capabilities: { maxSamples: entry.compact ? 0 : 4 },
    getRenderTarget: () => bound,
    setRenderTarget(target) { bound = target; },
    compileAsync(object) {
      assert.equal(!!bound, !entry.compact);
      warmed = object.material.customProgramCacheKey();
      object.material.addEventListener("dispose", () => disposed++);
      return new Promise((resolve, reject) => {
        finish = scenario === "failed" ? reject : resolve;
      });
    },
  };
  prepareAtlas(entry, renderer, view, scenario !== "compact");
  prepareAtlas(entry, renderer, view, scenario !== "compact");
  if (scenario === "compact") {
    assert.equal(idle.length, 0);
    continue;
  }
  assert.equal(idle.length, 1);
  if (scenario === "ready") {
    reportWarmup(0, 1, false);
    idle.shift()();
    assert(!finish, "the first view goes first");
    reportWarmup(1, 1, true);
    prepareAtlas(entry, renderer, view, true);
    const external = {};
    bound = external;
    idle.shift()();
    assert.equal(bound, external);
    assert(!finish);
    bound = null;
    prepareAtlas(entry, renderer, view, true);
    assert.equal(idle.length, 1, "busy target can retry");
  }
  if (scenario === "early") low.dispose();
  idle.shift()();
  assert.equal(bound, null);
  if (scenario === "early") {
    assert(!finish);
    continue;
  }
  assert.equal(low.onBeforeRender, general);
  if (scenario === "late") low.dispose();
  finish();
  await Promise.resolve();
  await Promise.resolve();
  if (scenario === "ready" || scenario === "compact-ready") {
    const draw = m => m.onBeforeRender(renderer, null, view);
    draw(low);
    draw(high);
    assert.notEqual(warmed, original);
    assert.equal(low.customProgramCacheKey(), warmed);
    assert.equal(high.customProgramCacheKey(), original);
    const version = low.version;
    draw(low);
    assert.equal(low.version, version);
    view.position.y = 666;
    view.updateMatrixWorld();
    draw(low);
    assert.equal(low.customProgramCacheKey(), original);
    // A wide sheet can span the camera and a distant neighbourhood.
    // The nearest point stays eligible for all detail until the entire
    // sheet clears the limit, including on an oblique approach.
    for (const [x, z, far] of [[20,20,false],[-627,10,false],[-628,10,true],
        [-444,-444,true],[-443,-443,false],[1201,1190,false]]) {
      view.position.set(x, 6, z);
      view.updateMatrixWorld();
      draw(low);
      assert.equal(low.customProgramCacheKey(), far ? warmed : original);
    }
    low.dispose();
  } else assert.equal(low.onBeforeRender, general);
  assert.equal(disposed, 1);
}
// Do not lose headlight spill or projected shore reflections on a
// camera cut, even while the terrain-only program is already resident.
{
  setFixedLight(true);
  const view = new PerspectiveCamera();
  const uniforms = { daylight: { value: true }, coachCount: { value: 0 }, shoreStrength: { value: 0 } };
  const material = new ShaderMaterial({ uniforms });
  const ground = { material, geometry: new BufferGeometry(), userData: { high: 35 } };
  const entry = { ground, quality: .7 };
  let warmed, disposed = 0;
  const renderer = {
    capabilities: { maxSamples: 4 },
    getRenderTarget: () => null,
    setRenderTarget() {},
    async compileAsync(mesh) {
      warmed = mesh.material.customProgramCacheKey();
      mesh.material.addEventListener("dispose", () => disposed++);
    },
  };
  const original = material.customProgramCacheKey();
  view.position.y = 282;
  view.updateMatrixWorld();
  prepareTerrainShader(entry, renderer, view);
  assert.equal(idle.length, 0);
  view.position.y++;
  view.updateMatrixWorld();
  prepareTerrainShader({ ...entry, compact: true }, renderer, view);
  assert.equal(idle.length, 0);
  prepareTerrainShader(entry, renderer, view);
  uniforms.coachCount.value = 1;
  idle.shift()();
  assert(!warmed, "nearby headlights cancel queued terrain link");
  uniforms.coachCount.value = 0;
  prepareTerrainShader(entry, renderer, view);
  prepareTerrainShader(entry, renderer, view);
  assert.equal(idle.length, 1);
  idle.shift()();
  await Promise.resolve();
  assert.notEqual(warmed, original);
  for (const [height, coaches, shore, far] of [
    [283,0,0,true], [283,1,0,false], [900,0,0,true],
    [900,0,.001,false], [282,0,0,false], [284,0,0,true], [-500,0,0,false],
  ]) {
    view.position.y = height;
    view.updateMatrixWorld();
    uniforms.coachCount.value = coaches;
    uniforms.shoreStrength.value = shore;
    material.onBeforeRender(renderer, null, view);
    assert.equal(material.customProgramCacheKey(), far ? warmed : original);
  }
  uniforms.daylight.value = false;
  view.position.y = 900;
  view.updateMatrixWorld();
  material.onBeforeRender(renderer, null, view);
  assert.equal(material.customProgramCacheKey(), original);
  material.dispose();
  assert.equal(disposed, 1);
}
delete globalThis.requestIdleCallback;
// Safari has no idle callback, and draws the far walls with the small program all the same.
{
  const view = new PerspectiveCamera(), material = new ShaderMaterial({ uniforms: { roofLimit: { value: 40 } } }), original = material.customProgramCacheKey(), timer = globalThis.setTimeout, later = [];
  view.position.y = 710;
  view.updateMatrixWorld();
  globalThis.setTimeout = (run) => later.push(run);
  const renderer = { sceneSamples: 4, capabilities: { maxSamples: 4 }, getRenderTarget: () => null, setRenderTarget() {}, compileAsync: async () => {} };
  prepareAtlas({ quality: .7, city: [{ geometry: Object.assign(new BufferGeometry(), { boundingBox: new Box3(new Vector3(), new Vector3(1200, 40, 1200)) }), material }] }, renderer, view, true);
  globalThis.setTimeout = timer;
  assert.equal(later.length, 1);
  later[0]();
  await new Promise((done) => setTimeout(done));
  material.onBeforeRender(renderer, null, view);
  assert.notEqual(material.customProgramCacheKey(), original);
}
// The shade multiplies a finished picture, haze included. It may only take
// from what shows through, by the same formula as every colour, and has to
// end softly before the pass stops looking.
{
  const source = readFileSync("optics.js", "utf8"), look = readFileSync("look.js", "utf8");
  assert.match(source, /return room\*min\(\.7,ao\*\.36\)\*\(1\.-haze\)\*smoothstep\(-2300\.,-1700\.,p\.z\);/);
  // Inside a cabin the fittings beside the eye take none, the street beyond the panes does.
  assert.match(source, /float room=1\.-cabin\*\(1\.-smoothstep\(5\.,9\.,-p\.z\)\);/);
  for (const text of [source, look]) assert.match(text, /\$\{hazeGLSL\}[^]*hazeShare\(/);
}
