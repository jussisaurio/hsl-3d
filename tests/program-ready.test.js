import test from "node:test";
import assert from "node:assert/strict";

let frames = [];
globalThis.requestAnimationFrame = (run) => frames.push(run);
const { programReady } = await import("../presentation/program-ready.js");
const tick = async () => {
  const due = frames;
  frames = [];
  due.forEach((run) => run(0));
  await new Promise((resolve) => setTimeout(resolve, 8));
};
const program = (links) => ({ asked: 0, isReady: () => links-- <= 0, getUniforms() { return { n: ++this.asked }; } });

test("a program is asked for its uniforms once, after it has linked", async () => {
  const slow = program(3), renderer = { info: { programs: [slow] } };
  let done;
  programReady(renderer, slow).then((ready) => { done = ready; });
  await tick();
  assert.equal(slow.asked, 0);
  for (let i = 0; i < 5; i++) await tick();
  assert.equal(done, true);
  assert.equal(slow.asked, 1);
  assert.equal(await programReady(renderer, slow), true);
  assert.equal(slow.asked, 1);
});

test("programs that link together are taken in separate frames", async () => {
  await tick();
  const both = [program(0), program(0)], renderer = { info: { programs: both } };
  const ready = both.map((p) => programReady(renderer, p));
  assert.equal(both[0].asked + both[1].asked, 1);
  for (let i = 0; i < 3; i++) await tick();
  assert.deepEqual(await Promise.all(ready), [true, true]);
});

test("a program that is disposed while it links is given up without a question", async () => {
  const gone = program(1e9), programs = [gone];
  gone.isReady = () => {
    assert(programs.includes(gone));
    return false;
  };
  const ready = programReady({ info: { programs } }, gone);
  programs.length = 0;
  await tick();
  assert.equal(await ready, false);
  assert.equal(gone.asked, 0);
});

test("on WebGPU a pass is asked for with a draw that covers nothing, and leaves the renderer as it was", async () => {
  const { linkPasses } = await import("../presentation/program-ready.js");
  const { Vector4 } = await import("three");
  const target = { scissorTest: false, scissor: new Vector4(1, 2, 3, 4) }, log = [];
  let bound = "before", whole = false;
  const renderer = {
    autoClear: true, info: { programs: [] }, compile() {}, properties: { get: () => ({}) },
    getRenderTarget: () => bound, setRenderTarget: (t) => { bound = t; },
    getContext: () => ({ whole: async () => { whole = true; } }),
    render() { log.push([bound === target, this.autoClear, target.scissorTest, ...target.scissor]); },
  };
  await linkPasses(renderer, [{ material: {} }], null, target);
  assert.deepEqual(log, [[true, false, true, 0, 0, 0, 0]]);
  assert.deepEqual([bound, renderer.autoClear, target.scissorTest, ...target.scissor], ["before", true, false, 1, 2, 3, 4]);
  assert(whole);
});
