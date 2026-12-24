import { WebGLRenderTarget } from "three";
import { asVariant, litMaterials } from "./lit-shader.js";
import { cityCompileTarget } from "./optics.js";
import { programReady } from "./presentation/program-ready.js";

const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const idle = () => new Promise((resolve) =>
  (globalThis.requestIdleCallback ?? setTimeout)(resolve, { timeout: 100 }));
// One heavy pipeline can hold up a frame for 80 ms. `quiet` tells when
// nothing on screen would show it.
async function turn(quiet) {
  await idle();
  while (!quiet()) await pause(200);
}

// Any question to the driver waits for all it still has to build. So hand it
// one program at a time, and ask nothing until it is done.
async function driverIdle(renderer, alive, ready = () => true) {
  do await pause(16); while (alive() && !((renderer.settled?.() ?? true) && ready()));
}

// Prepare a variant, twilight or snow, one program at a time, so that
// switching only has to look them up. Browsers link on other threads but leave the last step,
// building the GPU pipeline, to the first draw. Do that off screen as well.
// Later calls only prepare materials that arrived since.
const visited = new Map(), drawn = new WeakSet();
export async function warmVariant(renderer, scene, camera, quality, quiet, variant) {
  const name = JSON.stringify(variant);
  if (!visited.has(name)) visited.set(name, new WeakSet());
  const seen = visited.get(name);
  const queue = [];
  scene.traverse((object) => {
    const material = object.material;
    if (!material || Array.isArray(material) || seen.has(material) || !litMaterials.has(material)) return;
    seen.add(material);
    queue.push(object);
  });
  if (!queue.length) return;
  // Pipelines depend on the attachments. Match the target the city uses.
  const direct = !cityCompileTarget(renderer, quality);
  const target = direct ? null : new WebGLRenderTarget(4, 4, { samples: renderer.sceneSamples || 4 });
  function submit(draw) {
    const previous = renderer.getRenderTarget(), clear = renderer.autoClear;
    try {
      if (target) renderer.setRenderTarget(target);
      renderer.autoClear = false;
      asVariant(variant, draw);
    } finally {
      renderer.autoClear = clear;
      renderer.setRenderTarget(previous);
    }
  }
  try {
    while (queue.length) {
      await turn(quiet);
      const start = performance.now();
      let program, object;
      submit(() => {
        while (queue.length && performance.now() - start < 4) {
          object = queue.pop();
          const { material } = object;
          renderer.compile({ traverse: (visit) => visit(object), traverseVisible() {} }, camera, scene);
          program = renderer.properties.get(material).currentProgram;
          // Return to the current program before the next frame.
          material.needsUpdate = true;
          if (!drawn.has(program)) break;
          program = undefined;
        }
      });
      if (!program) continue;
      drawn.add(program);
      // A tile can leave while its programs link.
      const alive = () => renderer.info.programs.includes(program);
      renderer.hold?.();
      await driverIdle(renderer, alive, () => program.isReady());
      await programReady(renderer, program);
      // Drawing to the canvas would show. Compact devices build on demand.
      if (!target || !alive() || !object.material || !object.geometry) continue;
      await turn(quiet);
      submit(() => drawOnce(renderer, object, camera));
      renderer.hold?.();
      await driverIdle(renderer, alive);
    }
  } finally {
    target?.dispose();
  }
}

function drawOnce(renderer, object, camera) {
  const { visible, frustumCulled, children, onBeforeRender, material } = object;
  const mask = object.layers.mask, { count } = object;
  try {
    // Three skips an instanced mesh that is still empty.
    if (count === 0) object.count = 1;
    object.visible = true;
    object.frustumCulled = false;
    object.children = [];
    object.layers.mask = camera.layers.mask;
    // Hooks prepare uploads for the visible frame. One stale draw is enough.
    object.onBeforeRender = () => {};
    material.needsUpdate = true;
    renderer.render(object, camera);
  } finally {
    Object.assign(object, { visible, frustumCulled, children });
    if (Object.hasOwn(object, "onBeforeRender")) object.onBeforeRender = onBeforeRender;
    object.layers.mask = mask;
    if (count === 0) object.count = 0;
    material.needsUpdate = true;
  }
}
