import test from "node:test";
import assert from "node:assert/strict";
import { BoxGeometry, Box3, Frustum, InstancedMesh, Matrix4, MeshBasicMaterial, PerspectiveCamera } from "three";
import { boxCopies, clipCopies, veil } from "../survey-view.js";

function grove(each) {
  let seed = 5, drawn;
  const random = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  const mesh = new InstancedMesh(new BoxGeometry(2, 5, 2), new MeshBasicMaterial(), 400);
  for (let i = 0; i < 400; i++) mesh.setMatrixAt(i, new Matrix4().makeRotationY(6 * random()).setPosition(600 * random() - 300, 2, 600 * random() - 300));
  mesh.position.set(40, 0, -25);
  mesh.updateMatrixWorld();
  const context = { next: (list) => { drawn = list && [...list]; } }, renderer = { getContext: () => ({ getExtension: (name) => name === "HSL_copies" ? context : null }) };
  clipCopies(mesh, each)(boxCopies(mesh, each));
  const look = (camera) => { mesh.onBeforeRender(renderer, null, camera); const list = drawn; mesh.onAfterRender(); assert.equal(drawn, null, "nothing is left for the next draw"); return list; };
  return { mesh, look, renderer };
}
const cameras = Array.from({ length: 12 }, (_, i) => {
  const camera = new PerspectiveCamera(45, 402 / 714, 1, 2000);
  camera.position.set(20 * i - 100, 3 + 4 * i, 10 * i);
  camera.rotation.set(-.05 * i, i, 0, "YXZ");
  camera.updateMatrixWorld();
  return camera;
});
const holds = (list, i) => { for (let k = 0; k < list.length; k += 2) if (i >= list[k] && i < list[k] + list[k + 1]) return true; return false; };

test("every copy in the view is drawn, and most others are not", () => {
  for (const each of [1, 8]) {
    const { mesh, look } = grove(each), one = new Matrix4(), box = new Box3();
    let drawn = 0, inside = 0;
    for (const camera of cameras) {
      const list = look(camera), view = new Frustum().setFromProjectionMatrix(new Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
      for (let i = 0; i < 400; i++) {
        mesh.getMatrixAt(i, one);
        const seen = view.intersectsBox(box.copy(mesh.geometry.boundingBox).applyMatrix4(one).applyMatrix4(mesh.matrixWorld));
        if (seen) { inside++; assert.ok(holds(list, i), `copy ${i}`); }
        if (holds(list, i)) drawn++;
      }
    }
    assert.ok(inside > 200);
    // Neighbours in this list stand anywhere, so only single copies can be few.
    if (each === 1) assert.ok(drawn < 1.1 * inside, `${drawn} for ${inside}`);
  }
});

test("houses hide copies, and a list that grew without boxes is drawn whole", () => {
  const { mesh, look, renderer } = grove(1), [, , , camera] = cameras, before = look(camera), hidden = new Uint8Array(500);
  hidden[7 + before[0]] = 1;
  mesh.veilAt = 7;
  veil.table = hidden;
  veil.camera = camera;
  try { assert.equal(holds(look(camera), before[0]), false); } finally { veil.table = null; }
  mesh.clusters.boxes = mesh.clusters.boxes.subarray(0, 60);
  let asked = false;
  renderer.getContext = () => ({ getExtension: () => ({ next: (list) => { asked ||= !!list; } }) });
  mesh.onBeforeRender(renderer, null, camera);
  assert.equal(asked, false);
});
