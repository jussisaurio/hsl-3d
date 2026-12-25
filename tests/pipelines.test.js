import test from "node:test";
import assert from "node:assert/strict";
import { BoxGeometry, Mesh, PerspectiveCamera, ShaderMaterial, ZeroFactor } from "three";
import { drawAhead, unbuilt } from "../presentation/pipelines.js";

test("with somebody looking on, one pipeline is built at a time until none is left", () => {
  let draws = 0;
  const renderer = { getRenderTarget: () => null, setRenderTarget() {}, render() { draws++; } };
  const object = new Mesh(new BoxGeometry(), new ShaderMaterial({ transparent: true })), program = { id: 1 }, kinds = new Set();
  const ways = (material, draw) => {
    material.blendSrcAlpha = ZeroFactor;
    draw();
    material.blendSrcAlpha = null;
  };
  const step = () => drawAhead(renderer, object, program, new PerspectiveCamera(), [[null, kinds]], ways, 1);
  assert(unbuilt(object, program, kinds, ways));
  assert.deepEqual([step(), step()], [1, 1]);
  assert.equal(draws, 2);
  assert(!unbuilt(object, program, kinds, ways));
  assert.equal(step(), 0);
  assert.equal(draws, 2);
});
