import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { BoxGeometry, Group, Mesh, MeshBasicMaterial, PerspectiveCamera, Points } from "three";
import { bundledKeys } from "../domain/map-source.js";

// The worker itself, called at the next turn like a real one.
globalThis.self = { postMessage: (data) => setTimeout(() => answer({ data: structuredClone(data) })) };
let answer;
await import("../behind-houses.worker.js");
globalThis.Worker = class {
  postMessage(data) { const copy = structuredClone(data); setTimeout(() => self.onmessage({ data: copy })); }
  set onmessage(call) { answer = call; }
};
globalThis.fetch = async () => new Response(readFileSync("public/solids.bin"));
const { alsoHidden, hiddenFrom, hidingNow, hidingPictures, lookAhead, startHiding, withoutHidden } = await import("../presentation/behind-houses.js");

const scenery = new Group(), box = (x, z, y = 5, size = 4) => {
  const mesh = new Mesh(new BoxGeometry(size, size, size), new MeshBasicMaterial());
  mesh.position.set(x, y, z);
  scenery.add(mesh);
  mesh.updateMatrixWorld();
  return mesh;
};
// On Kaivokatu. The first stands beside the eye, the others 500 m behind houses.
const beside = box(267, 410), behind = box(420, 960), moves = box(425, 965), parent = box(430, 970), high = box(430, 975, 300), unknown = box(435, 980);
parent.add(new Mesh(new BoxGeometry(), new MeshBasicMaterial()));
const camera = new PerspectiveCamera(60, 1, 1, 3000), renderer = { absent: () => 0, knows: (mesh) => mesh !== unknown };
const all = [beside, behind, moves, parent, high, unknown], place = (x, y, z) => { camera.position.set(x, y, z); camera.lookAt(x + 150, y, z + 540); camera.updateMatrixWorld(); };
const seen = () => { let list; withoutHidden(renderer, camera, () => { list = all.map((mesh) => mesh.visible); }); assert(all.every((mesh) => mesh.visible)); return list; };
let now = 1000;
const wait = () => new Promise((done) => setTimeout(done, 20));
const look = async (keys = bundledKeys()) => { for (let i = 0; i < 6; i++) { lookAhead(camera.position, scenery, 1, keys, now += 1000); await wait(); } };
const everything = Array(6).fill(true);

test("what stands behind houses is left out, and only while that is certain", async () => {
  await startHiding();
  place(267, 12, 421);
  assert.deepEqual(seen(), everything, "before the first answer");
  assert.deepEqual(hidingPictures, { hidden: 0, late: 1, unready: 0 });
  await look();
  assert(hidingNow(camera.position).ready);
  assert.deepEqual(seen(), everything, "each goes to the card once");
  // A parent stays for its children, and what the driver does not know is drawn once.
  assert.deepEqual(seen(), [true, false, false, true, true, true]);
  moves.position.x += 200; moves.updateMatrixWorld();
  assert.deepEqual(seen(), [true, false, true, true, true, true], "whatever moves is drawn");
  place(268.9, 12, 421);
  assert.equal(seen()[1], false);
  place(269.2, 12, 421);
  assert.deepEqual(seen(), everything, "too far from the point");
  place(267, 13, 421);
  assert.deepEqual(seen(), everything, "too high");
  place(267, 12, 421);
  renderer.absent = () => 1;
  assert.deepEqual(seen(), everything, "a house may still wait for its program");
  renderer.absent = () => 0;
});

test("without its houses a tile hides nothing, from the very picture they go", async () => {
  assert.equal(seen()[1], false);
  lookAhead(camera.position, scenery, 1, [], now += 1000);
  assert.deepEqual(seen(), everything);
  await wait();
  await look([]);
  assert.deepEqual(seen(), everything);
  await look();
  assert.equal(seen()[1], false);
});

test("nobody asks from high above, and a fault of the drawing leaves all in place", async () => {
  assert.throws(() => withoutHidden(renderer, camera, () => { throw Error("lost"); }), /lost/);
  assert(all.every((mesh) => mesh.visible));
  place(267, 400, 421);
  await look();
  assert.deepEqual(seen(), everything);
});

test("the same answer holds for one lamp or one person", async () => {
  place(267, 12, 421);
  await look();
  seen();
  const hidden = hiddenFrom(camera.position);
  assert.equal(hidden(420, 960, 3, 7, 1), true);
  assert.equal(hidden(267, 410, 3, 7, 1), false);
  assert.equal(hidden(430, 975, 298, 302, 1), false);
  renderer.absent = () => 1;
  seen();
  assert.equal(hiddenFrom(camera.position), undefined, "a house may still wait for its program");
  renderer.absent = () => 0;
  seen();
  place(272, 12, 421);
  assert.equal(hiddenFrom(camera.position), undefined, "too far from the point");
});

test("points are left out only with a box that has room for them", async () => {
  const cloud = () => { const mesh = new Points(new BoxGeometry(4, 4, 4), new MeshBasicMaterial()); mesh.position.set(420, 5, 960); mesh.updateMatrixWorld(); alsoHidden.add(mesh); return mesh; };
  const [plain, roomy] = [cloud(), cloud()];
  roomy.userData.roomy = true;
  place(267, 12, 421);
  await look();
  seen();
  withoutHidden(renderer, camera, () => assert.deepEqual([plain.visible, roomy.visible], [true, false]));
  assert(roomy.visible);
  alsoHidden.clear();
});
