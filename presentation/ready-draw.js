// The browser links programs on other threads, but any question about one
// waits for everything the graphics driver still has to do. On a first visit
// that is seconds of building pipelines. So nobody asks before the program is
// linked and the driver is idle, and until then its objects stay out of the
// picture. Drawing hands the next pipelines to the driver, one at a time
// while it needs long for them and more once it proves quick.
import { ShaderMaterial } from "three";
import { drawnKinds, kindOf, layoutOf } from "./pipelines.js";

const later = Symbol("not ready");
const share = { time: 4, count: 8, quick: 34 };
// A linked program still gets a pipeline for every vertex layout it meets, at
// its first draw. The cabins of a train brought four into one frame.
const kindsAtOnce = 4;
const patience = 1500;
const kindKey = (geometry, object) => (geometry ? layoutOf(geometry) : "") + !!object.isInstancedMesh + !!object.instanceColor;

// Three deletes a program with the last material that uses it, and a district
// that comes back would stop the map to link it again. So what it would release
// with that one is hidden from it, and the program and its source stay. The
// material itself is gone: never use one again after letting it go.
export function keepPrograms({ properties }) {
  const { dispose } = ShaderMaterial.prototype;
  ShaderMaterial.prototype.dispose = function () {
    const own = properties.has(this) && properties.get(this);
    const last = !!own && [...own.programs?.values() ?? []].some(({ usedTimes }) => usedTimes === 1);
    if (last) own.programs = undefined;
    dispose.call(this);
    // Three still holds it for its source. Its textures can go.
    if (last) this.uniforms = {};
  };
}

// `views` are the roots of the city. Any other render is a pass that cannot
// go without its program. `missed` runs after a render that left objects out,
// since shadow maps and the like would keep the gap. `gentle` tells that a finger
// moves the map: nothing new then, unless a gap has waited long, and a single
// kind per picture otherwise. `hurry` tells that nobody
// is watching. What is `minor` does not even ask for its program.
export function drawWhenReady(renderer, { views, missed, hurry = () => false, minor = () => false, gentle, clock = () => performance.now() }) {
  const gl = renderer.getContext();
  const shown = new WeakMap(), waiting = new Set(), linked = new WeakSet(), gaps = new Map();
  let programs, vital, known, fence = null, depth = 0, patient = false, city = false, skipped = 0, fresh = 0, room = Infinity, drawnAt = -Infinity, kinds = 1;

  function guard(program) {
    const uniforms = program.getUniforms, { destroy } = program;
    // Three polls the programs it compiles even after they are gone. Asking
    // the browser about a deleted one is an error.
    program.destroy = function () {
      program.isReady = () => true;
      destroy?.call(program);
    };
    program.getUniforms = function () {
      // A change of light swaps the programs of objects in view. Wait for
      // those, or the street would vanish for a moment. The shadow maps draw
      // all with one material, so a kind it has not met yet can wait as well.
      if (depth && !(patient && !vital && !known))
        return (program.getUniforms = uniforms).call(program);
      waiting.add(program);
      if (depth) throw later;
      return null;
    };
  }
  // The list is a new one after a lost context.
  function follow() {
    programs = renderer.info.programs;
    waiting.clear();
    fence = null;
    programs.forEach(guard);
    const push = programs.push;
    programs.push = function (program) {
      guard(program);
      return push.call(this, program);
    };
  }
  function idle() {
    if (!fence) return true;
    if (!gl.isContextLost() && gl.getSyncParameter(fence, gl.SYNC_STATUS) !== gl.SIGNALED) return false;
    gl.deleteSync(fence);
    fence = null;
    return true;
  }
  // Call after handing the driver work for new programs.
  renderer.hold = () => {
    if (fence) gl.deleteSync(fence);
    fence = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
  };
  let last = -Infinity, handed = -Infinity, batch = 1;
  // A long drag must not go on over a hole in the city.
  const barred = () => gentle?.() && clock() - drawnAt < patience;
  function take() {
    const start = clock();
    if (!hurry() && barred()) return;
    if (!waiting.size || start - last < 8 || !idle()) return;
    batch = !gentle && start - handed < share.quick ? Math.min(share.count, 2 * batch) : 1;
    last = start;
    const rush = hurry(), outer = patient;
    let count = 0;
    depth++;
    patient = false;
    try {
      for (const program of waiting) {
        if (!programs.includes(program)) waiting.delete(program);
        else if (program.isReady()) {
          waiting.delete(program);
          linked.add(program);
          program.getUniforms();
          count++;
          if (!rush && (count === batch || clock() - start > share.time)) break;
        }
      }
    } finally {
      depth--;
      patient = outer;
    }
    if (count) handed = start;
  }
  renderer.adopt = take;
  renderer.settled = idle;
  // Objects of the city that the last picture went without. A view with a gap
  // is drawn again at once, so an old entry is of a view nobody uses now.
  renderer.absent = () => {
    let sum = 0;
    for (const { count, at } of gaps.values()) if (clock() - at < 5000) sum += count;
    return sum;
  };
  // Whether it has been drawn before, so that its pipeline is there.
  renderer.knows = (object) => !!shown.get(object.material)?.has(kindKey(object.geometry, object));
  follow();

  // Every tile has materials of its own, but most are of a kind that has been
  // drawn. The driver has it all then, and the tile can appear whole.
  function kindNow(material, geometry) {
    const program = renderer.properties.get(material).currentProgram;
    return program && geometry && kindOf(program, material, geometry);
  }
  const { render, renderBufferDirect } = renderer;
  renderer.renderBufferDirect = function (camera, scene, geometry, next, object, group) {
    // The stored city, for one, stands in for everything else.
    vital = object.userData.vital;
    // Meshes that finish their own draw afterwards look at this first.
    renderer.missed = false;
    if (city && !vital && minor(object)) {
      renderer.missed = true;
      return;
    }
    const layout = kindKey(geometry, object);
    const seen = shown.get(next);
    known = !!seen?.has(layout) || (city && drawnKinds.has(kindNow(next, geometry)));
    // One that has not linked goes on and gets in line for that.
    if (city && !vital && !known && fresh >= room && linked.has(renderer.properties.get(next).currentProgram)) {
      skipped++;
      renderer.missed = true;
      return;
    }
    try {
      renderBufferDirect.call(renderer, camera, scene, geometry, next, object, group);
      if (seen?.has(layout)) return;
      const kind = city && kindNow(next, geometry), old = drawnKinds.has(kind);
      if (kind) drawnKinds.add(kind);
      if (seen) seen.add(layout); else shown.set(next, new Set([layout]));
      if (!old) fresh++;
    } catch (reason) {
      if (reason !== later) throw reason;
      skipped++;
      renderer.missed = true;
    }
  };
  renderer.render = function (root, camera) {
    if (programs !== renderer.info.programs) follow();
    if (!depth) take();
    const outer = patient, before = skipped, gone = gl.missing, inner = city;
    city = views.includes(root);
    depth++;
    // Behind the title no pass is worth stopping the driver for: it builds the
    // others meanwhile, and nobody misses a shadow.
    const rush = hurry(), now = clock(), wide = room;
    patient = rush || city;
    if (city && !rush) {
      kinds = !gentle && now - drawnAt < share.quick ? Math.min(kindsAtOnce, 2 * kinds) : 1;
      room = idle() && !barred() ? kinds : 0;
    } else room = Infinity;
    try {
      render.call(renderer, root, camera);
    } finally {
      patient = outer;
      city = inner;
      room = wide;
      depth--;
    }
    if (fresh) {
      drawnAt = now;
      fresh = 0;
      renderer.hold();
    }
    if (views.includes(root)) gaps.set(root, { count: skipped - before, at: now });
    // WebGPU leaves out what has no pipeline yet, and counts it.
    if (skipped !== before || gl.missing > gone) missed(root);
  };
}
