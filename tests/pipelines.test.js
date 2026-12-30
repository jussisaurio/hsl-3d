import test from "node:test";
import assert from "node:assert/strict";
import { BoxGeometry, InstancedMesh, Mesh, PerspectiveCamera, ShaderMaterial, ZeroFactor } from "three";
import { drawAhead, unbuilt, warmDistant } from "../presentation/pipelines.js";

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

test("the first approach sends one instance without changing the fleet or its sorting bounds", () => {
  const mesh = new InstancedMesh(new BoxGeometry(), new ShaderMaterial(), 12);
  mesh.count = 0;
  mesh.visible = false;
  const camera = new PerspectiveCamera(), previous = {};
  let bound = previous, draws = 0, disposed = 0;
  const renderer = {
    autoClear: true, sceneSamples: 4, getContext: () => ({ whole() {} }),
    getRenderTarget: () => bound,
    getActiveCubeFace: () => 3,
    getActiveMipmapLevel: () => 2,
    setRenderTarget(target, face, mip) {
      if (target === previous) assert.deepEqual([face, mip], [3, 2]);
      bound = target;
    },
    render(object) {
      draws++;
      assert.equal(object, mesh);
      assert.equal(object.count, 1);
      assert.equal(object.visible, true);
      assert.equal(object.geometry.drawRange.count, 3);
      assert.equal(bound.samples, 4);
      assert.equal(bound.scissorTest, true);
      assert.equal(bound.scissor.z, 0);
      assert.equal(bound.scissor.w, 0);
      bound.addEventListener("dispose", () => disposed++);
      if (!object.boundingSphere) object.computeBoundingSphere();
      if (draws === 2) throw Error("device lost");
    },
  };
  warmDistant(renderer, mesh, camera);
  assert.equal(mesh.boundingSphere, null);
  assert.equal(mesh.count, 0);
  assert.equal(bound, previous);
  mesh.computeBoundingSphere();
  const sphere = mesh.boundingSphere;
  renderer.ahead = true;
  mesh.layers.set(2);
  assert.throws(() => warmDistant(renderer, mesh, camera), /device lost/);
  assert.equal(mesh.boundingSphere, sphere);
  assert.equal(renderer.ahead, true);
  assert.equal(mesh.layers.mask, 1 << 2);
  assert.equal(mesh.visible, false);
  assert.equal(mesh.count, 0);
  assert.equal(mesh.geometry.drawRange.count, Infinity);
  assert.equal(renderer.autoClear, true);
  assert.equal(bound, previous);
  assert.equal(disposed, 2);
  renderer.sceneSamples = 0;
  warmDistant(renderer, mesh, camera);
  renderer.sceneSamples = 4;
  warmDistant(renderer, undefined, camera);
  warmDistant({ ...renderer, getContext: () => ({}) }, mesh, camera);
  assert.equal(draws, 2);
});
