import test from "node:test";
import assert from "node:assert/strict";
import { keyOf, packRecipes, packWords } from "../gpu/word-table.js";
import { translate } from "../gpu/wgsl.js";

// One opening pipeline and two optional ones. Both shader keys resolve to
// the same translated program, as when a define never reaches the WGSL.
const vertex = "void main(){gl_Position=vec4(0.,0.,0.,1.);}";
const fragment = "out vec4 colour;void main(){colour=vec4(1.);}";
const words = translate(vertex, fragment), key = keyOf(vertex, fragment);
const row = (topology, group = 1) => ({
  key, group, ints: [], kinds: "",
  recipe: {
    vertex: { buffers: [] },
    fragment: { targets: [{ format: "rgba8unorm", writeMask: 15 }] },
    primitive: { topology, frontFace: "cw", cullMode: "none" },
    multisample: { count: 1, alphaToCoverageEnabled: false },
  },
});
const first = "triangle-strip", lines = "line-list", triangles = "triangle-list";
globalThis.__hslWords = Promise.resolve({
  ...packWords(new Map([[key, words], ["alias", words]])),
  pipelines: packRecipes([row(first, 0), row(lines), row(triangles)]),
});

// Use the real context and draw path. Only the device is fake.
const anything = (own = {}) => new Proxy(() => {}, {
  get: (_, name) => name in own ? own[name] : name === "then" ? undefined : name === Symbol.toPrimitive ? () => 0 : anything(),
  apply: () => anything(),
});
const flags = new Proxy({}, { get: () => 1 });
Object.assign(globalThis, { GPUBufferUsage: flags, GPUTextureUsage: flags });
let device;
Object.defineProperty(globalThis, "navigator", { configurable: true, value: { gpu: {
  getPreferredCanvasFormat: () => "rgba8unorm",
  requestAdapter: async () => ({ info: {}, features: new Set(), requestDevice: async () => device }),
} } });
const { openContext } = await import("../gpu/context.js");
const flush = () => new Promise(setImmediate);

async function start(t) {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const builds = [];
  device = anything({
    features: new Set(), lost: new Promise(() => {}),
    queue: anything({ onSubmittedWorkDone: async () => {} }),
    async createRenderPipelineAsync({ primitive }) {
      builds.push(primitive.topology);
      return anything();
    },
  });
  const gl = await openContext({ width: 8, height: 8, getContext: () => anything() });
  await gl.opening;
  await flush();
  assert.equal(gl.counts.pipelines, 3);
  assert.deepEqual(builds, [first], "spare lanes must not start optional pipelines");
  return { gl, builds };
}

test("input between optional builds pauses the queue until the next quiet poll", async (t) => {
  const { gl, builds } = await start(t);
  let quiet = true;
  gl.leaveOpening(() => quiet);
  assert.deepEqual(builds, [first, lines]);
  quiet = false;
  await flush();
  t.mock.timers.tick(1000);
  await flush();
  assert.deepEqual(builds, [first, lines]);
  quiet = true;
  t.mock.timers.tick(500);
  await gl.prepared;
  assert.deepEqual(builds, [first, lines, triangles]);
});

test("a replacement card inherits quiet scheduling after rebuilding its opening", async (t) => {
  const { gl, builds } = await start(t);
  let quiet = true;
  gl.leaveOpening(() => quiet);
  await flush();
  t.mock.timers.tick(500);
  await gl.prepared;
  builds.length = 0;
  quiet = false;
  gl.adopt(device);
  await gl.opening;
  await flush();
  assert.deepEqual(builds, [first]);
  quiet = true;
  t.mock.timers.tick(500);
  await flush();
  t.mock.timers.tick(500);
  await gl.prepared;
  assert.deepEqual(builds, [first, lines, triangles]);
});

test("an opening alias promotes a queued optional recipe without duplicating it", async (t) => {
  const { gl, builds } = await start(t);
  await gl.prepare([{ ...row(triangles, 0), key: "alias" }]);
  assert.deepEqual(builds, [first, triangles]);
  assert.equal(gl.counts.pipelines, 3);
  gl.leaveOpening(() => true);
  await gl.prepared;
  assert.deepEqual(builds, [first, triangles, lines]);
});

for (const after of [false, true]) test("a draw promotes its pending recipe " + (after ? "during input" : "under the title"), async (t) => {
  const { gl, builds } = await start(t);
  let quiet = false;
  if (after) gl.leaveOpening(() => quiet);
  const program = gl.createProgram();
  for (const [type, source] of [[0x8b31, vertex], [0x8b30, fragment]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  gl.useProgram(program);
  await gl.whole();
  gl.drawArrays(4, 0, 3);
  assert.equal(gl.waiting, 1);
  await flush();
  assert.deepEqual(builds, [first, triangles]);
  assert.equal(gl.counts.pipelines, 3, "the draw must reuse the listed recipe");
  assert.equal(gl.waiting, 0);
  assert.equal(gl.gaps()[0].listed, true);
  if (!after) gl.leaveOpening(() => quiet);
  t.mock.timers.tick(500);
  await flush();
  assert.deepEqual(builds, [first, triangles]);
  quiet = true;
  t.mock.timers.tick(500);
  await flush();
  assert.deepEqual(builds, [first, triangles, lines]);
  await gl.prepared;
});
