// The start of a visit with WebGPU, in place of first-minute.js. Pipelines are
// built beside the page, all at once, so the title only has to wait for a
// first view without a gap. The rest follows while the visitor looks on.
import { Group, WebGLRenderTarget } from "three";
import { cityCompileTarget, compileCity } from "../optics.js";
import { asVariant, litMaterials, markReady } from "../lit-shader.js";
import { drawAhead, drawnKinds, layoutOf } from "./pipelines.js";
import { reportWarmup, warmup } from "./warmup-state.js";
import { buildBeside, wholePicture } from "./whole-picture.js";

const frame = () => new Promise(requestAnimationFrame);

// One object for each material and layout.
function kindsIn(roots, wanted) {
  const met = new Map(), found = [];
  for (const root of roots) root.traverse((object) => {
    const { material, geometry } = object;
    if (!material?.isMaterial || !geometry?.attributes.position || !wanted(material)) return;
    const layout = layoutOf(geometry) + !!object.isInstancedMesh;
    if (!met.has(material)) met.set(material, new Set());
    if (met.get(material).has(layout)) return;
    met.get(material).add(layout);
    found.push(object);
  });
  return found;
}

// `turns` are those of workAhead in main.js. What moves the camera behind the
// title is not needed here: what comes into view on the way down is built then.
export async function firstWhole({ renderer, scene, camera, quality, covered, arrived, passes, measure, turns, ways, quiet }) {
  const context = renderer.getContext(), { counts } = context;
  const whole = wholePicture(renderer, { arrived });
  let passed = false;
  passes().catch((error) => console.warn("Passes not ready", error)).then(() => { passed = true; });
  while (covered() && !(whole() && passed)) {
    // The total still grows while the city arrives.
    reportWarmup(counts.pipelines - context.waiting, counts.pipelines + 1, false, false, { kind: "shaders", name: "the city", done: counts.pipelines - context.waiting, total: counts.pipelines });
    await frame();
  }
  performance.mark("hsl-whole");
  // From here on somebody looks: what no picture asks for is built slowly.
  context.calm = true;
  // Nothing that follows can stop the picture, so nobody waits for it.
  reportWarmup(counts.pipelines, counts.pipelines, true, true);
  await warmup.opened;
  await measure?.(true);
  const target = cityCompileTarget(renderer) && new WebGLRenderTarget(4, 4, { samples: renderer.sceneSamples || 4 });
  if (!target) return;
  const samples = new Group();
  try {
    for (const { name, prepare, variant, done, visits } of turns()) {
      if (visits) continue;
      if (globalThis.hslFaults) hslFaults.step = name;
      while (!quiet()) await new Promise((next) => setTimeout(next, 200));
      let own;
      try { own = await prepare?.(); } catch (error) { console.warn("Not prepared: " + name, error); continue; }
      if (own?.length) samples.add(...own);
      const queue = own?.length ? kindsIn(own, () => true) : variant ? kindsIn([scene, samples], (material) => litMaterials.has(material)) : [];
      const within = (work) => variant ? asVariant(variant, work) : work();
      const step = buildBeside(renderer, { context, next() {
        const object = queue.pop();
        if (!object) return false;
        if (!object.material || !object.geometry) return true;
        // Its tile has left meanwhile, and keepPrograms has emptied its uniforms.
        if (variant && !litMaterials.has(object.material)) return true;
        within(() => {
          compileCity(renderer, { traverse: (visit) => visit(object), traverseVisible() {} }, camera, quality(), scene);
          const program = renderer.properties.get(object.material).currentProgram;
          if (program) drawAhead(renderer, object, program, camera, [[target, drawnKinds]], ways);
        });
        if (variant) {
          // The picture goes on with the programs of its own light.
          object.material.needsUpdate = true;
          markReady(variant, object.material);
        }
        return true;
      } });
      while (!quiet() || !step()) await frame();
      await context.whole();
      done?.();
      performance.mark("hsl-beside: " + name);
    }
  } finally {
    if (globalThis.hslFaults) hslFaults.step = undefined;
    target.dispose();
    for (const { material } of samples.children) material?.dispose();
  }
}
