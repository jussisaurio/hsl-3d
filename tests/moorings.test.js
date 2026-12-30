import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { mountBoats, warmBerth } from "../moorings.js";
import { waveTime } from "../sky-uniforms.js";

test("moored levels follow the pier before culling and swell only for their own draws", (t) => {
  const parent = new T.Group(), camera = new T.PerspectiveCamera(), before = waveTime.value;
  t.after(() => { waveTime.value = before; });
  mountBoats(parent, { decks: [[0, 2, false, [[2300, 2100], [2350, 2100]]]] }, () => 0, Date.UTC(2026, 6, 6));
  const pier = parent.children[0], [near, far, empty] = pier.children;
  assert(near.layers.isEnabled(2) && !far.layers.isEnabled(2));
  parent.updateMatrixWorld();
  for (const level of pier.children) level.updateMatrix = () => assert.fail("recomposed a fixed local matrix");
  const check = () => {
    const world = new T.Matrix4().multiplyMatrices(parent.matrixWorld, pier.matrix);
    for (const level of [pier, near, far, empty]) assert(level.matrixWorld.equals(world));
  };
  for (const [distance, chosen] of [[20, near], [400, far], [3000, empty]]) {
    camera.position.copy(pier.position);
    camera.position.z += distance;
    camera.updateMatrixWorld();
    pier.update(camera);
    assert.deepEqual(pier.children.filter(level => level.visible), [chosen]);
    check();
    if (chosen === empty) break;
    waveTime.value = 2;
    chosen.onBeforeRender();
    assert.equal(chosen.matrixWorld.elements[13], .035 * Math.sin(2.2 + pier.position.x));
    waveTime.value = 3;
    chosen.userData.tick();
    assert.equal(chosen.matrixWorld.elements[13], .035 * Math.sin(3 * 1.1 + pier.position.x));
    parent.updateMatrixWorld();
  }
  pier.visible = false;
  parent.position.set(6, 8, 2);
  parent.rotation.x = .27;
  parent.scale.set(2, 1, .5);
  parent.updateMatrixWorld(true);
  check();
  near.userData.tick();
  parent.updateMatrixWorld();
  check();
});

test("the first crossing warms its own hull without changing the displayed level", () => {
  const scene = new T.Group(), camera = new T.PerspectiveCamera();
  mountBoats(scene, { decks: [[0, 2, false, [[2300, 2100], [2350, 2100]]]] }, () => 0, Date.UTC(2026, 6, 6));
  const [first, next] = scene.children;
  scene.remove(...scene.children.slice(2));
  // The farther berth has a longer reach, so it appears first on descent.
  first.position.set(0, 0, 0);
  first.levels[2].distance = 1900;
  next.position.set(500, 0, 0);
  next.levels[2].distance = 2200;
  scene.updateMatrixWorld();
  const descend = y => {
    camera.position.y = y;
    camera.updateMatrixWorld();
    for (const berth of scene.children) berth.update(camera);
  };
  descend(2300);
  const hull = next.levels[1].object, count = hull.count, before = hull.onBeforeRender;
  let target = null, draws = 0, released = 0;
  const renderer = {
    sceneSamples: 4, autoClear: true, getContext: () => ({ whole() {} }),
    getRenderTarget: () => target, setRenderTarget: value => { target = value; },
    render(mesh) {
      draws++;
      assert.equal(mesh, hull);
      assert(mesh.visible && mesh.count === 1 && mesh.geometry.drawRange.count === 3);
      assert(target.samples === 4 && target.scissorTest && target.scissor.z === 0);
      target.addEventListener("dispose", () => released++);
      if (draws === 2) throw Error("lost");
    },
  };
  warmBerth(scene, renderer, camera);
  assert.throws(() => warmBerth(scene, renderer, camera), /lost/);
  assert.equal(released, 2);
  assert.equal(target, null);
  assert(renderer.autoClear && !renderer.ahead);
  assert.equal(hull.count, count);
  assert.equal(hull.onBeforeRender, before);
  assert.equal(hull.geometry.drawRange.count, Infinity);
  assert(!hull.visible && next.levels[2].object.visible);
  descend(1917);
  assert(hull.visible && !first.levels[1].object.visible);
  warmBerth(scene, { ...renderer, sceneSamples: 0 }, camera);
  warmBerth(scene, { ...renderer, getContext: () => ({}) }, camera);
  assert.equal(draws, 2);
});
