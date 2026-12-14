import { WebGLRenderTarget } from "three";
import { navigating } from "./uploads.js";

export function primeHiddenMesh(renderer, scene, camera, object) {
  if (renderer.extensions.has("KHR_parallel_shader_compile"))
    renderer
      .compileAsync(object, camera, scene)
      .then(() => {
        // Compilation alone leaves buffer uploads and uniform binding for
        // the first real draw. Exercise them once without touching the map.
        window.requestIdleCallback?.(() => {
          if (
            !object.parent ||
            object.visible ||
            navigating() ||
            document.hidden
          )
            return;
          const previous = renderer.getRenderTarget();
          const target = new WebGLRenderTarget(1, 1);
          try {
            object.visible = true;
            renderer.setRenderTarget(target);
            renderer.render(object, camera);
          } finally {
            object.visible = false;
            renderer.setRenderTarget(previous);
            target.dispose();
          }
        });
      })
      .catch(() => {});
}
