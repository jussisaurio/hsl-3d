import { Mesh, ShaderMaterial } from "three";
import { cityCompileTarget } from "./optics.js";

// Keep the general material's source and defines intact. Close-up photo
// pages inherit both. Three includes the compile hook in its program key.
function aerial(shader) {
  shader.fragmentShader = "#define AERIAL_ATLAS\n" + shader.fragmentShader;
}

export function prepareAtlas(entry, renderer, camera) {
  if (entry.compact || entry.atlasPending || !entry.city.length || !globalThis.requestIdleCallback ||
      camera.position.y < 627 || !renderer?.extensions?.has("KHR_parallel_shader_compile")) return;
  entry.atlasPending = true;
  const source = entry.city[0];
  let disposed = false, warm;
  source.material.addEventListener("dispose", () => {
    disposed = true;
    warm?.dispose();
    warm = null;
  });
  requestIdleCallback(() => {
    if (disposed || renderer.getRenderTarget()) return;
    const { defines, uniforms, vertexShader, fragmentShader, side } = source.material;
    warm = new ShaderMaterial({ defines, uniforms, vertexShader, fragmentShader, side });
    warm.onBeforeCompile = aerial;
    const target = cityCompileTarget(renderer, entry.quality);
    try {
      if (target) renderer.setRenderTarget(target);
      renderer.compileAsync(new Mesh(source.geometry, warm), camera).then(() => {
        if (disposed) return;
        // Every sheet in a tile shares its program but has its own bounds.
        // Recheck the drawing camera, including reflections and camera cuts.
        for (const { material } of entry.city) {
          const general = material.onBeforeCompile;
          const threshold = material.uniforms.roofLimit.value + 627;
          material.onBeforeRender = (_, scene, view) => {
            const hook = view.matrixWorld.elements[13] > threshold ? aerial : general;
            if (material.onBeforeCompile !== hook) {
              material.onBeforeCompile = hook;
              material.needsUpdate = true;
            }
          };
        }
      }).catch(() => {
        warm?.dispose();
        warm = null;
      });
    } catch (error) {
      // A context loss or synchronous compile failure must leave the
      // normal survey program usable after the context is restored.
      warm.dispose();
      warm = null;
      console.warn("Aerial shader unavailable", error);
    } finally {
      if (target) {
        renderer.setRenderTarget(null);
        target.dispose();
      }
    }
  });
}
