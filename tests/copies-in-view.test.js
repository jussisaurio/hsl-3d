import test from "node:test";
import assert from "node:assert/strict";
import { BoxGeometry, Box3, Frustum, InstancedBufferGeometry, InstancedMesh, Mesh, Matrix4, MeshBasicMaterial, PerspectiveCamera } from "three";
import { boxCopies, clipCopies, veil } from "../survey-view.js";

function grove(each, shared = true) {
  let seed = 5, drawn;
  const random = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  const mesh = new InstancedMesh(new BoxGeometry(2, 5, 2), new MeshBasicMaterial(), 400);
  for (let i = 0; i < 400; i++) mesh.setMatrixAt(i, new Matrix4().makeRotationY(6 * random()).setPosition(600 * random() - 300, 2, 600 * random() - 300));
  mesh.position.set(40, 0, -25);
  mesh.updateMatrixWorld();
  const context = { next: (list) => { drawn = list && [...list]; } }, renderer = { getContext: () => ({ getExtension: (name) => name === "HSL_copies" ? context : null }) };
  clipCopies(mesh, each, null, Infinity, shared)(boxCopies(mesh, each));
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

test("beyond their reach none is drawn", () => {
  const { mesh, renderer } = grove(1), [camera] = cameras, one = new Matrix4();
  let list;
  renderer.getContext = () => ({ getExtension: () => ({ next: (l) => { list = l && [...l]; } }) });
  const { boxes } = mesh.clusters;
  clipCopies(mesh, 1, null, 120, true)(boxes);
  mesh.onBeforeRender(renderer, null, camera);
  assert.ok(list.length);
  for (let i = 0; i < 400; i++) if (holds(list, i)) {
    mesh.getMatrixAt(i, one);
    const [x, y, z] = [12, 13, 14].map((k) => one.elements[k]);
    assert.ok(Math.hypot(x + 40 - camera.position.x, y - camera.position.y, z - 25 - camera.position.z) < 124);
  }
});

test("a plain mesh with copies of its own kind counts them, too", () => {
  const { mesh, renderer } = grove(1), geometry = new InstancedBufferGeometry(), wires = new Mesh(geometry, mesh.material);
  geometry.setIndex(mesh.geometry.index);
  geometry.instanceCount = 400;
  wires.position.copy(mesh.position);
  wires.updateMatrixWorld();
  const lists = [];
  renderer.getContext = () => ({ getExtension: () => ({ next: (l) => { if (l) lists.push([...l]); } }) });
  clipCopies(wires, 1, null, Infinity, true)(mesh.clusters.boxes);
  for (const one of [mesh, wires]) one.onBeforeRender(renderer, null, cameras[2]);
  assert.deepEqual(lists[1], lists[0]);
  assert.ok(lists[0].length > 2);
});

test("short gaps are drawn along, unless another mesh draws them", () => {
  const alone = grove(1, true), joined = grove(1, false);
  for (const camera of cameras) {
    const a = alone.look(camera), b = joined.look(camera);
    assert.ok(b.length <= a.length);
    for (let k = 0; k < b.length; k += 2) if (k) assert.ok(b[k] - b[k - 2] - b[k - 1] > 8);
    for (let i = 0; i < 400; i++) if (holds(a, i)) assert.ok(holds(b, i));
  }
});
