import { DepthTexture, UnsignedIntType, WebGLRenderTarget } from "three";
import { cityCompileTarget, compileCity } from "../optics.js";
import { warmup } from "./warmup-state.js";
import { drawOne, kindOf, layoutOf } from "./pipelines.js";

// The graphics driver builds a pipeline when a kind of object is drawn for the
// first time. On a system that has not kept it from an earlier visit a small
// one costs a frame, and that of a cabin or a quay a quarter of a second, in
// which every picture stands still. A film knows what comes, so it draws one
// triangle of each kind off screen beforehand: small kinds while a shot runs,
// large ones while the screen is dark for a moment between two shots.
const large = 13000; // characters of the shader
// How long the dark may have lasted when another large one begins.
const room = { any: 130, own: 260 };
// From above the city comes out of a store without multisampling (aerial-cache.js),
// and the driver builds each pipeline anew for that. All of them together take a
// quarter of a second, at the first look from above. The film begins after it.
const patience = 2500; // milliseconds
const noticed = 45; // milliseconds. Three large ones in less, and the system has kept them.

export function createRehearsal({ renderer, scene, camera, quality }) {
  const gl = renderer.getContext();
  const canvas = cityCompileTarget(renderer);
  const target = canvas && new WebGLRenderTarget(4, 4, { samples: renderer.sceneSamples || 4 });
  canvas?.dispose();
  const plain = target && new WebGLRenderTarget(4, 4, { depthTexture: new DepthTexture(4, 4, UnsignedIntType) });
  // Nobody sees a cabin from above.
  const inside = ({ defines = {} }) => "CABIN" in defines || "CARRIAGE" in defines;
  const above = (object) => { if (!inside(object.material)) drawOne(renderer, object, camera, plain); };
  const seen = new WeakMap(), kinds = new Set(), queue = [], linking = [];
  // Those that wait here before they appear, and what to call then.
  const staged = new Map(), drawn = [];
  const counts = { small: 0, large: 0, longest: 0 };
  let scanned = -Infinity, drawnAt, batch = 1, handed = false, heavy = false, quick = 0;

  let started = false, begun;
  const again = [];
  const held = new Set();
  function release(material) {
    if (held.delete(material)) warmup.release(material);
  }
  function scan() {
    scene.traverse((object) => {
      const { material, geometry } = object;
      if (!material?.isMaterial || !geometry?.attributes.position) return;
      const layout = layoutOf(geometry);
      let layouts = seen.get(material);
      const fresh = !layouts;
      if (fresh) seen.set(material, layouts = new Set());
      if (layouts.has(layout)) return;
      layouts.add(layout);
      if (!renderer.knows(object)) {
        // Ground that arrives during a shot can stay away until the next one, and
        // a vehicle shows its exterior until its cabin is ready. The body itself
        // never waits.
        const ground = started && !object.userData.mode && material.fragmentShader?.length > large;
        if (!fresh || quick >= 3 || !(inside(material) || ground)) return void linking.push(object);
        warmup.hold(material);
        held.add(material);
        return void linking.unshift(object);
      }
      const program = renderer.properties.get(material).currentProgram;
      if (!program) return;
      const kind = kindOf(program, material, geometry);
      if (!started && !kinds.has(kind)) again.push(object);
      kinds.add(kind);
    });
  }
  const kindOfObject = (object, program) => kindOf(program, object.material, object.geometry);
  if (target) warmup.rehearse = (objects) => Promise.all(objects.map((object) => new Promise((done) => {
    const program = renderer.properties.get(object.material).currentProgram;
    if (!program || kinds.has(kindOfObject(object, program))) return done();
    staged.set(object, done);
    queue.push(object);
  })));
  const sizes = new WeakMap();
  function sizeOf(program) {
    let size = sizes.get(program);
    if (size === undefined) sizes.set(program, size = Math.max(0, ...(gl.getAttachedShaders(program.program) ?? []).map((shader) => gl.getShaderSource(shader)?.length ?? 0)));
    return size;
  }
  // The program of an object if it can be drawn, nothing while it links, and
  // null if there is no use in waiting.
  function programOf(object) {
    const program = renderer.properties.get(object.material).currentProgram;
    if (!program || !(object.parent || staged.has(object)) || !renderer.info.programs.includes(program)) return null;
    return program.isReady() && program.getUniforms() ? program : undefined;
  }
  const waits = (object) => {
    const program = programOf(object);
    return program && !kinds.has(kindOfObject(object, program)) && sizeOf(program) > large;
  };
  // The cabin of its own subject matters most to a shot.
  const own = (object, shot) => !!shot?.caption?.mode && object.userData.mode === shot.caption.mode;
  // `black` is how long it has been dark, `shot` what comes next.
  function step(now, { black, shot }) {
    const dark = black >= 0;
    if (!target) return;
    begun ??= now;
    if (now - scanned > 100) {
      scanned = now;
      scan();
      started = true;
    }
    if (linking.length) {
      const some = linking.splice(0, dark ? 40 : 1);
      compileCity(renderer, { traverse: (visit) => some.forEach(visit), traverseVisible() {} }, camera, quality(), scene);
      queue.push(...some);
    }
    renderer.adopt();
    if (!renderer.settled()) return;
    for (const done of drawn.splice(0)) done();
    if (handed) {
      const took = now - drawnAt;
      counts.longest = Math.max(counts.longest, took);
      if (heavy) quick = took > noticed ? -Infinity : quick + 1;
      batch = (dark || again.length) && took < 34 ? Math.min(dark ? 16 : 3, 2 * batch) : 1;
      handed = false;
    }
    if (now - begun > patience) again.length = 0;
    if (again.length) {
      for (const object of again.splice(0, batch)) if (programOf(object)) above(object);
      handed = true;
      heavy = false;
      drawnAt = now;
      return renderer.hold();
    }
    if (dark) queue.sort((a, b) => own(b, shot) - own(a, shot));
    for (let i = 0, left = dark ? batch : 1; left && i < queue.length; i++) {
      const object = queue[i], program = programOf(object);
      if (program === undefined) continue;
      const kind = program && kindOfObject(object, program);
      if (program && !kinds.has(kind)) {
        const big = sizeOf(program) > large;
        if (big && quick < 3 && !(dark && black < (own(object, shot) ? room.own : room.any))) continue;
        kinds.add(kind);
        counts[big ? "large" : "small"]++;
        drawOne(renderer, object, camera, target);
        above(object);
        handed = true;
        heavy = big;
        left = big && quick < 3 ? 0 : left - 1;
      }
      queue.splice(i--, 1);
      release(object.material);
      if (staged.has(object)) drawn.push(staged.get(object));
      staged.delete(object);
    }
    if (!handed) return;
    drawnAt = now;
    renderer.hold();
  }
  return {
    step, counts,
    // Whether the first shot should wait a little.
    get warming() { return !!target && (!started || again.length > 0 || (handed && batch > 1)); },
    // Whether something large waits for the dark.
    due: () => quick < 3 && queue.some(waits),
    // Whether the dark has done what it can.
    done: (black, shot) => !handed && !(quick < 3 && queue.some((object) => black < (own(object, shot) ? room.own : room.any) && waits(object))),
    get settled() { return !handed; },
    end() {
      warmup.rehearse = undefined;
      for (const material of held) warmup.release(material);
      for (const done of [...drawn, ...staged.values()]) done();
      target?.dispose();
      plain?.dispose();
    },
  };
}
