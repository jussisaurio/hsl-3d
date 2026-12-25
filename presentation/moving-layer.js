import { WebGLRenderTarget } from "three";
import { drawOne, flatKinds as built, kindOf } from "./pipelines.js";
import { warmup } from "./warmup-state.js";

// High over the city a moving map keeps the scenery and draws only what moves,
// into an image without multisampling. The driver needs a second pipeline for
// every kind of thing in it, a third of a second together. So this way of
// drawing waits until they are built: behind the title, see first-minute.js, or
// while the map rests.
const wanted = new Map();
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function visit(object, scenery, see) {
  if (object === scenery || !object.visible) return;
  if (object.material?.isMaterial && object.geometry && object.count !== 0) see(object);
  for (const child of object.children) visit(child, scenery, see);
}
// Whether all that moves in the picture can be drawn at once.
export function movingLayerReady(renderer, scene, scenery) {
  let ready = true;
  visit(scene, scenery, (object) => {
    const program = renderer.properties.get(object.material).currentProgram;
    // Without a program it stays out of any picture for now.
    if (!program) return;
    const kind = kindOf(program, object.material, object.geometry);
    if (built.has(kind)) return;
    ready = false;
    wanted.set(kind, object);
  });
  return ready;
}

export async function prepareMovingLayer({ renderer, scene, scenery, camera, quiet, wanting = () => true }) {
  const target = new WebGLRenderTarget(4, 4);
  for (;;) {
    await pause(wanted.size ? 60 : 1000);
    if (!warmup.complete || !quiet() || !wanting()) continue;
    if (!wanted.size) movingLayerReady(renderer, scene, scenery);
    if (!wanted.size || !renderer.settled()) continue;
    const [kind, object] = wanted.entries().next().value;
    wanted.delete(kind);
    const program = object.parent && renderer.properties.get(object.material).currentProgram;
    if (!program || !program.isReady() || kindOf(program, object.material, object.geometry) !== kind) continue;
    drawOne(renderer, object, camera, target);
    renderer.hold();
    built.add(kind);
  }
}
