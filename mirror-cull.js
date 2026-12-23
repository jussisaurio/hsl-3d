// Water mirrors every shadow caster, also those far inland that nobody can
// make out in it. Leave these out of the capture.
const inland = new Set(), hidden = [];
export function skipInWater(mesh) {
  inland.add(mesh);
  mesh.geometry.addEventListener("dispose", () => inland.delete(mesh));
}
export function drawWater(draw) {
  for (const mesh of inland) if (mesh.visible) {
    mesh.visible = false;
    hidden.push(mesh);
  }
  try { draw(); } finally {
    while (hidden.length) hidden.pop().visible = true;
  }
}
