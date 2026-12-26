import { WebGLRenderTarget } from "three";
import { linkCity, otherWays } from "../optics.js";
import { drawOne } from "./pipelines.js";

// Links something new and also has its pipelines built. WebGPU builds one when a draw
// first asks for it, and leaves that draw out. For a cabin this was the first picture of a
// ride: the visitor sat in nothing for up to 0.3 s. So three corners of everything are
// drawn on a stamp, until none is left out. WebGL has no such gap and only links.
export async function linkWhole(renderer, root, camera, quality, scene, tries = 5) {
  await linkCity(renderer, root, camera, quality, scene);
  const context = renderer.getContext();
  if (!context.whole) return;
  const objects = [];
  root.traverse((object) => { if (object.material && object.geometry) objects.push(object); });
  await drawnWhole(context, () => {
    const target = new WebGLRenderTarget(4, 4, { samples: renderer.sceneSamples || 4 });
    try {
      for (const object of objects) {
        const draw = () => drawOne(renderer, object, camera, target);
        draw();
        otherWays(object.material, draw);
      }
    } finally {
      target.dispose();
    }
  }, tries);
}
// Whether at last nothing was left out.
export async function drawnWhole(context, draw, tries) {
  for (let i = 0; i < tries; i++) {
    const { skipped } = context;
    draw();
    if (context.skipped === skipped) return true;
    await context.whole();
  }
  return false;
}
