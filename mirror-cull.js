// Water mirrors every shadow caster, also those far inland that nobody can
// make out in it. Leave these out of the capture.
const inland = new Set(), thin = new Set(), hidden = [];
export function skipInWater(mesh) {
  inland.add(mesh);
  mesh.geometry.addEventListener("dispose", () => inland.delete(mesh));
}
// Posts, signs and benches are a pixel or two wide in a window pane.
export function skipInMirrors(mesh) {
  skipInWater(mesh);
  thin.add(mesh);
  mesh.geometry.addEventListener("dispose", () => thin.delete(mesh));
}
export const drawWater = (draw) => without(inland, draw);
export const drawPanes = (draw) => without(thin, draw);
function without(meshes, draw) {
  for (const mesh of meshes) if (mesh.visible) {
    mesh.visible = false;
    hidden.push(mesh);
  }
  try { draw(); } finally {
    while (hidden.length) hidden.pop().visible = true;
  }
}
