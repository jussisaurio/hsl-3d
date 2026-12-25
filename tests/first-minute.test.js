import test from "node:test";
import assert from "node:assert/strict";

let clock = 0;
performance.now = () => clock;
globalThis.requestAnimationFrame = (run) => setImmediate(() => run((clock += 16)));
const T = await import("three");
const { firstMinute } = await import("../presentation/first-minute.js");
const { isReady, litMaterials, variantNow } = await import("../lit-shader.js");
const { warmup } = await import("../presentation/warmup-state.js");

let visits = 0;
function setup({ latency = 1, pipeline = 2 } = {}) {
  const scene = new T.Scene(), camera = new T.PerspectiveCamera(), props = new Map(), drawn = [];
  const visit = ++visits + " ";
  let bound = null, busy = 0, asked = 0;
  const renderer = {
    sceneSamples: 4, autoClear: true, capabilities: { maxSamples: 4 }, info: { programs: [] },
    extensions: { has: () => true }, properties: { get: (m) => props.get(m) ?? {}, has: (m) => props.has(m) },
    getRenderTarget: () => bound, setRenderTarget: (t) => { bound = t; },
    async compileAsync(objects) {
      objects.traverse((object) => {
        const { material } = object;
        if (!warmup.may(object)) return;
        const program = { id: visit + material.name, left: latency, isReady: () => program.left-- <= 0,
          getUniforms: () => { asked++; return {}; } };
        renderer.info.programs.push(program);
        props.set(material, { currentProgram: program });
      });
    },
    adopt() {}, settled: () => --busy <= 0, hold() { busy = pipeline; },
    render(object) {
      const { drawRange, instanceCount } = object.geometry;
      drawn.push({ name: object.name, count: drawRange.count, instanceCount, samples: bound?.samples, visible: object.visible });
    },
  };
  const mesh = (name, program = name) => {
    const object = new T.Mesh(new T.BoxGeometry(), new T.ShaderMaterial());
    object.name = name;
    object.material.name = program;
    scene.add(object);
    return object;
  };
  const states = [];
  warmup.subscribe(({ done, total, ready }) => states.push({ done, total, ready }));
  const run = (options = {}) => firstMinute({ renderer, scene, camera, quality: () => 1,
    arrived: () => true, covered: () => true, passes: async () => {}, ...options });
  return { mesh, drawn, states, run, renderer, scene };
}

test("the station's kinds are drawn before the station is here, and once", async () => {
  const { mesh, drawn, run, scene } = setup();
  const sample = mesh("sample", "walls"), ahead = new T.Group();
  ahead.add(sample);
  assert(!scene.children.includes(sample));
  let frames = 0;
  await run({ ahead, arrived: () => {
    if (++frames === 40) assert.deepEqual(drawn.map(({ name }) => name), ["sample"]);
    return frames > 40;
  } });
  assert(frames > 40);
  assert.deepEqual(drawn.map(({ name }) => name), ["sample"]);
});

test("where nothing can be drawn ahead, the title stays for the first pictures of the station", async () => {
  const waits = [];
  for (const samples of [4, 0]) {
    const { mesh, run, renderer } = setup();
    renderer.sceneSamples = renderer.capabilities.maxSamples = samples;
    mesh("walls");
    let since = 0, frames = 0;
    const stop = warmup.subscribe(({ ready }) => { if (ready && !since) since = frames; });
    await run({ arrived: () => true, covered: () => { frames++; return true; } });
    stop?.();
    waits.push(since);
  }
  assert(waits[1] >= waits[0] + 2, String(waits));
});

test("hidden meshes are drawn once per kind, off screen, and left as they were", async () => {
  const { mesh, drawn, states, run, renderer } = setup();
  const ground = mesh("ground"), kit = mesh("kit");
  mesh("ground too", "ground");
  kit.visible = false;
  kit.geometry.setDrawRange(0, 0);
  await run();
  assert.deepEqual(drawn.map(({ name }) => name).sort(), ["ground", "kit"]);
  assert(drawn.every(({ count, samples, visible }) => count === 3 && samples === 4 && visible));
  assert.equal(kit.visible, false);
  assert.equal(kit.geometry.drawRange.count, 0);
  assert(!Object.hasOwn(ground, "onBeforeRender") && renderer.autoClear);
  assert.equal(renderer.getRenderTarget(), null);
  const last = states.at(-1);
  assert(last.ready && last.done === last.total);
  assert(states.every(({ done, total }) => done <= total));
});

test("a mesh that arrives late is still waited for", async () => {
  const { mesh, drawn, states, run } = setup();
  mesh("ground");
  let polls = 0;
  await run({ arrived: () => ++polls > 20 || (polls === 12 && !mesh("tram")) });
  assert(drawn.some(({ name }) => name === "tram"));
  assert(states.at(-1).ready);
});

test("the work stops, and says so, once the title is gone", async () => {
  const { mesh, drawn, states, run } = setup({ latency: 1e9 });
  mesh("ground");
  let frames = 0;
  await run({ covered: () => ++frames < 5 });
  assert.equal(drawn.length, 0);
  assert(states.at(-1).ready);
});

test("interiors come under the title in a turn of their own, or last if it goes early", async () => {
  for (const whole of [true, false]) {
    const { mesh, drawn, run } = setup(), work = [];
    mesh("cabin");
    mesh("ground");
    mesh("wall");
    const stop = warmup.subscribe((state) => state.work && work.push({ ...state.work, drawn: drawn.length }));
    let frames = 0, still = 0;
    await run({
      later: ({ name }) => name === "cabin", turns: () => [{ kind: "rides", name: "rides" }],
      covered: () => whole || ++frames < 6, quiet: () => ++still > 2,
    });
    stop();
    assert.equal(drawn.at(-1).name, "cabin");
    assert.deepEqual(drawn.map(({ name }) => name).sort(), ["cabin", "ground", "wall"]);
    const rides = work.filter(({ kind }) => kind === "rides");
    if (whole) assert.deepEqual(rides.at(-1), { kind: "rides", name: "rides", done: 1, total: 1, drawn: 3 });
  }
});

test("each light is linked and drawn under the title, and the present one stays", async () => {
  const { mesh, drawn, run, renderer, states } = setup();
  const lamp = mesh("lamp"), plain = mesh("plain");
  litMaterials.set(lamp.material, true);
  // Each light has a program of its own, as in Three.
  const { compileAsync } = renderer, lights = [];
  renderer.compileAsync = async (objects) => {
    const { dusk, snow } = variantNow();
    objects.traverse(({ material }) => {
      const base = material.name;
      lights.push([base, dusk, snow]);
      material.name = [base, dusk, snow].join();
      compileAsync({ traverse: (visit) => visit({ material }) });
      material.name = base;
    });
  };
  const before = variantNow(), done = [];
  const other = { dusk: !before.dusk, snow: false }, white = { dusk: before.dusk, snow: true };
  await run({ turns: () => [
    { kind: "light", name: "twilight", variant: other, done: () => done.push(drawn.length) },
    { kind: "snow", name: "snow", variant: white, prepare: () => Promise.reject(Error("offline")) },
    { kind: "snow", name: "snow", variant: white },
  ] });
  assert.deepEqual(lights, [["lamp", false, false], ["plain", false, false], ["lamp", true, false], ["lamp", false, true]]);
  assert.deepEqual(drawn.map(({ name }) => name), ["lamp", "plain", "lamp", "lamp"]);
  assert.deepEqual(done, [3]);
  assert.deepEqual(variantNow(), before);
  assert(isReady(other, lamp.material) && isReady(white, lamp.material) && !isReady(white, plain.material));
  assert(states.slice(1).every(({ done, total }) => done <= total));
});

test("one material on two vertex layouts is drawn with both", async () => {
  const { mesh, drawn, run } = setup();
  const exact = mesh("exact"), packed = mesh("packed");
  packed.material = exact.material;
  const { position } = packed.geometry.attributes;
  packed.geometry.setAttribute("position", new T.BufferAttribute(new Int16Array(position.array.length), 3, true));
  await run();
  assert.deepEqual(drawn.map(({ name }) => name).sort(), ["exact", "packed"]);
});

test("the title waits for all, what the first view shows first", async () => {
  const { mesh, drawn, states, run, scene } = setup();
  mesh("behind").position.z = 500;
  mesh("stop").visible = false;
  mesh("ground").userData.first = true;
  for (let i = 0; i < 6; i++) mesh("prop " + i).visible = false;
  mesh("tram").userData.next = true;
  scene.updateMatrixWorld();
  let atOpen;
  warmup.titled = true;
  await run({
    covered: () => {
      if (atOpen === undefined && states.slice(1).some(({ ready }) => ready)) atOpen = drawn.length;
      return atOpen === undefined;
    },
    holding: () => true,
  });
  assert.equal(drawn[0].name, "ground");
  assert.equal(atOpen, 10);
  assert.equal(drawn.length, 10);
  assert.equal(warmup.titled, false);
});

test("whoever ends the title early gets the rest by turns once it has faded, vehicles first", async () => {
  const { mesh, drawn, run, scene } = setup();
  mesh("ground").userData.first = true;
  for (let i = 0; i < 6; i++) mesh("prop " + i);
  mesh("tram").userData.next = true;
  scene.updateMatrixWorld();
  let openedAt, firstAt;
  warmup.titled = true;
  await run({
    covered: () => {
      if (openedAt === undefined && drawn.length) openedAt = clock;
      return openedAt === undefined;
    },
    holding: () => { if (drawn.length > 1) firstAt ??= clock; return true; },
  });
  assert(firstAt - openedAt >= 900);
  assert(drawn.slice(1, 6).some(({ name }) => name === "tram"));
  assert.equal(drawn.length, 8);
  assert.equal(warmup.titled, false);
});

test("a measurement runs once: behind the title, or when all is complete", async () => {
  for (const titled of [true, false]) {
    const { mesh, states, run } = setup(), asked = [];
    mesh("ground");
    let frames = 0;
    await run({ covered: () => titled && ++frames < 60, quiet: () => true,
      measure: async (shown) => { asked.push([shown, states.at(-1).ready]); } });
    assert.deepEqual(asked, titled ? [[false, false]] : [[true, true]]);
  }
});

test("samples of a turn are drawn too, in every light, and their materials let go", async () => {
  const { mesh, drawn, run, scene } = setup(), above = mesh("above");
  mesh("ground");
  scene.remove(above);
  litMaterials.set(above.material, true);
  let gone = 0;
  above.material.addEventListener("dispose", () => gone++);
  const { dusk } = variantNow(), met = [];
  warmup.titled = true;
  await run({ turns: () => [
    { kind: "shaders", name: "the view from above", prepare: () => [above], done: () => met.push(drawn.length) },
    { kind: "light", name: "twilight", variant: { dusk: !dusk, snow: false }, done: () => met.push(gone) },
  ] });
  assert.deepEqual(drawn.map(({ name }) => name), ["ground", "above"]);
  assert(isReady({ dusk: !dusk, snow: false }, above.material));
  assert.deepEqual(met, [2, 0]);
  assert.equal(gone, 1);
});

test("when the time is spent the title ends what it has begun, and only a needed turn still comes", async () => {
  const { mesh, drawn, run } = setup();
  for (let i = 0; i < 60; i++) litMaterials.set(mesh("lamp " + i).material, true);
  const { dusk } = variantNow(), log = [];
  let spent = false;
  await run({ spent: () => spent, turns: () => [
    { kind: "light", name: "twilight", variant: { dusk: !dusk, snow: false }, prepare: () => { log.push("twilight"); spent = true; }, done: () => log.push("built") },
    { kind: "rides", name: "rides", prepare: () => { log.push("rides"); } },
    { kind: "shaders", name: "back", needed: true, prepare: () => { log.push("back"); }, done: () => log.push("done") },
  ] });
  assert.deepEqual(log, ["twilight", "back"]);
  assert.equal(drawn.length, 60);
});

test("what moves and what blends in a second way is drawn in every way that the city will use", async () => {
  const { mesh, drawn, run } = setup();
  mesh("roof");
  mesh("tram");
  mesh("glass").material.transparent = true;
  let loaded = false;
  // As in temporal.js, whose code comes with the passes.
  const ways = (material, draw) => {
    assert(loaded, "drawn before the passes are here");
    if (!material.transparent) return;
    material.blendSrcAlpha = T.ZeroFactor;
    draw();
    material.blendSrcAlpha = null;
  };
  await run({ ways, moves: ({ name }) => name !== "roof",
    passes: () => new Promise((resolve) => setTimeout(() => { loaded = true; resolve(); }, 30)) });
  const times = (name) => drawn.filter((d) => d.name === name).map(({ samples }) => samples).sort().join();
  assert.equal(times("roof"), "4");
  assert.equal(times("tram"), "0,4");
  assert.equal(times("glass"), "0,0,4,4");
});

test("a turn of light gives the driver a few pipelines at a time as well", async () => {
  const { mesh, run, renderer } = setup({ pipeline: 1 }), perPicture = new Map();
  for (let i = 0; i < 40; i++) litMaterials.set(mesh("lamp " + i).material, true);
  const { render, compileAsync } = renderer;
  let snowy = 0;
  renderer.compileAsync = async (objects) => {
    if (!variantNow().snow) return compileAsync(objects);
    objects.traverse(({ material }) => {
      const { name } = material;
      material.name = name + " in snow";
      compileAsync({ traverse: (visit) => visit({ material }) });
      material.name = name;
    });
  };
  renderer.render = function (object) {
    if (variantNow().snow) {
      snowy++;
      perPicture.set(clock, (perPicture.get(clock) ?? 0) + 1);
    }
    return render.call(this, object);
  };
  await run({ turns: () => [{ kind: "snow", name: "snow", variant: { dusk: variantNow().dusk, snow: true } }] });
  assert.equal(snowy, 40);
  assert(Math.max(...perPicture.values()) <= 8, [...perPicture.values()].join());
});

test("a cold driver gets one pipeline at a time, also when one thing is drawn in several ways", async () => {
  const { mesh, drawn, run, renderer } = setup({ pipeline: 20 }), pictures = [], states = [];
  for (let i = 0; i < 5; i++) mesh("glass " + i).material.transparent = true;
  const { render } = renderer;
  renderer.render = function (object) { pictures.push(clock); return render.call(this, object); };
  const stop = warmup.subscribe(({ done, total }) => states.push([done, total]));
  const ways = (material, draw) => {
    material.blending = T.AdditiveBlending;
    draw();
    material.blending = T.NormalBlending;
  };
  await run({ ways, moves: () => true });
  stop();
  assert(drawn.length >= 15, String(drawn.length));
  assert.equal(new Set(pictures).size, pictures.length);
  assert(states.every(([done, total]) => done <= total));
});

test("what needs several pipelines is finished before the next begins, so that the count moves", async () => {
  const { mesh, run } = setup({ pipeline: 20 });
  for (let i = 0; i < 12; i++) mesh("glass " + i).material.transparent = true;
  let last = -1, since = 0, longest = 0;
  const stop = warmup.subscribe(({ done }) => {
    if (done !== last) since = clock;
    last = done;
    longest = Math.max(longest, clock - since);
  });
  await run({ moves: () => true, ways: (material, draw) => {
    material.blending = T.AdditiveBlending;
    draw();
    material.blending = T.NormalBlending;
  } });
  stop();
  // Four pipelines of about a tenth of a second each.
  assert(longest < 1500, String(longest));
});

test("a driver that has everything gets more at a time, a slow one falls back to one", async () => {
  const most = async (pipeline) => {
    const { mesh, run, renderer } = setup({ pipeline }), pictures = new Map(), { render } = renderer;
    for (let i = 0; i < 60; i++) mesh("kind " + i);
    renderer.render = function (object) { pictures.set(clock, (pictures.get(clock) ?? 0) + 1); return render.call(this, object); };
    await run();
    return Math.max(...pictures.values());
  };
  assert.equal(await most(1), 8);
  assert.equal(await most(20), 1);
});

test("a turn that is needed is finished after the time is spent, without the inside of vehicles", async () => {
  const { mesh, drawn, run } = setup();
  mesh("ground");
  mesh("cabin");
  const { mesh: apart } = setup(), above = [apart("roofs"), apart("sea")];
  let shown;
  const stop = warmup.subscribe(({ ready }) => { if (ready) shown ??= drawn.map(({ name }) => name).join(); });
  shown = undefined;
  await run({ spent: () => true, later: ({ name }) => name === "cabin", covered: () => !shown, quiet: () => true,
    turns: () => [{ kind: "rain", name: "rain", prepare: () => assert.fail("no time for rain") },
      { kind: "shaders", name: "the street", needed: true, prepare: () => {} },
      { kind: "shaders", name: "from above", needed: true, prepare: () => above }] });
  stop();
  assert.equal(shown, "ground,roofs,sea");
  assert.equal(drawn.at(-1).name, "cabin");
});
