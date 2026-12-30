// Leaves out of the main picture what houses hide from the eye. A worker
// finds out what that is for a point a little ahead of the eye. The answer
// holds for two metres around the point. The last sixteen are kept, for a view that
// is dragged or turned comes back. Where none of them holds, everything is drawn. Shadows, mirrors and the light of the lamps have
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
import { meshBounds } from "./mesh-bounds.js";

const above = 0.6, highest = 60, part = new Box3(), corner = new Vector3();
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
let lastAt = 0, took = 60, sentAt = 0;
// The eye goes around the point that is looked at: that point, the angle, how far away the
// eye is and its height, and how fast each of them changes.
const kept = 16, way = [0, 0, 0, 0, 0], speeds = [0, 0, 0, 0, 0];
const later = (ms, out) => {
  const [x, z, angle, away, y] = way, [vx, vz, turning, leaving, rising] = speeds, a = angle + turning * ms, r = Math.max(0, away + leaving * ms);
  return out.set(x + vx * ms + Math.sin(a) * r, y + Math.max(0, rising * ms), z + vz * ms + Math.cos(a) * r);
};
const jump = 4; // Metres in one picture that are no movement.
function follow(eye, aim, now) {
  const dt = now - lastAt;
  if (!dt) return;
  const x = eye.x - aim.x, z = eye.z - aim.z, away = Math.hypot(x, z);
  // Whoever walks looks from the point itself.
  const next = away > 0.5 ? [aim.x, aim.z, Math.atan2(x, z), away, eye.y] : [eye.x, eye.z, way[2], 0, eye.y];
  const steady = dt > 0 && dt < 200 && later(0, corner).distanceTo(eye) < jump && Math.hypot(aim.x - way[0], aim.z - way[1]) < 2 * jump;
  for (let i = 0; i < 5; i++) {
    let step = next[i] - way[i];
    if (i === 2) step -= 2 * Math.PI * Math.round(step / (2 * Math.PI));
    speeds[i] = steady ? speeds[i] + (step / dt - speeds[i]) * 0.5 : 0;
    way[i] = next[i];
  }
  lastAt = now;
}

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
    took += (Math.min(500, Math.max(0, performance.now() - sentAt)) - took) * 0.3;
    if (data.epoch !== epoch || data.turn < turn) return void (back = data.slopes);
    data.meshes = [];
    // Whoever is not drawn takes the children along, so parents stay.
    for (const [mesh, thing] of things) if (thing.first < data.hidden.length && data.hidden[thing.first] && !mesh.children.length) data.meshes.push(mesh);
    tables = [data, ...tables];
    if (tables.length > kept) {
      // Whoever turns back needs the near ones again, however long ago they were of use.
      const { x, z } = later(0, corner), far = (t) => (t.x - x) ** 2 + (t.z - z) ** 2, last = tables.reduce((a, b) => far(b) > far(a) ? b : a);
      tables.splice(tables.indexOf(last), 1);
      back = last.slopes;
    }
  };
  worker.onerror = () => { worker = undefined; tables = []; };
}
// How the pictures from below `highest` were drawn, for ?report: without what houses
// hide, with everything because no answer holds for this place, or with everything
// because something still waits for its program.
export const hidingPictures = { hidden: 0, late: 0, unready: 0 };
if (globalThis.hslStart) globalThis.hslStart.houses = hidingPictures;
// For comparing pictures with and without.
export const hideBehindHouses = (on) => { wanted = on; };
export const hidingThings = () => things;
export const hidingNow = (eye) => ({ things: things.size, boxes: room, took, whole: tables[0]?.meshes.length, table: tables[0], ready: !!eye && tables.some((t) => fits(t, eye)) });

const same = (thing, mesh) => thing.geometry === mesh.geometry && thing.count === mesh.count && thing.version === mesh.instanceMatrix?.version &&
  thing.refits === mesh.clusters?.refits && thing.pose.equals(mesh.matrixWorld);
function register(mesh) {
  const { clusters, matrixWorld } = mesh, n = clusters ? clusters.boxes.length / 6 : 0, boxes = new Float32Array((n + 1) * 6);
  const box = meshBounds(mesh).applyMatrix4(matrixWorld);
  box.min.toArray(boxes, 0);
  box.max.toArray(boxes, 3);
  // Check the whole mesh after conversion to Float32. Its cluster slots are
  // still empty and a single tile can have thousands of them.
  for (let i = 0; i < 6; i++) if (!Number.isFinite(boxes[i])) return 0;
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
// Do not walk the vertices or instances of a layer that is switched off.
// The next scan will pick it up when it comes on. Until then it draws in full.
function onStage(mesh) {
  for (let node = mesh; node; node = node.parent) if (!node.visible) return false;
  return true;
}
// A few thousand pieces in one picture. A new tile has as many.
function registerSome() {
  let n = 0;
  for (const mesh of waiting) {
    waiting.delete(mesh);
    if (!things.has(mesh) && onStage(mesh)) n += register(mesh);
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

// The first place on the way ahead that no answer holds for, from when the next one can be
// here. The answer should also hold as long as possible after that. `corner` is that place.
const ahead = new Vector3(), beyond = new Vector3();
// An answer from before something came does not say what hides that.
const known = ({ x, z, top, hidden }, at, within) => hidden.length >= room && (at.x - x) ** 2 + (at.z - z) ** 2 <= within * within && top >= at.y && top < at.y + 3 * above;
function unknownAhead(eye) {
  function covered(at, within = 0.9 * reach) {
    for (let i = 0; i < tables.length; i++) if (known(tables[i], at, within)) return true;
    return false;
  }
  for (let ms = took; ms <= took + 400; ms += 8) {
    if (covered(later(ms, ahead))) continue;
    corner.copy(ahead);
    for (let more = ms + 4; more < ms + 400; more += 4) {
      later(more, beyond);
      if ((beyond.x - ahead.x) ** 2 + (beyond.z - ahead.z) ** 2 > (0.8 * reach) ** 2) break;
      corner.set(beyond.x, Math.max(corner.y, beyond.y), beyond.z);
    }
    return true;
  }
  corner.copy(eye);
  return !covered(eye, 0.35 * reach);
}
// Once a frame. `version` changes when scenery comes or goes, `keys` are the
// tiles whose houses are in the picture, `aim` is the point that is looked at.
export function lookAhead(eye, scenery, version, keys, now, aim = eye) {
  if (!worker) return;
  follow(eye, aim, now);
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
  if (!unknownAhead(eye) && !changed && !fresh.length) return;
  const { x, z } = corner, top = corner.y + above;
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
const fits = ({ x, top, z }, eye) => (eye.x - x) ** 2 + (eye.z - z) ** 2 <= reach * reach && eye.y <= top;
// The newest that knows everything, or else the newest.
function answerFor(eye) {
  let found;
  for (const table of tables) if (fits(table, eye)) {
    found ??= table;
    if (table.hidden.length >= room) { found = table; break; }
  }
  return found;
}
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
  const table = worker && wanted && whole && answerFor(eye);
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
  const eye = corner.setFromMatrixPosition(camera.matrixWorld), seen = worker && throughHatch(eye), table = !seen && worker && wanted && whole && answerFor(eye);
  // Houses are solid down to the ground. From a tunnel one looks below them.
  const deep = eye.y < heightAt(eye.x, eye.z);
  if (!seen && worker && !deep && eye.y <= highest) hidingPictures[table ? "hidden" : whole ? "late" : "unready"]++;
  if (!seen && (!table || deep)) return draw();
  for (const mesh of seen ? things.keys() : table.meshes) {
    const thing = things.get(mesh);
    if (seen && (mesh.children.length || !outside(seen.planes, thing.box) || hatch.below((thing.box[0] + thing.box[3]) / 2, (thing.box[2] + thing.box[5]) / 2, thing.box[1]))) continue;
    // What has moved since, or has got children, is another thing than the answer knew.
    if (!seen && (!thing || table.hidden[thing.first] !== 1 || mesh.children.length)) continue;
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
