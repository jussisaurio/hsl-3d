// Three's compile() leaves attribute uploads, uniform discovery and VAO
// creation until first use. Bind a detached leaf with zero triangles just
// before the normal canvas pass. Never clear or draw into the opening view.
function noop() {}
export function stageDraw(renderer, camera, mesh, target = null) {
  if (
    !mesh?.isMesh ||
    mesh.children.length ||
    !mesh.visible ||
    !mesh.layers.test(camera.layers) ||
    renderer.getRenderTarget() !== target
  )
    return;
  const { geometry, frustumCulled, onBeforeRender, onAfterRender } = mesh;
  const { start, count } = geometry.drawRange;
  const clear = renderer.autoClear;
  try {
    renderer.autoClear = false;
    mesh.frustumCulled = false;
    mesh.onBeforeRender = mesh.onAfterRender = noop;
    geometry.setDrawRange(0, 0);
    renderer.ahead = true;
    renderer.render(mesh, camera);
  } finally {
    renderer.ahead = false;
    geometry.setDrawRange(start, count);
    mesh.onBeforeRender = onBeforeRender;
    mesh.onAfterRender = onAfterRender;
    mesh.frustumCulled = frustumCulled;
    renderer.autoClear = clear;
  }
}
