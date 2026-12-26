// Leaves out of the main picture what houses hide from the eye. A worker
// finds out what that is for a point a little ahead of the eye. The answer
// holds for two metres around the point, and outside of that, or before there is
// one, everything is drawn. Shadows, mirrors and the light of the lamps have
// other eyes and never look at it.
import { Box3, Frustum, Matrix4, Vector3 } from "three";
import { hides, reach } from "../domain/behind-houses.js";
import { outside, through } from "../domain/hatch.js";
import { assetFetch } from "../asset-url.js";
import { localTile, tileSize } from "../domain/grid.js";
import { bundledKeys } from "../domain/map-source.js";
import { solidStep } from "../domain/solid-grid.js";
import { veil } from "../survey-view.js";
import { heightAt } from "../terrain.js";

const above = 0.6, highest = 60, box = new Box3(), part = new Box3(), corner = new Vector3();
const things = new Map(), waiting = new Set(), removed = [];
// What stands still outside of the scenery, such as strings of lights.
export const alsoHidden = new Set();
// A room below a floor with a hole in it: `edge(eye)` gives the corners of the hole while the
// eye is under that floor, `below(x, z, low)` says what stands down there with the eye.
export const hatch = { edge: null, below: null };
let lookedFrom = null;
function throughHatch(eye) {
  const corners = wanted && whole && hatch.edge?.(eye);
  if (!corners) return lookedFrom = null;
  if (lookedFrom?.x !== eye.x || lookedFrom.y !== eye.y || lookedFrom.z !== eye.z) lookedFrom = { x: eye.x, y: eye.y, z: eye.z, planes: through([eye.x, eye.y, eye.z], corners) };
  return lookedFrom.planes && lookedFrom;
}
// Not drawn yet since they came.
const unsent = new Set(), view = new Frustum(), clip = new Matrix4();
let worker, solidKeys, epoch = 0, room = 0, wasted = 0, turn = 0, busy = false, scanned = -1, scannedAt = -Infinity;
let standing = "", fresh = [], tables = [], wanted = true, whole = false, back;
const last = new Vector3(), speed = new Vector3();
let lastAt = 0, took = 60, sentAt = 0;

export async function startHiding() {
  const response = await assetFetch("/solids.bin");
  if (!response.ok) throw Error("solids.bin " + response.status);
  const solids = await response.arrayBuffer(), keys = bundledKeys();
  if (solids.byteLength !== keys.length * (tileSize / solidStep) ** 2) throw Error("solids.bin belongs to other tiles");
  solidKeys = new Set(keys);
  worker = new Worker(new URL("../behind-houses.worker.js", import.meta.url), { type: "module" });
  const tiles = keys.map((key) => { const [column, row] = localTile(key); return { key, column, row }; });
  worker.postMessage({ solids, tiles }, [solids]);
  worker.onmessage = ({ data }) => {
    busy = false;
    took += (performance.now() - sentAt - took) * 0.3;
    if (data.epoch !== epoch || data.turn < turn) return void (back = data.slopes);
    data.meshes = [];
    // Whoever is not drawn takes the children along, so parents stay.
    for (const [mesh, thing] of things) if (thing.first < data.hidden.length && data.hidden[thing.first] && !mesh.children.length) data.meshes.push(mesh);
    tables = [data, ...tables];
    if (tables.length > 2) back = tables.pop().slopes;
  };
  worker.onerror = () => { worker = undefined; tables = []; };
}
// For comparing pictures with and without.
export const hideBehindHouses = (on) => { wanted = on; };
export const hidingThings = () => things;
export const hidingNow = (eye) => ({ things: things.size, boxes: room, took, whole: tables[0]?.meshes.length, table: tables[0], ready: !!eye && tables.some((t) => fits(t, eye)) });

const same = (thing, mesh) => thing.geometry === mesh.geometry && thing.count === mesh.count && thing.version === mesh.instanceMatrix?.version &&
  thing.refits === mesh.clusters?.refits && thing.pose.equals(mesh.matrixWorld);
// Three leaves an object out when its sphere is out of view, so the sphere is
// known to hold all of it. Positions alone may not: shaders move them.
function bounds(mesh) {
  if (mesh.isInstancedMesh) {
    if (!mesh.boundingSphere) mesh.computeBoundingSphere();
    return mesh.boundingSphere.getBoundingBox(box);
  }
  const { geometry } = mesh;
  if (!geometry.boundingSphere) geometry.computeBoundingSphere();
  geometry.boundingSphere.getBoundingBox(box);
  // A large one without a box is not worth a pause of the picture.
  const { position } = geometry.attributes;
  if (!geometry.isInstancedBufferGeometry && position && (geometry.boundingBox || position.count < 4000)) {
    if (!geometry.boundingBox) geometry.computeBoundingBox();
    part.copy(geometry.boundingBox).expandByScalar(1);
    if (!part.isEmpty()) box.intersect(part);
  }
  return box;
}
function register(mesh) {
  const { clusters, matrixWorld } = mesh, n = clusters ? clusters.boxes.length / 6 : 0, boxes = new Float32Array((n + 1) * 6);
  bounds(mesh).applyMatrix4(matrixWorld);
  box.min.toArray(boxes, 0);
  box.max.toArray(boxes, 3);
  if (!boxes.every(Number.isFinite)) return 0;
  const m = matrixWorld.elements;
  if (m[0] === 1 && m[5] === 1 && m[10] === 1 && !m[1] && !m[2] && !m[4]) {
    // Tiles are only moved, never turned.
    for (let i = 0; i < n * 6; i++) boxes[i + 6] = clusters.boxes[i] + m[12 + i % 3];
  } else for (let i = 0; i < n; i++) {
    part.min.fromArray(clusters.boxes, i * 6);
    part.max.fromArray(clusters.boxes, i * 6 + 3);
    part.applyMatrix4(matrixWorld);
    part.min.toArray(boxes, i * 6 + 6);
    part.max.toArray(boxes, i * 6 + 9);
  }
  const thing = { first: room, size: n + 1, geometry: mesh.geometry, count: mesh.count, version: mesh.instanceMatrix?.version, refits: clusters?.refits, box: boxes.slice(0, 6), pose: new Matrix4().copy(matrixWorld), seen: scannedAt };
  room += n + 1;
  things.set(mesh, thing);
  unsent.add(mesh);
  fresh.push({ first: thing.first, boxes });
  return n + 1;
}
// A few thousand pieces in one picture. A new tile has as many.
function registerSome() {
  let n = 0;
  for (const mesh of waiting) {
    waiting.delete(mesh);
    if (!things.has(mesh)) n += register(mesh);
    if (n > 3000) break;
  }
}
function forget(mesh, thing) {
  things.delete(mesh);
  wasted += thing.size;
  unsent.delete(mesh);
  mesh.veilAt = -1;
}
function scan(scenery, now) {
  scannedAt = now;
  const visit = (mesh) => {
    // Points are wider than their places. `roomy` says that the box has room for that.
    if (!(mesh.isMesh || mesh.isPoints && mesh.userData.roomy) || !mesh.frustumCulled || !mesh.geometry || mesh.userData.goesBelow) return;
    const thing = things.get(mesh);
    if (thing) {
      thing.seen = now;
      if (same(thing, mesh)) return;
      forget(mesh, thing);
      // What keeps moving is drawn.
      if ((mesh.veilMoves = (mesh.veilMoves ?? 0) + 1) > 4) return;
    } else if (mesh.veilMoves > 4) return;
    mesh.veilAsked = now;
    waiting.add(mesh);
  };
  scenery.traverse(visit);
  for (const mesh of alsoHidden) visit(mesh);
  for (const [mesh, thing] of things) if (thing.seen !== now) forget(mesh, thing);
  for (const mesh of waiting) if (mesh.veilAsked !== now) waiting.delete(mesh);
  if (wasted > 20000 && wasted > room / 2) restart();
}
// Numbers in the table are never used twice. Now and then it begins anew.
function restart() {
  for (const [mesh, thing] of things) forget(mesh, thing);
  epoch++;
  room = wasted = 0;
  fresh = [];
  tables = [];
}

// Once a frame. `version` changes when scenery comes or goes, `keys` are the
// tiles whose houses are in the picture.
export function lookAhead(eye, scenery, version, keys, now) {
  if (!worker) return;
  const dt = now - lastAt;
  if (dt > 0) {
    // A jump is no speed.
    if (dt < 200 && last.distanceTo(eye) < 4) speed.lerp(corner.copy(eye).sub(last).divideScalar(dt), 0.3);
    else speed.set(0, 0, 0);
    last.copy(eye);
    lastAt = now;
  }
  const list = [...keys].filter((key) => solidKeys.has(key)), names = list.join();
  const changed = names !== standing;
  // A house that goes no longer hides what stood behind it.
  if (changed && standing && !standing.split(",").every((key) => list.includes(key))) tables = [], turn++;
  if (busy || eye.y > highest) return;
  if (scanned !== version || now - scannedAt > 2000) {
    if (now - scannedAt > 300) {
      scanned = version;
      scan(scenery, now);
    }
  }
  registerSome();
  // Ahead by as long as the answer takes, but so that it still holds here.
  const ahead = corner.copy(speed).multiplyScalar(took + 40), far = Math.hypot(ahead.x, ahead.z);
  if (far > 6) ahead.multiplyScalar(6 / far);
  const x = eye.x + ahead.x, z = eye.z + ahead.z, top = eye.y + Math.max(0, ahead.y) + above, newest = tables[0];
  if (!changed && !fresh.length && newest && Math.hypot(newest.x - x, newest.z - z) < 0.35 * reach && newest.top >= eye.y + Math.max(0, ahead.y) && newest.top < eye.y + 3 * above) return;
  busy = true;
  sentAt = now;
  worker.postMessage({ epoch, turn, x, top, z, things: fresh, standing: changed ? list : undefined, back }, [...fresh.map(({ boxes }) => boxes.buffer), ...back ? [back.buffer] : []]);
  back = undefined;
  standing = names;
  fresh = [];
}

// What is in the view now goes to the card with this picture, and may be left
// out from the next one on.
const sending = [];
function sendOff(camera) {
  view.setFromProjectionMatrix(clip.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse), camera.coordinateSystem, camera.reversedDepth);
  for (const mesh of unsent) if (mesh.visible && (mesh.intersectsFrustum?.(view) ?? view.intersectsObject(mesh))) sending.push(mesh);
}
const fits = ({ x, top, z }, eye) => Math.hypot(eye.x - x, eye.z - z) <= reach && eye.y <= top;
// For what is no mesh of its own, such as one lamp or one person of many: a question
// that says whether houses hide a thing around x, z between two heights. Nothing
// is hidden without an answer that holds here. Only for lists that nothing but the main picture draws.
const post = new Float64Array(6);
export function hiddenFrom(eye) {
  const seen = worker && throughHatch(eye);
  if (seen) {
    const hidden = (x, z, low, high, radius, deep = radius) => {
      if (hatch.below(x, z, low)) return false;
      post[0] = x - radius; post[1] = low; post[2] = z - deep;
      post[3] = x + radius; post[4] = high; post[5] = z + deep;
      return outside(seen.planes, post);
    };
    hidden.table = seen;
    return hidden;
  }
  const table = worker && wanted && whole && tables.find((t) => fits(t, eye));
  if (!table || eye.y < heightAt(eye.x, eye.z)) return;
  const hidden = (x, z, low, high, radius, deep = radius) => {
    post[0] = x - radius; post[1] = low; post[2] = z - deep;
    post[3] = x + radius; post[4] = high; post[5] = z + deep;
    return hides(table.slopes, table.x, table.top, table.z, post);
  };
  // Whoever keeps what this answered asks again as soon as this is another one.
  hidden.table = table;
  return hidden;
}
// Around a drawing of the main picture. While something waits for its program,
// a house may be missing, and everything is drawn. What the driver has never
// seen is drawn as well, once, or it would stop the picture on the next corner.
export function withoutHidden(renderer, camera, draw) {
  whole = !renderer.absent?.();
  const eye = corner.setFromMatrixPosition(camera.matrixWorld), seen = worker && throughHatch(eye), table = !seen && worker && wanted && whole && tables.find((t) => fits(t, eye));
  // Houses are solid down to the ground. From a tunnel one looks below them.
  if (!seen && (!table || eye.y < heightAt(eye.x, eye.z))) return draw();
  for (const mesh of seen ? things.keys() : table.meshes) {
    const thing = things.get(mesh);
    if (seen && (mesh.children.length || !outside(seen.planes, thing.box) || hatch.below((thing.box[0] + thing.box[3]) / 2, (thing.box[2] + thing.box[5]) / 2, thing.box[1]))) continue;
    if (!mesh.visible || !thing || unsent.has(mesh) || !same(thing, mesh) || renderer.knows?.(mesh) === false) continue;
    mesh.visible = false;
    removed.push(mesh);
  }
  if (unsent.size) sendOff(camera);
  veil.table = seen ? null : table.hidden;
  veil.planes = seen ? seen.planes : null;
  veil.camera = camera;
  veil.hides = hiddenFrom(eye);
  try { return draw(); } finally {
    veil.table = veil.planes = veil.hides = null;
    while (removed.length) removed.pop().visible = true;
    for (const mesh of sending) if (unsent.delete(mesh)) mesh.veilAt = things.get(mesh).first + 1;
    sending.length = 0;
  }
}
