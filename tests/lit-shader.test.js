// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { asVariant, followVariants, holdVariants, litCompile, litKey, litSource, markBuilt, markReady, variantNow } from "../lit-shader.js";
import { ShaderMaterial } from "three";
import { overcast } from "../weather-sky.mjs";
import { coverFor, followSnow, loadSnow, setSnow, snowing, snowCover, snowMoving } from "../snow.js";
import { sunCrossing, inTwilight, twilightTurns, lampsLit, setFixedLight, setSkyTime, setWeatherAir, sky, skyEpoch, daylight } from "../lighting.js";
import { dayShare, lampShare, skyPalette } from "../domain/sky-palette.js";
import { parseHelsinki } from "../domain/helsinki-day.js";

test("unlit shaders pass through untouched", () => {
  const source = "void main(){gl_FragColor=vec4(1.);}";
  assert.equal(litSource(source, "fragment"), source);
});

test("lit entry points are wrapped once and lose their uniform", () => {
  const source = "uniform bool daylight,ready;\nvoid main(){gl_FragColor=vec4(daylight?1.:0.);}";
  const settled = litSource(source, "fragment");
  assert.equal(settled.match(/uniform\s+bool\s+daylight/g).length, 1);
  assert(!settled.includes("litMain"), "a settled light pays for one pass");
  const result = litSource(source, "fragment", true);
  assert.equal(result.match(/void main\(\)/g).length, 1);
  assert(result.includes("void litMain()"));
  // A loop, or a way round one half, and the driver does the work of both twice.
  assert.match(result, /void main\(\)\{(?:(?!\b(?:for|if|continue)\b)[\s\S])*$/, "both rigs run straight on");
  assert(result.includes("uniform bool ready;"));
  assert(!/uniform\s+bool\s+daylight/.test(result));
  assert.throws(() => litSource("bool a=daylight;", "fragment", true), /entry point/);
});

test("vertex programs dissolve smooth outputs but never flat ones", () => {
  const result = litSource(`uniform bool daylight;
    varying vec3 tint, glow; varying float wood;
    flat varying vec4 id;
    void main(){tint=vec3(daylight);}`, "vertex", true);
  for (const name of ["tint", "glow", "wood"]) assert(result.includes("*" + name + ";"), name);
  assert(!result.includes("*id;"));
});

test("all materials share the sky uniforms by identity", () => {
  const make = () => ({ uniforms: {}, vertexShader: "void main(){}",
    fragmentShader: "uniform bool daylight;void main(){gl_FragColor=vec4(daylight);}" });
  const a = make(), b = make();
  litCompile(a);
  litCompile(b);
  assert.equal(a.uniforms.dayMix, sky.dayMix);
  assert.equal(a.uniforms.sunRay, b.uniforms.sunRay);
});

test("fixed rigs use one pass at full light, with shadows from the light field", () => {
  setFixedLight(true);
  assert.equal(inTwilight(), false);
  assert.equal(lampsLit(), false);
  assert.deepEqual([...sky.sunLight.value], [1, 1, 1]);
  assert.deepEqual([...sky.skyLight.value], [1, 1, 1]);
  assert.deepEqual([...sky.skyParams.value], [1, 0, 0, 0]);
  setFixedLight(false);
  assert.equal(daylight.value, false);
  assert.equal(inTwilight(), false);
});

test("a crossing meets both fixed rigs without a jump", () => {
  setFixedLight(true);
  const dusk = sunCrossing(false), ray = [...sky.sunRay.value];
  dusk(0);
  sky.sunRay.value.forEach((v, i) => assert(Math.abs(v - ray[i]) < 1e-6));
  for (const v of [...sky.sunLight.value, ...sky.skyLight.value]) assert(Math.abs(v - 1) < 1e-3);
  assert.equal(sky.dayMix.value, 1);
  dusk(0.87);
  assert.equal(inTwilight(), true);
  dusk(1);
  assert.equal(sky.dayMix.value, 0);
  setFixedLight(false);
  const dawn = sunCrossing(true);
  dawn(1);
  setFixedLight(true);
  sky.sunRay.value.forEach((v, i) => assert(Math.abs(v - ray[i]) < 1e-6));
});

test("twilight selects a second program and settles back", () => {
  setFixedLight(true);
  followVariants();
  const material = new ShaderMaterial({ fragmentShader: "uniform bool daylight;void main(){gl_FragColor=vec4(daylight);}" });
  const plain = new ShaderMaterial();
  const day = litKey.call(material), other = litKey.call(plain), version = material.version;
  let warmed;
  asVariant({ dusk: true, snow: false }, () => { warmed = litKey.call(material); });
  assert.notEqual(warmed, day);
  assert.equal(litKey.call(material), day);
  setSkyTime(parseHelsinki("2026-12-23T15:45"));
  followVariants();
  assert.equal(material.version, version + 1);
  assert.equal(litKey.call(material), warmed);
  assert.equal(litKey.call(plain), other);
  assert.equal(plain.version, 0);
  material.dispose();
  setFixedLight(false);
  followVariants();
  assert.equal(material.version, version + 1, "a disposed material is left alone");
});

test("published vectors stay typed", () => {
  setSkyTime(parseHelsinki("2026-12-23T15:45"));
  for (const [name, { value }] of Object.entries(sky))
    assert(typeof value === "number" || value instanceof Float32Array, name);
});

test("cached scenery only expires when the sky visibly changes", () => {
  const start = parseHelsinki("2026-12-23T12:00");
  setSkyTime(start);
  const before = skyEpoch();
  assert.equal(setSkyTime(start + 1000), false);
  assert.equal(skyEpoch(), before);
  assert.equal(setSkyTime(start + 600000), true);
  setSkyTime(parseHelsinki("2026-12-23T15:45"));
  assert.equal(inTwilight(), true);
});

test("palette and lamp weights are continuous and ordered through dusk", () => {
  let last = skyPalette(-20);
  for (let e = -20; e <= 60; e += 0.05) {
    const next = skyPalette(e);
    for (const key of ["away", "glow", "zenith", "ambient", "sun"])
      next[key].forEach((v, i) => assert(Math.abs(v - last[key][i]) < 0.05, key + e));
    assert(dayShare(e) + lampShare(e) >= 1, "the scene always has a light rig");
    last = next;
  }
});

test("June keeps the evening sky all night and December does not", () => {
  const share = (text) => {
    setSkyTime(parseHelsinki(text));
    return [sky.dayMix.value, sky.lampMix.value];
  };
  assert(share("2026-06-22T01:20")[0] > 0.85);
  assert.deepEqual(share("2026-12-24T20:00"), [0, 1]);
  const lamps = ["15:15", "15:35", "15:55", "16:15", "16:45"].map((t) => share("2026-12-24T" + t)[1]);
  assert(lamps[0] < 0.1 && lamps[3] < 1 && lamps[4] === 1);
  assert(lamps[1] - lamps[0] > 0.1 && lamps[2] - lamps[1] > 0.1, "their light grows while the sky fades");
});

test("snow has its own variant, only for materials that carry it", async () => {
  const make = (body) => new ShaderMaterial({ vertexShader: "void main(){}",
    fragmentShader: "uniform bool daylight;void main(){" + body + "gl_FragColor=vec4(daylight);}" });
  setFixedLight(true);
  followVariants();
  const roof = make("\n#ifdef SNOW\n#endif\n"), tram = make("");
  const key = roof.customProgramCacheKey(), plain = tram.customProgramCacheKey();
  const before = tram.version;
  setSnow(1, true);
  followVariants();
  // The winter shader code is a separate download. Until it arrives every
  // material keeps its clear-day program.
  assert.equal(snowing(), false);
  assert.equal(roof.customProgramCacheKey(), key);
  await loadSnow();
  followVariants();
  assert.notEqual(roof.customProgramCacheKey(), key);
  assert.equal(tram.customProgramCacheKey(), plain);
  assert.equal(tram.version, before);
  const shader = { uniforms: {}, vertexShader: roof.vertexShader, fragmentShader: roof.fragmentShader };
  litCompile(shader);
  assert(shader.fragmentShader.startsWith("#define SNOW"));
  assert.equal(shader.uniforms.snowCover, snowCover);
  setSnow(0, true);
  followVariants();
  assert.equal(roof.customProgramCacheKey(), key);
});

test("snow follows measured depth, settles and melts completely", () => {
  setSnow(0, true);
  assert.equal(coverFor(null), 0);
  assert.equal(coverFor(0), 0);
  assert(coverFor(1) > 0.2 && coverFor(1) < 0.4);
  assert.equal(coverFor(40), 1);
  let now = 1000;
  followSnow(now);
  setSnow(1);
  for (let i = 0; i < 40; i++) followSnow((now += 100));
  assert(snowCover.value > 0.4 && snowCover.value < 0.6);
  for (let i = 0; i < 60; i++) followSnow((now += 100));
  assert.equal(snowCover.value, 1);
  setSnow(0);
  for (let i = 0; i < 40; i++) followSnow((now += 100));
  assert.equal(snowCover.value, 0);
  assert.equal(snowMoving(), false);
});

test("an overcast deck takes the sun away and hands it back exactly", () => {
  setFixedLight(true);
  const clear = [...sky.sunLight.value], air = [...sky.skyAway.value];
  setWeatherAir(1, 0.001, overcast);
  assert(sky.sunLight.value[0] < 0.1 * clear[0]);
  // A change of light keeps the cloud.
  setFixedLight(true);
  assert(sky.sunLight.value[0] < 0.1 * clear[0]);
  setWeatherAir(0, 0);
  assert.deepEqual([...sky.sunLight.value], clear);
  assert.deepEqual([...sky.skyAway.value], air);
});

test("a live sky asks for its other programs only shortly before it needs them", () => {
  const soon = (at) => { const ms = parseHelsinki(at); setSkyTime(ms); return twilightTurns(ms, ms + 15 * 60000); };
  assert.equal(soon("2026-12-23T12:00"), false);
  assert.equal(soon("2026-12-23T20:00"), false);
  const turns = [];
  for (let h = 13; h < 18; h++) for (const m of ["00", "10", "20", "30", "40", "50"]) if (soon(`2026-12-23T${h}:${m}`)) turns.push(h + ":" + m);
  // Once into twilight and once out of it.
  assert(turns.length >= 2 && turns.length <= 4, turns.join());
});

test("a live map keeps its programs until the others have been built", () => {
  setFixedLight(false);
  followVariants();
  const asked = [];
  // Earlier tests have built both, so start from a fresh pair.
  holdVariants((dusk) => asked.push(dusk));
  followVariants();
  setSkyTime(parseHelsinki("2026-12-23T15:45"));
  followVariants();
  assert.equal(variantNow().dusk, false);
  assert.deepEqual(asked, [true]);
  markBuilt(true);
  followVariants();
  assert.equal(variantNow().dusk, true);
  setFixedLight(false);
  followVariants();
  assert.equal(variantNow().dusk, false, "a set that was used before returns at once");
  holdVariants(undefined);
});

test("a vertex shader without a rig of its own is not dissolved at dusk", () => {
  // Varyings behind #ifdef do not exist in every variant of the program.
  const source = `
 #ifdef CABIN
 varying vec3 room;
 #endif
 varying vec2 cast_;
 void main(){cast_=sunThrow();gl_Position=vec4(0.);}`;
  const dusk = litSource(source, "vertex", true);
  assert.equal(dusk, litSource(source, "vertex", false));
  assert.doesNotMatch(dusk, /litMain|room=/);
  assert.match(litSource(source.replace("sunThrow()", "daylight?sunThrow():vec2(0.)"), "vertex", true), /litMain/);
});

test("a material that came late keeps its light until the other one is built", () => {
  const make = () => new ShaderMaterial({ fragmentShader: "uniform bool daylight;void main(){gl_FragColor=vec4(daylight);}" });
  const asked = [], known = make(), late = make();
  setFixedLight(false);
  followVariants();
  holdVariants((dusk) => asked.push(dusk));
  const plain = litKey.call(known);
  assert.equal(litKey.call(late), plain);
  followVariants();
  markReady({ dusk: true, snow: false }, known);
  markBuilt(true);
  setSkyTime(parseHelsinki("2026-12-23T15:45"));
  followVariants();
  assert.notEqual(litKey.call(known), plain);
  assert.equal(litKey.call(late), plain);
  followVariants();
  assert.deepEqual(asked, [true]);
  const version = late.version;
  markReady({ dusk: true, snow: false }, late);
  followVariants();
  assert.equal(litKey.call(late), litKey.call(known));
  assert(late.version > version);
  // What came during the dusk stays there until the day has it.
  const guest = make(), dusk = litKey.call(guest);
  setFixedLight(false);
  followVariants();
  assert.deepEqual([litKey.call(known), litKey.call(late), litKey.call(guest)], [plain, plain, dusk]);
  markReady({ dusk: false, snow: false }, guest);
  followVariants();
  assert.equal(litKey.call(guest), plain);
  holdVariants(undefined);
});

test("an output that only snow declares is summed only with snow", () => {
  const dusk = litSource(`uniform bool daylight;
varying vec3 room;
#ifdef SNOW
varying vec4 snow;
#endif
varying float after;
void main(){room=daylight?vec3(1.):vec3(0.);
#ifdef SNOW
snow=vec4(room,1.);
#endif
after=1.;}`, "vertex", true);
  assert.match(dusk, /#ifdef SNOW\nvec4 sum1=vec4\(0\.\);\n#endif/);
  assert.match(dusk, /#ifdef SNOW\nsum1=dayMix\*snow;\n#endif/);
  assert.match(dusk, /#ifdef SNOW\nsum1\+=\(1\.-dayMix\)\*snow;\n#endif/);
  assert.match(dusk, /#ifdef SNOW\nsnow=sum1;\n#endif/);
  assert.match(dusk, /after=sum2;/);
  // Without snow nothing outside a condition may name it.
  assert.doesNotMatch(dusk.replace(/#ifdef SNOW[\s\S]*?#endif/g, ""), /snow\b(?!Cover)|sum1/);
});

test("a texture that the snow shares with a program is declared once", async () => {
  const { snowLibrary, snowUniforms } = await import("../snow-cover.js"), { lampGLSL, lampUniforms } = await import("../street-irradiance.js");
  for (const dusk of [false, true]) {
    const source = litSource(`uniform bool daylight;${lampGLSL}\nvoid main(){gl_FragColor=vec4(daylight?0.:1.);}`, "fragment", dusk, snowLibrary);
    for (const name of ["sampler2D lampField", "vec2 lampCorner"]) assert.equal(source.split(`uniform ${name};`).length, 2, name);
  }
  for (const [name, slot] of Object.entries(snowUniforms)) assert.equal(slot, lampUniforms[name]);
});
