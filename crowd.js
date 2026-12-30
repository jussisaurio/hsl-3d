import { CrowdBatch, closeLimit, crowdLimit, pedestrianFrame, writePedestrian } from "./presentation/crowd-instances.js";
import { drawOrder } from "./domain/draw-order.js";
import { crowdRange } from "./domain/street.js";
import { bringsLoad, props } from "./domain/street-life.js";
import { createCrowdDrawList } from "./crowd-draw.js";
import { withinDetail } from "./domain/fleet-detail.js";
import { coarseWalker } from "./walker-coarse.js";
import { outsideView, walkerCoarseRange, walkerWardrobeRange } from "./visibility.js";
import {walkingSurface} from "./island-spans.js";
import { heightAt } from "./terrain.js";
import { roadUniforms } from "./road-light.js";
import { lampUniforms } from "./street-irradiance.js";
import { loadPortraits } from "./portrait.js";
import { below } from "./presentation/underground.js";
import { hiddenFrom } from "./presentation/behind-houses.js";
import { syncSteps, reflectCommuter } from "./subway-entry.js";
import { snowCover } from "./snow.js";
import { poseWalker } from "./simulation/walk-cycle.js";
import { staysAboard } from "./simulation/deck-company.js";
import * as T from "three";
import { daylight } from "./lighting.js";
import { chill, dressPeople } from "./season.js";
import { sunUniforms } from "./sunlight.js";
import { touchScreen } from "./device.js";

// Keep the shadow and body on the same coverage ramp.
const crowdExtent = { value: new T.Vector4() };
// Distance to the near plane of the main view: a metre on the map, less on board.
const lensNear = { value: 1 };
// Seconds for the breath of the crowd, kept small enough for a shader.
const breathClock = { value: 0 };
const uniforms = { crowdExtent, lensNear, daylight, breathClock, ...lampUniforms, ...roadUniforms, ...sunUniforms };
// Share of people who would sit down outside.
export const mildness = () => 1 - 0.85 * Math.min(1, Math.max(0, chill.value));
// How people look arrives with their figures, after the city opens. Until
// then they are placed but not drawn.
const unpainted = new T.MeshBasicMaterial({ visible: false });
let paint, painting, repaintAt = 0;
export function paintCrowd() {
  return painting ??= import("./crowd-paint.js").then(({ crowdPaint }) => {
    paint = crowdPaint(uniforms, chill);
    for (const batch of batches ?? []) batch.material = paint[materialOf[batch.name]];
  }).catch(() => {
    painting = undefined;
    repaintAt = performance.now() + 20000;
  });
}
// Which material each batch wears. Beyond `plainRange` people are of one colour each, for
// which a small program is enough.
const materialOf = { near: "figure", middle: "figure", far: "figure", plain: "plain", afar: "plain", shadow: "ground" };
const dressed = (role) => paint?.[materialOf[role]] ?? unpainted;
let closeWalker, middleWalker, walker, plainWalker, afarWalker, shadows, crowdScene, batches;
let requestedMiddle = false;

// Only the index buffer changes. Keep the high-detail mesh until the
// optional asset arrives, including on slow connections and offline.
export function installMiddle(indices) {
  if (middleWalker || !closeWalker) return;
  const g = new T.InstancedBufferGeometry();
  for (const name of ["position", "normal", "joint"])
    g.setAttribute(name, closeWalker.geometry.attributes[name]);
  g.setIndex(new T.BufferAttribute(indices, 1));
  // The points may have gone to the card already, see card-only.js.
  g.boundingSphere = closeWalker.geometry.boundingSphere;
  middleWalker = new CrowdBatch(g, dressed("middle"), "middle");
  batches.push(middleWalker);
  crowdScene.add(middleWalker);
  below.people(middleWalker);
}
function requestMiddle() {
  if (requestedMiddle || typeof document === "undefined") return;
  requestedMiddle = true;
  fetch(new URL("./walker-mid.bin", import.meta.url))
    .then(r => {
      if (!r.ok) throw Error(r.statusText);
      return r.arrayBuffer();
    })
    .then(bytes => {
      const ids = new Uint16Array(bytes);
      if (ids.length && ids.length % 3 === 0 &&
          ids.every(i => i < closeWalker.geometry.attributes.position.count))
        installMiddle(ids);
    })
    .catch(() => {}); // Full detail is already resident.
}
// A square on the ground, sized by the shader, and a second one above it for the breath.
function shadowAndBreath() {
  const g = new T.PlaneGeometry(2, 2).rotateX(-Math.PI / 2).translate(0, 0.012, 0);
  const { array } = g.attributes.position, ids = [...g.index.array];
  g.setAttribute("position", new T.BufferAttribute(Float32Array.of(...array, -1, 2, -1, 1, 2, -1, -1, 2, 1, 1, 2, 1), 3));
  g.setIndex([...ids, 4, 5, 6, 6, 5, 7]);
  g.deleteAttribute("normal");
  g.deleteAttribute("uv");
  return g;
}
function sameCorners(far, index) {
  const g = new T.BufferGeometry();
  for (const name of ["position", "normal", "joint"]) if (far.attributes[name]) g.setAttribute(name, far.attributes[name]);
  g.boundingSphere = far.boundingSphere;
  g.setIndex(index);
  return g;
}
function createCrowd(near, far) {
  closeWalker = new CrowdBatch(near, dressed("near"), "near");
  walker = new CrowdBatch(far, dressed("far"), "far");
  plainWalker = new CrowdBatch(sameCorners(far, far.index), dressed("plain"), "plain");
  // The same corners, few of them, for people of some pixels.
  afarWalker = new CrowdBatch(sameCorners(far, new T.BufferAttribute(Uint16Array.from(coarseWalker), 1)), dressed("afar"), "afar");
  shadows = new CrowdBatch(
    shadowAndBreath(),
    dressed("shadow"),
    "shadow",
  );
  shadows.renderOrder = drawOrder.crowdShade;
  batches = [walker, closeWalker, shadows, plainWalker, afarWalker];
  crowdScene.add(...batches);
  below.people(...batches);
}
const frame = pedestrianFrame();
const { position, footing } = frame;
// The figures are built in a worker. Nobody is drawn before they arrive.
export function installCrowd(scene) {
  crowdScene = scene;
  return (near, far) => {
    if (!walker) createCrowd(near, far);
    return [shadows, walker, plainWalker, afarWalker];
  };
}
// Riders share these figures. Their bicycles wait until somebody can sit on them.
export const crowdDressed = () => !!(walker && paint);
const selectCrowd = createCrowdDrawList();
const reflectedOnly = [];
let frontNear=0,frontMiddle=0,frontFar=0,frontPlain=0,frontAfar=0;
export function forwardCrowd(){
  if (!walker) return;
  closeWalker.count=frontNear;
  walker.count=frontFar;
  plainWalker.count=frontPlain;
  afarWalker.count=frontAfar;
  if (middleWalker) {
    middleWalker.count = frontMiddle;
    middleWalker.visible = frontMiddle > 0;
  }
  shadows.count=frontNear+frontMiddle+frontFar+frontPlain+frontAfar;
  walker.visible = frontFar > 0;
  plainWalker.visible = frontPlain > 0;
  afarWalker.visible = frontAfar > 0;
  closeWalker.visible = frontNear > 0;
  shadows.visible = shadows.count > 0;
}
// Riders are drawn with everybody else, but nobody who walks steers by them.
// The sample belongs to the simulation, so they go into a list of our own.
const everybody = [];
function withRiders(actors, riders) {
  if (!riders?.length) return actors;
  if (actors !== everybody) {
    everybody.length = 0;
    for (const p of actors) everybody.push(p);
  }
  for (const p of riders) everybody.push(p);
  return everybody;
}
// Metres from the eye to the feet. The shader dresses what is nearer than 52 m, and a head
// can be a little nearer than the feet.
const undressed = 55;
const pedestrianBounds = new T.Sphere(new T.Vector3(), 4);
export function drawCrowd({x, z, range: dist, time, radius, actors, company},
  {eye, frustum, mirrorView, umbrellas, filter, pinned, benchVisible, date, riders, fineRange = 25}) {
  frontNear=frontMiddle=frontFar=frontPlain=frontAfar=0;
  reflectedOnly.length=0;
  dressPeople(date);
  if (radius) syncSteps(time);
  const unseen = (p) => frustum && !frustum.intersectsSphere(pedestrianBounds.set(position.set(p.px, p.y + 1, p.pz), 1.5));
  const aboard = company?.filter((p) => staysAboard(p, unseen));
  const visible = selectCrowd(withRiders(withRiders(actors, riders), aboard), crowdLimit, filter, eye, pinned, benchVisible);
  if (!walker) {
    umbrellas?.finish();
    return;
  }
  if (!paint && !painting && typeof document !== "undefined" && performance.now() > repaintAt) paintCrowd();
  if (frustum?.planes) lensNear.value = -frustum.planes[5].distanceToPoint(eye);
  breathClock.value = time % 3600;
  if (radius) {
    crowdExtent.value.set(x,z,radius,1 - T.MathUtils.smoothstep(dist,420,crowdRange));
    // The head and clothing sheets only contribute to the 52 m batch.
    // Prefetch on approach, skipping aerial views above every pedestrian.
    if (dist < 175 && visible.some(p => p.distance < 72 ** 2)) {
      loadPortraits();
      requestMiddle();
    }
  }
  writeCrowd(visible, time, eye, frustum, mirrorView, umbrellas, fineRange);
  umbrellas?.finish();
}

// Separate the per-tile scan from per-instance animation and buffer writes.
// The latter is only hot at street level.
function writeCrowd(visible, time, eye, frustum, mirrorView, umbrellas, fineRange) {
  let n = 0,
    near = 0,
    middle = 0,
    far = 0,
    plain = 0,
    afar = 0;
  const hidden = hiddenFrom(eye);
  const wardrobeRange = walkerWardrobeRange(fineRange), coarseRange = walkerCoarseRange(fineRange);
  // Below the ground a phone draws 100,000 triangles in all. A figure in full has
  // 8,692 of them, one in the middle 2,579 and a far one 536. The nearest come first.
  const few = touchScreen && (below.afoot || below.company), closeMost = few ? 8 : closeLimit, fineMost = few ? 1 : touchScreen ? 2 : closeLimit;
  // The middle form is 6 mm off, a third of a pixel at fineRange. A phone takes half a pixel.
  const finest = touchScreen ? fineRange / 1.5 : fineRange;
  // Keep the main view first. Both cameras draw prefixes of the same
  // instance data, with a single upload covering their union.
  for (let index = 0; index < visible.length + reflectedOnly.length; index++) {
    const front = index < visible.length;
    const record = front ? visible[index] : reflectedOnly[index - visible.length];
    const p = record.actor;
    const px = p.px,
      pz = p.pz;
    if (front && p.riding) reflectCommuter(p);
    const ground = p.ground ?? 1;
    if (
      front &&
      ground === 1 &&
      frustum?.planes &&
      outsideView(frustum.planes, px, pz, p.raise, 4) &&
      (!mirrorView ||
        (mirrorView.planes && outsideView(mirrorView.planes, px, pz, p.raise, 4)))
    )
      continue;
    if (ground) p.length ? walkingSurface(px, pz, footing, Math.sin(p.yaw), Math.cos(p.yaw), p.level) : walkingSurface(px, pz, footing);
    // A platform that is drawn already carries, so its rise must not count twice.
    const base = ground !== 1 ? p.y : p.raise > 0 ? Math.max(footing[0], heightAt(px, pz) + p.raise) : footing[0] + p.raise;
    // Cull only the draw. Keep the complete list for steering and cars.
    if (front && frustum) {
      pedestrianBounds.center.set(px, base + 1, pz);
      if (!frustum.intersectsSphere(pedestrianBounds) || hidden?.(px, pz, base, base + 2.4, 1.2)) {
        if (mirrorView?.intersectsSphere(pedestrianBounds))
          reflectedOnly.push(record);
        continue;
      }
    }
    frame.time = time;
    poseWalker(p, frame);
    position.set(px, base + 0.002, pz);
    // Yaw and uniform scale only. Reuse the same transform for shadows.
    const yaw = p.dir + p.lean;
    frame.c = Math.cos(yaw) * p.size;
    frame.s = Math.sin(yaw) * p.size;
    frame.ground = ground;
    if (p.ride) {
      // A rider leans with the slope of the bicycle, not with the paving.
      frame.ground = 1;
      footing[1] = p.dx;
      footing[2] = p.dz;
    }
    const distance = eye.distanceTo(position);
    // Glass takes detail away: who stands behind a pane is drawn as from three times as far,
    // and on a phone never as one of the close figures.
    const seen = p.behind ? 3 * distance : distance;
    const close =
      near + middle < closeMost && !(p.behind && touchScreen) && withinDetail(seen, wardrobeRange, record.detailed, 7);
    record.detailed = close;
    const range = finest * p.size;
    record.fine = close && near < fineMost && !p.behind && withinDetail(seen, range, record.fine, range * 0.2);
    const mid = close && middleWalker && !record.fine;
    // The figures differ by a seventh of a pixel there, so everybody changes alone.
    record.coarse = !close && distance >= undressed && !withinDetail(distance / p.size, coarseRange, record.coarse === false, 7);
    const batch = mid ? middleWalker : close ? closeWalker : record.coarse ? afarWalker : distance < undressed ? walker : plainWalker,
      i = mid ? middle++ : close ? near++ : record.coarse ? afar++ : distance < undressed ? far++ : plain++;
    frame.grip = p.bench || (!p.grip && (bringsLoad(p.prop) || p.prop === props.bench))
      ? null
      : p.grip ?? umbrellas?.carry(p, position.y, frame, eye, lensNear.value);
    frame.prop = p.face && !p.prop && p.walk < 0.05 ? props.talk : null;
    writePedestrian(batch, i, shadows, n, p, frame);
    if (front) {
      frontNear = near;
      frontMiddle = middle;
      frontFar = far;
      frontPlain = plain;
      frontAfar = afar;
    }
    n++;
  }
  walker.count = far;
  plainWalker.count = plain;
  afarWalker.count = afar;
  closeWalker.count = near;
  if (middleWalker) middleWalker.count = middle;
  shadows.count = n;
  for (const batch of batches) batch.upload();
  if (mirrorView) {
    // Drop trailing instances outside the reflection. The upload ranges
    // above still cover every walker needed after forwardCrowd restores
    // the primary counts, including when a mirror prefix is empty.
    trimMirror(closeWalker, mirrorView);
    if (middleWalker) trimMirror(middleWalker, mirrorView);
    trimMirror(walker, mirrorView);
    trimMirror(plainWalker, mirrorView);
    trimMirror(afarWalker, mirrorView);
    trimMirror(shadows, mirrorView);
  }
}
function trimMirror(batch, view) {
  while (batch.count) {
    pedestrianBounds.center.fromBufferAttribute(batch.geometry.attributes.origin, batch.count - 1);
    pedestrianBounds.center.y += 1;
    if (view.intersectsSphere(pedestrianBounds)) break;
    batch.count--;
  }
  batch.visible = batch.count > 0;
}
