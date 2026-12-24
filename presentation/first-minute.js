import { Frustum, Matrix4, WebGLRenderTarget } from "three";
import { cityCompileTarget, compileCity } from "../optics.js";
import { reportWarmup, warmup } from "./warmup-state.js";
import { navigating } from "../uploads.js";

const frame = () => new Promise(requestAnimationFrame);
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Metal builds one pipeline for every program, vertex layout and way of
// blending. The first draw does so and holds up the driver meanwhile.
const kindOf = (program, { transparent, blending, alphaToCoverage, colorWrite }, geometry) =>
  [program.id, transparent, blending, alphaToCoverage, colorWrite, layoutOf(geometry)].join();
const layouts = new WeakMap();
export function layoutOf(geometry) {
  let layout = layouts.get(geometry);
  if (layout !== undefined) return layout;
  layout = "";
  for (const name in geometry.attributes) {
    const a = geometry.attributes[name], buffer = a.isInterleavedBufferAttribute ? a.data : a;
    layout += `;${name},${a.itemSize},${a.normalized},${buffer.array?.BYTES_PER_ELEMENT},${buffer.stride ?? 0},${a.offset ?? 0}`;
  }
  layouts.set(geometry, layout);
  return layout;
}

// Whether the opening camera sees any of it.
const frustum = new Frustum(), view = new Matrix4();
function inView(object, camera) {
  if (!object.layers.test(camera.layers)) return false;
  for (let o = object; o; o = o.parent) if (!o.visible) return false;
  return !object.frustumCulled || frustum.intersectsObject(object);
}

// Behind the title, link what the first view shows and draw one triangle of
// each kind off screen. The title can go then. The rest of the city follows
// while the camera holds still over it (`holding`), where a long frame does
// not show, or else one by one whenever `quiet` tells that nothing moves.
// `arrived` tells when the city is complete enough to judge, and `covered`
// whether anything still hides the work. The
// title does not wait until the streets are `furnished`.
// What `later` picks comes last of all.
export async function firstMinute({
  renderer, scene, camera, quality, arrived, furnished = () => true, covered, passes,
  later = () => false, holding = () => false, urgent = () => false, quiet,
}) {
  if (!renderer.extensions.has("KHR_parallel_shader_compile")) return reportWarmup(0, 0, true);
  const target = cityCompileTarget(renderer, quality()) &&
    new WebGLRenderTarget(4, 4, { samples: renderer.sceneSamples || 4 });
  // Objects by material and vertex layout. One material can serve several.
  const seen = new WeakMap(), spare = new Set(), last = [], kinds = new Set(), queue = [];
  // A cold driver takes a tenth of a second for each kind, a warm one nothing.
  let batch = 1, drawnAt = -Infinity, lifted, arrivedAt, turned = -Infinity, movedAt = -Infinity, ready = false, complete = false;
  let done = 0, total = 1, waiting = passes().catch(() => {}).then(() => { done++; waiting = null; });
  const link = (objects) => {
    if (!objects.length) return;
    compileCity(renderer, { traverse: (visit) => objects.forEach(visit), traverseVisible() {} }, camera, quality(), scene);
    queue.push(...objects);
  };
  const rank = (object) => 2 * !!object.userData.next + inView(object, camera);
  function scan() {
    const fresh = [];
    spare.clear();
    camera.updateMatrixWorld();
    frustum.setFromProjectionMatrix(view.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    scene.traverse((object) => {
      const { material } = object;
      if (!material?.isMaterial || !object.geometry?.attributes.position) return;
      const layout = layoutOf(object.geometry);
      if (!seen.has(material)) seen.set(material, new Set());
      if (seen.get(material).has(layout)) return;
      if (later(material)) last.push(object);
      // The driver builds about two at a time, so the first view goes first.
      else if (!warmup.may(object) || (!ready && !inView(object, camera))) return void spare.add(object);
      else {
        total++;
        fresh.push(object);
      }
      seen.get(material).add(layout);
    });
    link(fresh);
  }
  try {
    for (let scanned = -Infinity, still = true; ; await (still ? frame() : pause(150))) {
      const hidden = covered(), held = !hidden && holding();
      if (!hidden && !quiet && !held) return;
      if (!hidden) ready = true;
      // A rider needs the cabin now. Whoever else takes the camera early gets
      // the rest bit by bit, since building it at once would stop the map.
      if (!hidden && urgent()) warmup.titled = false;
      still = hidden || held || warmup.titled || quiet();
      if (!still) {
        reportWarmup(total, total, true, complete);
        continue;
      }
      const now = performance.now();
      if (!hidden) lifted ??= now;
      // Hardly anything while the map moves, and the more once it rests. Over
      // the held view two at a time stutter far less than five, and end as soon.
      if (navigating()) movedAt = now;
      const moving = !held && now - movedAt < 500, room = moving ? 1 : held ? 2 : 3;
      if (warmup.titled && now - lifted > 900 && now - turned > (moving ? 700 : 0) && queue.length < room && spare.size) {
        turned = now;
        // Enough to keep the driver busy, few enough to come in one by one.
        const turn = [...spare].sort((a, b) => rank(b) - rank(a));
        for (const object of turn.slice(0, room)) warmup.choose(object);
        scanned = -Infinity;
      }
      if (arrivedAt === undefined && arrived()) {
        arrivedAt = now;
        scanned = -Infinity;
      }
      if (!complete && now - scanned > 100) {
        scanned = now;
        scan();
      }
      if (complete && !queue.length && !hidden && !held) link(last.splice(0, 1));
      renderer.adopt();
      let left = 0;
      if (renderer.settled()) {
        left = batch = complete || drawnAt === -Infinity ? 1 : now - drawnAt < 34 ? Math.min(16, 2 * batch) : 1;
      }
      for (let i = 0; left && i < queue.length; i++) {
        const object = queue[i], program = renderer.properties.get(object.material).currentProgram;
        const alive = program && object.parent && renderer.info.programs.includes(program);
        if (alive && !(program.isReady() && program.getUniforms())) continue;
        queue.splice(i--, 1);
        if (!ready) done++;
        if (!alive || !target) continue;
        const kind = kindOf(program, object.material, object.geometry);
        if (kinds.has(kind)) continue;
        kinds.add(kind);
        drawOne(renderer, object, camera, target);
        drawnAt = now;
        left--;
      }
      if (drawnAt === now) renderer.hold();
      const standing = furnished();
      const idle = arrivedAt !== undefined && renderer.settled() && !queue.length && !waiting && now - scanned < 100;
      complete ||= ready && idle && !spare.size && standing && !warmup.following;
      ready ||= idle;
      reportWarmup(ready ? total : done, total, ready, complete);
      if (complete) warmup.titled = false;
      if (complete && !last.length && !queue.length) return;
    }
  } finally {
    target?.dispose();
    warmup.titled = false;
    reportWarmup(total, total, true);
  }
}

function noop() {}
export function drawOne(renderer, object, camera, target) {
  const { geometry } = object, { start, count } = geometry.drawRange;
  const saved = {}, set = { visible: true, frustumCulled: false, children: [], onBeforeRender: noop, onAfterRender: noop };
  if (object.isInstancedMesh) set.count = 1;
  for (const key in set) saved[key] = Object.hasOwn(object, key) ? object[key] : undefined;
  const mask = object.layers.mask, instances = geometry.instanceCount, clear = renderer.autoClear;
  const previous = renderer.getRenderTarget();
  try {
    Object.assign(object, set);
    object.layers.mask = camera.layers.mask;
    geometry.setDrawRange(0, 3);
    if (geometry.isInstancedBufferGeometry) geometry.instanceCount = 1;
    renderer.autoClear = false;
    renderer.setRenderTarget(target);
    renderer.render(object, camera);
  } finally {
    renderer.setRenderTarget(previous);
    renderer.autoClear = clear;
    if (geometry.isInstancedBufferGeometry) geometry.instanceCount = instances;
    geometry.setDrawRange(start, count);
    object.layers.mask = mask;
    for (const key in set)
      if (saved[key] === undefined) delete object[key];
      else object[key] = saved[key];
  }
}
