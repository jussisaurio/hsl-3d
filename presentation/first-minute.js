import { Frustum, Group, Matrix4, WebGLRenderTarget } from "three";
import { cityCompileTarget, compileCity } from "../optics.js";
import { reportWarmup, warmup } from "./warmup-state.js";
import { navigating } from "../uploads.js";
import { asVariant, litMaterials, markReady } from "../lit-shader.js";
import { drawAhead, drawnKinds, flatKinds, layoutOf } from "./pipelines.js";

const frame = () => new Promise(requestAnimationFrame);
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Whether the opening camera sees any of it.
const frustum = new Frustum(), view = new Matrix4();
function inView(object, camera) {
  if (!object.layers.test(camera.layers)) return false;
  for (let o = object; o; o = o.parent) if (!o.visible) return false;
  return !object.frustumCulled || frustum.intersectsObject(object);
}

// Behind the title, link and draw one triangle of each kind off screen: first
// what the opening view shows, then the rest of the city, and then the `turns`:
// the vehicles from inside, which `later` picks, samples that a turn prepares,
// and all of it again in other kinds of light and snow (`variant`). After the
// title every new program is a stop, and before it nobody notices. Whoever ends
// the title early gets the rest while the camera holds still over the city
// (`holding`), or else one by one whenever `quiet` tells that nothing moves.
// `arrived` tells when the city is complete enough to judge, and `covered`
// whether anything still hides the work. `ahead` holds a sample of each kind
// that the first files will bring. `measure` runs once the first view can be
// drawn. On a phone (`gentle`) nothing new comes under a moving finger. Once the
// time is `spent` no turn starts but one that is `needed`, and such a one is
// finished: what the driver has in hand when the title lifts would stop the
// first pictures. `ways` draws with
// the other blending of the city, and what `moves` is also drawn alone, over a
// kept city.
export async function firstMinute({
  renderer, scene, camera, quality, arrived, furnished = () => true, covered, passes,
  measure, later = () => false, holding = () => false, ahead, urgent = () => false, quiet, gentle = false,
  turns, spent = () => false, ways, moves = () => false,
}) {
  if (!renderer.extensions.has("KHR_parallel_shader_compile")) return reportWarmup(0, 0, true);
  const target = cityCompileTarget(renderer) &&
    new WebGLRenderTarget(4, 4, { samples: renderer.sceneSamples || 4 });
  const flat = target && new WebGLRenderTarget(4, 4), usual = [[target, drawnKinds]], both = [...usual, [flat, flatKinds]];
  // Objects by material and vertex layout. One material can serve several.
  const seen = new WeakMap(), spare = new Set(), last = [], queue = [];
  // What the turns bring to be drawn here only. A turn of light needs them too.
  const samples = new Group();
  // A cold driver takes a tenth of a second for each kind, a warm one nothing.
  // So the batch doubles while the driver is done with a full one by the next
  // picture or the one after, and begins at one again when it was not.
  let batch = 1, handed = 0, handedAt = -Infinity, lifted, arrivedAt, turned = -Infinity, movedAt = -Infinity, ready = false, complete = false;
  // Whether the first view is done, and what the present turn has yet to link.
  let wide = false, inside = false, cut = false, plan, base, rest = [];
  let stage = { kind: "shaders", name: "the city" }, from = { done: 0, total: 0 };
  let drawn = 0, done = 0, total = 1, waiting = passes().catch(() => {}).then(() => { done++; waiting = null; });
  const within = (variant, work) => variant ? asVariant(variant, work) : work();
  const link = (objects, variant) => {
    if (!objects.length) return;
    within(variant, () => compileCity(renderer, { traverse: (visit) => objects.forEach(visit), traverseVisible() {} }, camera, quality(), scene));
    for (const object of objects) {
      queue.push({ object, variant, program: renderer.properties.get(object.material).currentProgram });
      // The picture goes on with the programs of its own light.
      if (variant) object.material.needsUpdate = true;
    }
  };
  // One object for each lit material and layout, which are what a turn changes.
  function lit() {
    const met = new Map(), found = [];
    const visit = (object) => {
      const { material, geometry } = object;
      if (!material?.isMaterial || !geometry?.attributes.position || !litMaterials.has(material)) return;
      const layout = layoutOf(geometry);
      if (!met.has(material)) met.set(material, new Set());
      if (met.get(material).has(layout)) return;
      met.get(material).add(layout);
      found.push(object);
    };
    scene.traverse(visit);
    samples.traverse(visit);
    return found;
  }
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
      if (!inside && later(material)) last.push(object);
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
      if (renderer.settled() && (hidden || !gentle || !moving)) {
        if (handed) batch = now - handedAt > 40 ? 1 : handed < batch ? batch : Math.min(8, 2 * batch);
        handed = 0;
        left = hidden ? batch : 1;
      }
      // Not more at once: asking about the next program waits for the draw before
      // it, and the title would stand still for seconds.
      for (let i = 0; left > 0 && i < queue.length; i++) {
        const { object, variant, program } = queue[i];
        const alive = program && object.parent && renderer.info.programs.includes(program);
        if (alive && !(program.isReady() && program.getUniforms())) continue;
        // The other way of blending comes with the passes.
        if (alive && waiting && target) continue;
        queue.splice(i--, 1);
        if (variant && alive && target) object.material.needsUpdate = true;
        const count = !alive || !target ? 0 :
          within(variant, () => drawAhead(renderer, object, program, camera, hidden && moves(object) ? both : usual, ways, left));
        if (variant && alive && target) object.material.needsUpdate = true;
        if (!count) {
          if (!ready) done++;
          if (variant && alive) markReady(variant, object.material);
          continue;
        }
        // It may need another one, and is done with before the next begins. Side by
        // side none would get done for long, and the title leaves when nothing moves.
        queue.splice(i + 1, 0, { object, variant, program });
        handed += count;
        handedAt = now;
        left -= count;
      }
      if (handedAt === now) renderer.hold();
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
        performance.mark("hsl-linked");
        if (hidden) {
          wide = true;
          warmup.begin();
        } else ready = true;
      } else if (!ready && idle && wide && !rest.length && !spare.size && standing && !warmup.following) {
        if (!cut) stage.done?.();
        plan ??= turns?.() ?? [];
        if (cut) plan = plan.filter(({ needed }) => needed);
        base ??= total;
        if (plan.length) {
          stage = plan.shift();
          performance.mark("hsl-ahead: " + stage.name);
          from = { done, total };
          const own = await Promise.resolve(stage.prepare?.()).then((own) => own ?? [], (error) => void console.warn("Not prepared: " + stage.name, error));
          if (own?.length) samples.add(...rest = own);
          else if (stage.variant) rest = own ? lit() : [];
          else if (!cut) {
            inside = true;
            rest = last.splice(0);
          }
          for (const object of rest) warmup.choose(object);
          total += rest.length;
          scanned = -Infinity;
        } else ready = true;
      }
      cut ||= hidden && wide && spent();
      if (rest.length && ((cut && !stage.needed) || !hidden)) {
        // Lights can wait until someone turns to them, see main.js.
        if (!stage.variant) last.push(...rest);
        rest = [];
      }
      // Enough at a time for all the threads that link.
      if (rest.length && queue.length < 48) link(rest.splice(0, 16), stage.variant);
      // What a turn will add is not known before it starts, but it is about as much.
      const coming = ready || !turns ? 0 : (plan?.length ?? 5) * (base ?? total);
      reportWarmup(ready ? total : done, total + coming, ready, complete,
        { kind: stage.kind, name: stage.name, done: done - from.done, total: total - from.total });
      if (complete) warmup.titled = false;
      if (complete && !last.length && !queue.length) return;
    }
  } finally {
    target?.dispose();
    flat?.dispose();
    // Their programs stay, see keepPrograms.
    for (const { material } of samples.children) material.dispose();
    warmup.titled = false;
    reportWarmup(total, total, true);
  }
}
