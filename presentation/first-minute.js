import { WebGLRenderTarget } from "three";
import { cityCompileTarget, compileCity } from "../optics.js";
import { reportWarmup } from "./warmup-state.js";

const frame = () => new Promise(requestAnimationFrame);

// Metal builds one pipeline for every program, vertex layout and way of
// blending. The first draw does so and holds up the driver meanwhile.
function kindOf(program, { transparent, blending, alphaToCoverage, colorWrite }, { attributes }) {
  let kind = [program.id, transparent, blending, alphaToCoverage, colorWrite].join();
  for (const name in attributes) {
    const a = attributes[name], buffer = a.isInterleavedBufferAttribute ? a.data : a;
    kind += `;${name},${a.itemSize},${a.normalized},${buffer.array.BYTES_PER_ELEMENT},${buffer.stride ?? 0},${a.offset ?? 0}`;
  }
  return kind;
}

// Behind the title, link everything the city holds, seen or not, at once and
// draw one triangle of each kind off screen. Later frames find it all ready.
// `arrived` tells when the city is complete enough to judge, and `covered`
// whether anything still hides the work.
export async function firstMinute({ renderer, scene, camera, quality, arrived, covered, passes }) {
  if (!renderer.extensions.has("KHR_parallel_shader_compile")) return reportWarmup(0, 0, true);
  const target = cityCompileTarget(renderer, quality()) &&
    new WebGLRenderTarget(4, 4, { samples: renderer.sceneSamples || 4 });
  const seen = new WeakSet(), kinds = new Set(), queue = [];
  // A cold driver takes a tenth of a second for each kind, a warm one nothing.
  let batch = 1, drawnAt = -Infinity;
  let done = 0, total = 1, waiting = passes().catch(() => {}).then(() => { done++; waiting = null; });
  try {
    for (let scanned = -Infinity; covered(); await frame()) {
      const now = performance.now();
      if (now - scanned > 100) {
        scanned = now;
        const fresh = [];
        scene.traverse((object) => {
          const { material } = object;
          if (!material?.isMaterial || seen.has(material) || !object.geometry?.attributes.position) return;
          seen.add(material);
          fresh.push(object);
        });
        if (fresh.length)
          compileCity(renderer, { traverse: (visit) => fresh.forEach(visit), traverseVisible() {} }, camera, quality(), scene);
        queue.push(...fresh);
        total += fresh.length;
      }
      renderer.adopt();
      let left = 0;
      if (renderer.settled()) {
        left = batch = drawnAt === -Infinity ? 1 : now - drawnAt < 34 ? Math.min(16, 2 * batch) : 1;
      }
      for (let i = 0; left && i < queue.length; i++) {
        const object = queue[i], program = renderer.properties.get(object.material).currentProgram;
        const alive = program && object.parent && renderer.info.programs.includes(program);
        if (alive && !(program.isReady() && program.getUniforms())) continue;
        queue.splice(i--, 1);
        done++;
        // A batch packs its own draws just before each pass. It cannot be cut short.
        if (!alive || !target || object.isBatchedMesh) continue;
        const kind = kindOf(program, object.material, object.geometry);
        if (kinds.has(kind)) continue;
        kinds.add(kind);
        drawOne(renderer, object, camera, target);
        drawnAt = now;
        left--;
      }
      if (drawnAt === now) renderer.hold();
      const ready = arrived() && renderer.settled() && !queue.length && !waiting && now - scanned < 100;
      reportWarmup(done, total, ready);
      if (ready) return;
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
