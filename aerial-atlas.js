import { Mesh, ShaderMaterial, Vector3 } from "three";
import { cityCompileTarget } from "./optics.js";

// Keep the general material's source and defines intact. Close-up photo
// pages inherit both. Three includes the compile hook in its program key.
function aerial(shader) {
  shader.fragmentShader = "#define AERIAL_ATLAS\n" + shader.fragmentShader;
}

// The survey shader reads world-space positions directly. All close
// effects have faded by 625 m. Test the nearest point of the complete
// sheet, including roofs, instead of its centre or the map focus.
const eye = new Vector3();
function distant(box, view) {
  return box && box.distanceToPoint(eye.setFromMatrixPosition(view.matrixWorld)) > 627;
}
function hasDistantSheet(city, view) {
  for (const mesh of city)
    if (distant(mesh.geometry?.boundingBox, view)) return true;
  return false;
}

export function prepareAtlas(entry, renderer, camera, baseReady) {
  if ((entry.compact && !baseReady) || entry.atlasPending || !entry.city.length || !globalThis.requestIdleCallback ||
      !renderer?.extensions?.has("KHR_parallel_shader_compile")) return;
  if (camera.position.y < 627 && !hasDistantSheet(entry.city, camera)) return;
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
        for (const { material, geometry } of entry.city) {
          const general = material.onBeforeCompile;
          const threshold = material.uniforms.roofLimit.value + 627;
          material.onBeforeRender = (_, scene, view) => {
            const far = view.matrixWorld.elements[13] > threshold || distant(geometry?.boundingBox, view);
            const hook = far ? aerial : general;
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
