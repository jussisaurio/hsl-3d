// Things a mirror draws although nobody can make them out in it. Water
// mirrors every shadow caster, also those far inland, and shop windows
// mirror the street at a third of its resolution.
const waters = new Set(), windows = new Set(), hidden = [];
function skip(list, mesh) {
  list.add(mesh);
  mesh.geometry.addEventListener("dispose", () => list.delete(mesh));
}
export const skipInWater = (mesh) => skip(waters, mesh);
export const skipInWindows = (mesh) => skip(windows, mesh);
function without(list, draw) {
  for (const mesh of list) if (mesh.visible) {
    mesh.visible = false;
    hidden.push(mesh);
  }
  try { draw(); } finally {
    while (hidden.length) hidden.pop().visible = true;
  }
}
export const drawWater = (draw) => without(waters, draw);
export const drawWindow = (draw) => without(windows, draw);
