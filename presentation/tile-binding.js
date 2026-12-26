import { WebGLRenderTarget } from "three";
import { cityCompileTarget } from "../optics.js";
import { stageDraw } from "../stage-draw.js";

// Keep the opening mesh until all the incoming tile's pieces are ready.
// Link the exact production materials between texture uploads, for the kind of
// target that the city is drawn into. Only a device without a smooth scene draws
// to the canvas. A pipeline serves only targets with as many samples.
let pendingTile;
export function bindLater(entry, renderer, meshes) {
  pendingTile = entry;
  entry.staging = cityCompileTarget(renderer);
  entry.linear = !!entry.staging;
  if (entry.staging) entry.staging.samples = renderer.sceneSamples || 0;
  entry.bindings = meshes;
}
export function bindTile(renderer,camera,betweenFrames = false) {
  if (!pendingTile || renderer.getRenderTarget()) return;
  const { bindings } = pendingTile;
  const start = performance.now(), room = pendingTile.first ? 12 : 2;
  // A single shader still linking must not hold up unrelated ready meshes.
  // Inspect each candidate at most once in this frame.
  for (let remaining = bindings.length; remaining > 0; remaining--) {
    const mesh = bindings.shift();
    const program = renderer.properties.get(mesh.material).currentProgram;
    if (program && !(program.isReady() && program.getUniforms())) {
      bindings.push(mesh);
      if (performance.now() - start > room) break;
      continue;
    }
    if (betweenFrames || pendingTile.linear) {
      // The visible canvas must remain untouched until the next real draw.
      const target = pendingTile.staging ??= new WebGLRenderTarget(1,1);
      renderer.setRenderTarget(target);
      try {
        stageDraw(renderer,camera,mesh,target);
      } finally {
        renderer.setRenderTarget(null);
      }
    } else stageDraw(renderer,camera,mesh);
    if (performance.now() - start > room) break;
  }
}
// Hidden meshes that are about to be shown, sent to the card in one go. Tells whether it
// could. Their programs are linked, or the first picture with them would wait.
export function sendAhead(renderer, camera, meshes) {
  if (renderer.getRenderTarget()) return false;
  const target = cityCompileTarget(renderer) ?? new WebGLRenderTarget(1, 1);
  if (renderer.sceneSamples) target.samples = renderer.sceneSamples;
  renderer.setRenderTarget(target);
  try {
    for (const mesh of meshes) {
      const { visible } = mesh;
      mesh.visible = true;
      try { stageDraw(renderer, camera, mesh, target); } finally { mesh.visible = visible; }
    }
  } finally {
    renderer.setRenderTarget(null);
    target.dispose();
  }
  return true;
}
export function stopBinding(entry) {
  if (pendingTile === entry) pendingTile = undefined;
  try {
    entry.staging?.dispose();
  } finally {
    entry.staging = entry.bindings = undefined;
  }
}
