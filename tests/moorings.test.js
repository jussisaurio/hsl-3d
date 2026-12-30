import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { mountBoats } from "../moorings.js";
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
