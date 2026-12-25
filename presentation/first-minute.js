import { Frustum, Matrix4, WebGLRenderTarget } from "three";
import { cityCompileTarget, compileCity } from "../optics.js";
import { reportWarmup, warmup } from "./warmup-state.js";
import { navigating } from "../uploads.js";
import { drawOne, kindOf, layoutOf } from "./pipelines.js";

const frame = () => new Promise(requestAnimationFrame);
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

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
// `ahead` holds a sample of each kind that the first files will bring. What
// `later` picks comes last of all. `measure` runs once the first view can be
// drawn, while the title still hides it. On a phone (`gentle`) the title of a
// cold start hides the rest as well, since there every late program is a stop.
export async function firstMinute({
  renderer, scene, camera, quality, arrived, furnished = () => true, covered, passes,
  measure, later = () => false, holding = () => false, ahead, urgent = () => false, quiet, gentle = false,
}) {
  if (!renderer.extensions.has("KHR_parallel_shader_compile")) return reportWarmup(0, 0, true);
  const target = cityCompileTarget(renderer) &&
    new WebGLRenderTarget(4, 4, { samples: renderer.sceneSamples || 4 });
  // Objects by material and vertex layout. One material can serve several.
  const seen = new WeakMap(), spare = new Set(), last = [], kinds = new Set(), queue = [];
  // A cold driver takes a tenth of a second for each kind, a warm one nothing.
  let batch = 1, drawnAt = -Infinity, lifted, arrivedAt, judged = drawnAt, busyAt = drawnAt, turned = -Infinity, movedAt = -Infinity, ready = false, complete = false;
  // What the driver spent on pipelines, and whether all has to be done at once.
  let built = 0, wide = false;
  let drawn = 0, done = 0, total = 1, waiting = passes().catch(() => {}).then(() => { done++; waiting = null; });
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
    const visit = (object) => {
      const { material } = object;
      if (!material?.isMaterial || !object.geometry?.attributes.position) return;
      const layout = layoutOf(object.geometry);
      if (!seen.has(material)) seen.set(material, new Set());
      if (seen.get(material).has(layout)) return;
      if (later(material)) last.push(object);
      // The driver builds about two at a time, so the first view goes first.
      else if (!warmup.may(object) || (!ready && !wide && !inView(object, camera))) return void spare.add(object);
      else {
        total++;
        fresh.push(object);
      }
      seen.get(material).add(layout);
    };
    ahead?.traverse(visit);
    scene.traverse(visit);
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
      const moving = !held && now - movedAt < 500, room = wide && hidden ? 8 : moving || gentle ? 1 : held ? 2 : 3;
      if (warmup.titled && (wide && hidden || now - lifted > 900) && now - turned > (moving ? gentle ? 1500 : 700 : 0) && queue.length < room && spare.size) {
        turned = now;
        // Enough to keep the driver busy, few enough to come in one by one.
        const turn = [...spare].sort((a, b) => rank(b) - rank(a));
        for (const object of turn.slice(0, room)) warmup.choose(object);
        scanned = -Infinity;
      }
      if (arrivedAt === undefined && arrived()) {
        arrivedAt = now;
        scanned = -Infinity;
        performance.mark("hsl-arrived");
      }
      if (!complete && now - scanned > 100) {
        scanned = now;
        scan();
      }
      if (complete && !queue.length && !hidden && !held && !(gentle && moving)) link(last.splice(0, 1));
      renderer.adopt();
      let left = 0;
      // Busy when asked means busy until now. A slow page does not count, as it
      // only asks later.
      const free = renderer.settled();
      if (!free) busyAt = now;
      else if (drawnAt !== judged) {
        built += Math.max(0, busyAt - drawnAt);
        judged = drawnAt;
      }
      if (free && (hidden || !gentle || !moving)) {
        left = batch = gentle && !hidden || complete || drawnAt === -Infinity ? 1 : now - drawnAt < 34 ? Math.min(16, 2 * batch) : 1;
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
      // Nothing else runs now. Under the title nobody sees the drawings of a
      // measurement, a visit without one waits until all is complete.
      if (idle && measure && (hidden ? !ready : complete)) {
        const ask = measure;
        measure = undefined;
        await ask(!hidden);
      }
      // Without a target nothing was drawn ahead, and the driver builds it all in
      // the first pictures with the station. That stop belongs under the title.
      if (!ready && idle && !wide && (target || !hidden || ++drawn > 3)) {
        performance.mark("hsl-linked", { detail: Math.round(built) });
        // A driver that knows the programs is quick, and nobody has to wait: 0.2
        // to 0.4 s in all, and 1.1 to 1.2 s for one that has to build them.
        if (gentle && hidden && built > 700) {
          wide = true;
          warmup.begin();
        } else ready = true;
      } else if (!ready && idle && wide && !spare.size && standing && !warmup.following) ready = true;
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
