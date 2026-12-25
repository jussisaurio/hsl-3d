import { WebGLRenderTarget } from "three";
import { asVariant, litMaterials, markReady } from "./lit-shader.js";
import { cityCompileTarget, otherWays } from "./optics.js";
import { drawAhead, drawOne, drawnKinds as drawn, kindOf, layoutOf, unbuilt } from "./presentation/pipelines.js";
import { programReady } from "./presentation/program-ready.js";
import { unseen } from "./presentation/unseen.js";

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
const visited = new Map();
export async function warmVariant(renderer, scene, camera, quiet, variant) {
  const name = JSON.stringify(variant);
  if (!visited.has(name)) visited.set(name, new WeakMap());
  const seen = visited.get(name);
  const queue = [], left = new Map();
  scene.traverse((object) => {
    const material = object.material;
    if (!material || Array.isArray(material) || !object.geometry || !litMaterials.has(material)) return;
    // One material can serve several vertex layouts, and instances as well.
    const layout = !!object.isInstancedMesh + layoutOf(object.geometry);
    if (!seen.has(material)) seen.set(material, new Set());
    if (seen.get(material).has(layout)) return;
    seen.get(material).add(layout);
    left.set(material, (left.get(material) ?? 0) + 1);
    queue.push(object);
  });
  if (!queue.length) return;
  // Pipelines depend on the attachments. Match the target the city uses.
  const direct = !cityCompileTarget(renderer);
  const target = direct ? null : new WebGLRenderTarget(4, 4, { samples: renderer.sceneSamples || 4 });
  const finish = ({ material }) => {
    left.set(material, left.get(material) - 1);
    if (!left.get(material)) markReady(variant, material);
  };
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
          // Its tile has left meanwhile, and keepPrograms has emptied its uniforms.
          if (!litMaterials.has(material)) { finish(object); continue; }
          renderer.compile({ traverse: (visit) => visit(object), traverseVisible() {} }, camera, scene);
          program = renderer.properties.get(material).currentProgram;
          // Return to the current program before the next frame.
          material.needsUpdate = true;
          if (unbuilt(object, program, drawn, direct ? undefined : otherWays)) break;
          finish(object);
          program = undefined;
        }
      });
      if (!program) continue;
      if (direct) drawn.add(kindOf(program, object.material, object.geometry));
      // A tile can leave while its programs link.
      const alive = () => renderer.info.programs.includes(program);
      renderer.hold?.();
      await driverIdle(renderer, alive, () => program.isReady());
      await programReady(renderer, program);
      if (!alive() || !object.material || !object.geometry) {
        finish(object);
        continue;
      }
      let more = 0;
      const draw = () => alive() && object.material && submit(() => {
        object.material.needsUpdate = true;
        if (direct) drawOne(renderer, object, camera, target);
        else more = drawAhead(renderer, object, program, camera, [[target, drawn]], otherWays, 1);
        object.material.needsUpdate = true;
      });
      // One pipeline at a time. Another light may be on its way as well, so look
      // once more just before.
      do {
        more = 0;
        do await turn(quiet); while (!(renderer.settled?.() ?? true));
        await (direct ? unseen(draw) : draw());
        renderer.hold?.();
        await driverIdle(renderer, alive);
      } while (more);
      finish(object);
    }
  } finally {
    target?.dispose();
  }
}
