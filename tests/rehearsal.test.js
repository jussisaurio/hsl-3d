import test from "node:test";
import assert from "node:assert/strict";
import { BufferAttribute, BufferGeometry, Mesh, PerspectiveCamera, Scene, ShaderMaterial, WebGLRenderTarget } from "three";
import { createRehearsal } from "../presentation/rehearsal.js";
import { warmup } from "../presentation/warmup-state.js";

// A driver that needs 200 ms for the first draw of a long shader. A frame takes 16.
function stage() {
  const programs = [], drawn = [], known = new Set(), scene = new Scene();
  let now = 0, busyUntil = 0, target = null;
  const renderer = {
    domElement: {}, sceneSamples: 4, extensions: new Set(["KHR_parallel_shader_compile"]), capabilities: { maxSamples: 4 },
    info: { programs }, properties: { get: (material) => ({ currentProgram: material.program }) },
    getContext: () => ({ getAttachedShaders: ({ size }) => [size], getShaderSource: (size) => "x".repeat(size) }),
    getRenderTarget: () => target, setRenderTarget(next) { target = next; },
    compileAsync: async (root) => root.traverse(({ material }) => {
      if (material.program) return;
      const uniforms = {};
      programs.push(material.program = { id: programs.length + 1, program: { size: material.fragmentShader.length }, isReady: () => true, getUniforms: () => uniforms });
    }),
    adopt() {}, hold() {}, settled: () => now >= busyUntil, knows: (object) => known.has(object),
    render(object) {
      assert.ok(target instanceof WebGLRenderTarget, "never on the screen");
      if (!target.samples && !object.name.startsWith("old")) return;
      drawn.push(object.name);
      if (object.material.fragmentShader.length > 13000) busyUntil = now + 200;
    },
  };
  const mesh = (name, size, userData = {}) => {
    const geometry = new BufferGeometry().setAttribute("position", new BufferAttribute(new Float32Array(9), 3));
    const object = new Mesh(geometry, new ShaderMaterial({ fragmentShader: name.padEnd(size) }));
    return Object.assign(object, { name, userData });
  };
  const rehearsal = createRehearsal({ renderer, scene, camera: new PerspectiveCamera(), quality: () => 1 });
  const run = (frames, black) => {
    for (let i = 0; i < frames; i++) rehearsal.step(now += 16, { black: black === undefined ? undefined : black + 16 * i });
  };
  const before = (object) => { known.add(object); renderer.compileAsync(object); };
  return { scene, drawn, before, mesh, rehearsal, run };
}

test("small programs are drawn during a shot, large ones in the dark", () => {
  const { scene, drawn, before, mesh, rehearsal, run } = stage();
  const old = mesh("old", 90000);
  before(old);
  scene.add(old, mesh("large", 80000), mesh("small", 5000), mesh("tiny", 200));
  assert.equal(rehearsal.warming, true);
  run(45);
  assert.equal(rehearsal.warming, false);
  assert.deepEqual(drawn, ["old", "small", "tiny"], "what the map at rest has drawn comes first, for the view from above");
  assert.equal(rehearsal.due(), true);
  run(30, 0);
  assert.deepEqual(drawn, ["old", "small", "tiny", "large"]);
  assert.equal(rehearsal.due(), false);
  rehearsal.end();
});

test("the dark takes on one large program after another only while it is young", () => {
  const { scene, drawn, mesh, rehearsal, run } = stage();
  scene.add(mesh("one", 80000), mesh("two", 70000));
  run(10);
  run(40, 0);
  assert.equal(drawn.length, 1, "the second waits for the next cut");
  assert.equal(rehearsal.due(), true);
  rehearsal.end();
});

test("what arrives late waits out of the picture, but not a vehicle", async () => {
  const { scene, drawn, mesh, rehearsal, run } = stage();
  run(8);
  const ground = mesh("ground", 60000), tram = mesh("tram", 60000, { mode: "tram" });
  scene.add(ground, tram);
  run(10);
  assert.deepEqual([warmup.may(ground), warmup.may(tram)], [false, true]);
  let there = false;
  const cabin = mesh("cabin", 80000);
  cabin.material.program = undefined;
  run(40, 0);
  run(40, 0);
  assert.equal(warmup.may(ground), true);
  assert.ok(drawn.includes("ground"));
  // Three compiles it, then it asks to appear.
  scene.add(cabin);
  run(10);
  warmup.rehearsed([cabin]).then(() => { there = true; });
  run(5);
  await null;
  assert.equal(there, false);
  rehearsal.end();
  await new Promise((done) => setTimeout(done));
  assert.equal(there, true, "the end of the film lets everything in");
  assert.equal(warmup.rehearse, undefined);
});
