import test from "node:test";
import assert from "node:assert/strict";

let clock = 0;
performance.now = () => clock;
globalThis.requestAnimationFrame = (run) => setImmediate(() => run((clock += 16)));
const T = await import("three");
const { firstMinute } = await import("../presentation/first-minute.js");
const { warmup } = await import("../presentation/warmup-state.js");

function setup({ latency = 1, pipeline = 2 } = {}) {
  const scene = new T.Scene(), camera = new T.PerspectiveCamera(), props = new Map(), drawn = [];
  let bound = null, busy = 0, asked = 0;
  const renderer = {
    sceneSamples: 4, autoClear: true, capabilities: { maxSamples: 4 }, info: { programs: [] },
    extensions: { has: () => true }, properties: { get: (m) => props.get(m) ?? {}, has: (m) => props.has(m) },
    getRenderTarget: () => bound, setRenderTarget: (t) => { bound = t; },
    async compileAsync(objects) {
      objects.traverse(({ material }) => {
        const program = { id: material.name, left: latency, isReady: () => program.left-- <= 0,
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

test("interiors do not hold the title, and what it missed waits for a still view", async () => {
  const { mesh, drawn, states, run } = setup();
  mesh("cabin");
  mesh("ground");
  mesh("wall");
  let still = 0, frames = 0;
  await run({ later: ({ name }) => name === "cabin", covered: () => ++frames < 40, quiet: () => ++still > 2 });
  assert.equal(drawn.at(-1).name, "cabin");
  assert.deepEqual(drawn.map(({ name }) => name).sort(), ["cabin", "ground", "wall"]);
  const first = states.slice(1).find(({ ready }) => ready);
  assert.equal(first.total, 3);
  assert(states.at(-1).ready);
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

test("the title only waits for what the first view shows", async () => {
  const { mesh, drawn, states, run, scene } = setup();
  mesh("ground");
  mesh("stop").visible = false;
  mesh("behind").position.z = 500;
  scene.updateMatrixWorld();
  let open = false, atOpen;
  await run({
    covered: () => {
      if (!open && states.slice(1).some(({ ready }) => ready)) { open = true; atOpen = drawn.map(({ name }) => name); }
      return !open;
    },
    holding: () => true,
  });
  assert.deepEqual(atOpen, ["ground"]);
  assert.deepEqual(drawn.map(({ name }) => name).sort(), ["behind", "ground", "stop"]);
});

test("on a titled visit the rest takes turns once the title has faded, vehicles first", async () => {
  const { mesh, drawn, states, run, scene } = setup();
  mesh("ground").userData.first = true;
  for (let i = 0; i < 6; i++) mesh("prop " + i);
  mesh("tram").userData.next = true;
  scene.updateMatrixWorld();
  let openedAt, firstAt;
  warmup.titled = true;
  assert.equal(warmup.may(scene.children[1]), false);
  await run({
    covered: () => {
      if (openedAt === undefined && states.slice(1).some(({ ready }) => ready)) {
        openedAt = clock;
        assert.deepEqual(drawn.map(({ name }) => name), ["ground"]);
      }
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

test("on a phone the title of a cold start hides all the rest, a warm one lifts it at once", async () => {
  for (const [pipeline, cold] of [[120, true], [40, false]]) {
    const { mesh, drawn, states, run, scene } = setup({ pipeline });
    mesh("ground").userData.first = true;
    for (let i = 0; i < 5; i++) mesh("prop " + i);
    scene.updateMatrixWorld();
    let atOpen;
    warmup.titled = true;
    await run({
      gentle: true, holding: () => true,
      covered: () => {
        if (atOpen === undefined && states.slice(1).some(({ ready }) => ready)) atOpen = drawn.length;
        return atOpen === undefined;
      },
    });
    assert.equal(atOpen, cold ? 6 : 1);
    assert.equal(drawn.length, 6);
  }
});
