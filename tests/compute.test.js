import test from "node:test";
import assert from "node:assert/strict";
import { Texture } from "three";
import { computeOn, RGBA8 } from "../gpu/compute.js";
import { gatherNumbers, gatherWGSL } from "../city-gather.js";
import { fieldLevels } from "../light-field.js";
import { standInCard } from "./stand-in-card.js";

const image = new Texture(), drawn = { gpu: {} };
const setup = () => {
  const card = standInCard();
  return { card, work: computeOn({ getContext: () => card, properties: { get: (texture) => (texture === image ? { __webglTexture: drawn } : {}) } }) };
};

test("a kernel is ready only once it is built, and binds in the order of its list", async () => {
  const { card, work } = setup(), kernel = work.kernel({ name: "blur", code: "" }), glow = work.texture(RGBA8, 8, 8);
  assert.equal(kernel.ready, false);
  await kernel.built;
  assert(kernel.ready);
  kernel.run([{ bind: [glow, image, work.numbers([1, 2])], groups: [2] }, { bind: [glow], groups: [1, 2, 3] }]);
  const [{ name, steps, ended }] = card.passes;
  assert.equal(name, "blur");
  assert(ended);
  assert.deepEqual(steps.map(({ size }) => size), [[2, 1, 1], [1, 2, 3]]);
  assert.deepEqual(steps[0].bound.map(({ binding }) => binding), [0, 1, 2]);
  assert.equal(steps[0].bound[1].resource.view, drawn);
});

test("a kernel that cannot be built says so and never becomes ready", async () => {
  const { card, work } = setup();
  card.breakNext();
  const kernel = work.kernel({ name: "bad", code: "" });
  await kernel.built;
  assert.equal(kernel.ready, false);
  assert.match(card.faults[0], /bad.*no such word/);
});

test("a texture that was never drawn is refused, a disposed one is given back", async () => {
  const { work } = setup(), kernel = work.kernel({ name: "k", code: "" }), made = work.texture(RGBA8, 8, 8);
  await kernel.built;
  assert.throws(() => kernel.run([{ bind: [new Texture()], groups: [1] }]), /not been drawn/);
  const { sourceTexture } = made;
  made.dispose();
  assert.equal(sourceTexture.gpu, null);
});

test("the numbers of the city light stand where its shader expects them", () => {
  const order = [...gatherWGSL(65).match(/struct Light\{(.*?)\}/)[1].matchAll(/(\w+):(vec3f|vec2f|f32)/g)].map(([, name, type]) => [name, type]);
  // The rules of WGSL: a vec3 starts at a multiple of 16 bytes, a vec2 of 8.
  const wide = { vec3f: 3, vec2f: 2, f32: 1 }, step = { vec3f: 4, vec2f: 2, f32: 1 }, at = {};
  let next = 0;
  for (const [name, type] of order) { next = Math.ceil(next / step[type]) * step[type]; at[name] = next; next += wide[type]; }
  const values = gatherNumbers({ level: fieldLevels - 1, cells: 512, frame: { base: 7, size: 2048 }, ray: [1, 2, 3], power: [4, 5, 6], air: [8, 9, 10] });
  assert.equal(values.length * 4 % 16, 0);
  assert.deepEqual([...values.slice(at.ray, at.ray + 3)], [1, 2, 3]);
  assert.deepEqual([...values.slice(at.air, at.air + 3)], [8, 9, 10]);
  assert.equal(values[at.level], fieldLevels - 1);
  assert.equal(values[at.base], 7);
  assert.equal(values[at.metre], 1 / 2048);
  assert.deepEqual([...values.slice(at.corner, at.corner + 2)], [1536, 1024]);
  assert.equal(values[at.cells], 512);
});

test("no kernel uses a word that WGSL keeps for itself", async () => {
  const { settleWGSL, splatWGSL, traceWGSL, unrollWGSL } = await import("../bounce-wgsl.js");
  // Those of the reserved words that one might take for a name.
  const kept = /\b(?:active|as|async|attribute|auto|await|become|case|cast|class|common|compile|const_cast|crate|delete|demote|do|enum|explicit|export|extends|extern|external|filter|final|finally|friend|from|get|goto|groupshared|handle|highp|impl|implements|import|inline|instanceof|interface|layout|lowp|macro|match|mediump|meta|mod|module|move|mut|mutable|namespace|new|nil|noexcept|noinline|null|of|operator|package|packoffset|pass|patch|pixelfragment|precise|precision|premerge|priv|protected|pub|public|ref|regardless|register|require|resource|restrict|self|set|shared|sizeof|smooth|snorm|static|std|subroutine|super|target|template|this|throw|trait|try|type|typedef|typeid|typename|typeof|union|unless|unorm|unsafe|unsized|use|using|varying|virtual|volatile|where|with|writeonly|yield)\b/;
  for (const code of [gatherWGSL(65), ...[splatWGSL, settleWGSL, traceWGSL, unrollWGSL].map((make) => make(128))])
    assert.equal(code.replace(/\/\/.*/g, "").match(kept)?.[0], undefined);
});

test("the light of a cell is stored times the trust in it, for the shader divides by that", async () => {
  const { unrollWGSL } = await import("../bounce-wgsl.js"), { lightFieldGLSL } = await import("../light-field.js");
  assert.match(unrollWGSL(128), /vec4f\(s,1\.\)\*trust\);/);
  assert.match(lightFieldGLSL, /sum\.rgb\/max\(\.02,sum\.a\)/);
});
