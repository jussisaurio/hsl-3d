import { test } from "node:test";
import assert from "node:assert/strict";
import { Matrix4, Frustum, OrthographicCamera, PerspectiveCamera } from "three";
import { prepareView } from "../presentation/survey-projection.js";

test("translated survey planes track in-place camera changes and intervening rotated meshes exactly", () => {
  const local = new Matrix4(), clip = new Matrix4(), expected = new Frustum();
  for (const camera of [new PerspectiveCamera(65, 1.67, .2, 25000), new OrthographicCamera(-300, 240, 200, -340, .3, 1400)]) {
    for (let i = 0; i < 96; i++) {
      camera.position.set(33 * i, 800 - i * 8, 205 - i);
      camera.rotation.set(-.6, i * .12, .2);
      camera.zoom = 1 + .002 * i;
      camera.updateProjectionMatrix();
      camera.updateMatrixWorld(true);
      for (const angle of [0, .9, 0, 0]) {
        local.makeRotationY(angle).setPosition(608 * (i % 5), -1.75, -1216);
        clip.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).multiply(local);
        expected.setFromProjectionMatrix(clip);
        const actual = prepareView(camera, local);
        for (let j = 0; j < 6; j++) assert(actual.planes[j].equals(expected.planes[j]));
      }
    }
  }
});
