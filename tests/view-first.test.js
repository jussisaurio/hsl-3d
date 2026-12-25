import assert from "node:assert/strict";
import test from "node:test";
import { BoxGeometry, Color, Frustum, InstancedBufferAttribute, InstancedMesh, Matrix4, MeshBasicMaterial, OrthographicCamera, PerspectiveCamera, Vector3 } from "three";
import { viewFirst } from "../presentation/view-first.js";

const camera = new PerspectiveCamera(50, 1, 1, 1000), sun = new OrthographicCamera();
const view = (y = 5) => { camera.position.set(0, y, 0); camera.lookAt(100, y, 0); camera.updateMatrixWorld();
  return { eye: camera.position, frustum: new Frustum().setFromProjectionMatrix(new Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)) }; };
// Two boxes for each place, before the eye and behind it by turns.
const places = Array.from({ length: 12 }, (_, i) => ({ x: i % 2 ? 60 + i : -60 - i, y: 0, z: 0 }));
function made() {
  const mesh = new InstancedMesh(new BoxGeometry(), new MeshBasicMaterial(), 40), owners = [];
  mesh.geometry.setAttribute("kind", new InstancedBufferAttribute(new Float32Array(80), 2));
  mesh.setColorAt(0, new Color());
  mesh.count = 0;
  places.forEach(({ x }, i) => { for (const y of [1, 2]) { const n = mesh.count++; mesh.setMatrixAt(n, new Matrix4().setPosition(x, y, 0)); mesh.setColorAt(n, new Color(i, y, 0)); mesh.geometry.attributes.kind.setXY(n, i, y); owners.push(i); } });
  const list = viewFirst([mesh], { radius: 3, tall: 4 });
  list.fill(places, [owners]);
  const drawn = (lens) => { mesh.onBeforeRender(null, null, lens); const xs = Array.from({ length: mesh.count }, (_, n) => mesh.instanceMatrix.array[16 * n + 12]); mesh.onAfterRender(); return xs; };
  return { mesh, list, drawn };
}
const ahead = places.map(({ x }) => x).filter((x) => x > 0).flatMap((x) => [x, x]);

test("the picture draws what is in the view, the sun everything", () => {
  const { mesh, list, drawn } = made();
  assert.equal(drawn(camera).length, 24, "before the first look");
  list.look(view());
  assert.deepEqual(drawn(camera), ahead);
  assert.equal(new Set(drawn(sun)).size, 12);
  assert.equal(mesh.count, 24);
  for (let n = 0; n < 24; n++) {
    const i = mesh.geometry.attributes.kind.getX(n);
    assert.equal(mesh.instanceMatrix.array[16 * n + 12], places[i].x);
    assert.equal(mesh.instanceColor.getX(n), i);
  }
});

test("nothing is sent while the same things are seen, and nothing left out from above", () => {
  const { mesh, list, drawn } = made();
  list.look(view());
  const { version } = mesh.instanceMatrix;
  list.look(view());
  assert.equal(mesh.instanceMatrix.version, version);
  list.look({ ...view(), hidden: (x) => x > 65 });
  assert.equal(drawn(camera).length, ahead.length, "a few may stay");
  list.look(view(200));
  assert.equal(drawn(camera).length, 24);
});
