import { WebGLRenderTarget } from "three";
import { cityCompileTarget, compileCity } from "../optics.js";
import { reportWarmup } from "./warmup-state.js";

const frame = () => new Promise(requestAnimationFrame);
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Metal builds one pipeline for every program, vertex layout and way of
// blending. The first draw does so and holds up the driver meanwhile.
const kindOf = (program, { transparent, blending, alphaToCoverage, colorWrite }, geometry) =>
  [program.id, transparent, blending, alphaToCoverage, colorWrite, layoutOf(geometry)].join();
const layouts = new WeakMap();
function layoutOf(geometry) {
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

// Behind the title, link everything the city holds, seen or not, at once and
// draw one triangle of each kind off screen. Later frames find it all ready.
// `arrived` tells when the city is complete enough to judge, and `covered`
// whether anything still hides the work. What `later` picks
// is not worth a longer title. That and anything the title had no time for
// follow one by one whenever `quiet` tells that nothing moves.
export async function firstMinute({ renderer, scene, camera, quality, arrived, covered, passes, later = () => false, quiet }) {
  if (!renderer.extensions.has("KHR_parallel_shader_compile")) return reportWarmup(0, 0, true);
  const target = cityCompileTarget(renderer, quality()) &&
    new WebGLRenderTarget(4, 4, { samples: renderer.sceneSamples || 4 });
  const seen = new WeakMap(), kinds = new Set(), queue = [], rest = [];
  // A cold driver takes a tenth of a second for each kind, a warm one nothing.
  let batch = 1, drawnAt = -Infinity;
  let done = 0, total = 1, waiting = passes().catch(() => {}).then(() => { done++; waiting = null; });
  const link = (objects) => {
    compileCity(renderer, { traverse: (visit) => objects.forEach(visit), traverseVisible() {} }, camera, quality(), scene);
    queue.push(...objects);
  };
  let shown = false;
  try {
    for (let scanned = -Infinity; ; await (shown ? pause(150) : frame())) {
      if (!shown && !covered()) {
        if (!quiet) return;
        shown = true;
        reportWarmup(total, total, true);
      }
      if (shown && !queue.length && !rest.length) return;
      if (shown && !quiet()) continue;
      const now = performance.now();
      if (!shown && now - scanned > 100) {
        scanned = now;
        const fresh = [];
        scene.traverse((object) => {
          const { material } = object;
          if (!material?.isMaterial || !object.geometry?.attributes.position) return;
          // One material can serve meshes of several layouts.
          const layout = layoutOf(object.geometry);
          if (!seen.has(material)) seen.set(material, new Set());
          if (seen.get(material).has(layout)) return;
          seen.get(material).add(layout);
          if (later(material)) return rest.push(object);
          total++;
          fresh.push(object);
        });
        if (fresh.length) link(fresh);
      }
      if (shown && rest.length && !queue.length) link(rest.splice(0, 1));
      renderer.adopt();
      let left = 0;
      if (renderer.settled()) {
        left = batch = shown || drawnAt === -Infinity ? 1 : now - drawnAt < 34 ? Math.min(16, 2 * batch) : 1;
      }
      for (let i = 0; left && i < queue.length; i++) {
        const object = queue[i], program = renderer.properties.get(object.material).currentProgram;
        const alive = program && object.parent && renderer.info.programs.includes(program);
        if (alive && !(program.isReady() && program.getUniforms())) continue;
        queue.splice(i--, 1);
        done++;
        if (!alive || !target) continue;
        const kind = kindOf(program, object.material, object.geometry);
        if (kinds.has(kind)) continue;
        kinds.add(kind);
        drawOne(renderer, object, camera, target);
        drawnAt = now;
        left--;
      }
      if (drawnAt === now) renderer.hold();
      const ready = arrived() && renderer.settled() && !queue.length && !waiting && now - scanned < 100;
      if (shown) continue;
      reportWarmup(done, total, ready);
      if (ready && !rest.length) return;
    }
  } finally {
    target?.dispose();
    reportWarmup(total, total, true);
  }
}

function noop() {}
function drawOne(renderer, object, camera, target) {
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
