// Water mirrors every shadow caster, also those far inland that nobody can
// make out in it. Leave these out of the capture.
const inland = new Set(), thin = new Set(), hidden = [];
export function skipInWater(mesh) {
  keep(inland, mesh);
}
// Instanced meshes may share a geometry that outlives them. They say so
// themselves when they go.
function keep(set, mesh) {
  const owners = [mesh, mesh.geometry];
  const forget = () => {
    set.delete(mesh);
    for (const owner of owners) owner.removeEventListener("dispose", forget);
  };
  set.add(mesh);
  for (const owner of owners) owner.addEventListener("dispose", forget);
}
// Posts, signs and benches are a pixel or two wide in a window pane.
export function skipInMirrors(mesh) {
  skipInWater(mesh);
  keep(thin, mesh);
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
