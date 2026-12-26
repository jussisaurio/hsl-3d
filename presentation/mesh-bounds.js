import { Box3 } from "three";

const box = new Box3(), part = new Box3();
// Three leaves an object out when its sphere is out of view, so the sphere is
// known to hold all of it. Positions alone may not: shaders move them.
// In the space of the object. The box is used again by the next call.
export function meshBounds(mesh) {
  if (mesh.isInstancedMesh) {
    if (!mesh.boundingSphere) mesh.computeBoundingSphere();
    return mesh.boundingSphere.getBoundingBox(box);
  }
  const { geometry } = mesh;
  if (!geometry.boundingSphere) geometry.computeBoundingSphere();
  geometry.boundingSphere.getBoundingBox(box);
  // A large one without a box is not worth a pause of the picture.
  const { position } = geometry.attributes;
  if (!geometry.isInstancedBufferGeometry && position && (geometry.boundingBox || position.count < 4000)) {
    if (!geometry.boundingBox) geometry.computeBoundingBox();
    part.copy(geometry.boundingBox).expandByScalar(1);
    if (!part.isEmpty()) box.intersect(part);
  }
  return box;
}
// Where the solid things of a tile stand, those that cast into the map of the sun. The
// boxes of its clusters of triangles say it closer than the sphere of a sheet.
const casters = 1 << 1;
export function castersOf(root, into = new Box3()) {
  root?.traverse((mesh) => {
    if (!mesh.isMesh || !(mesh.layers.mask & casters)) return;
    mesh.updateWorldMatrix(true, false); // one that was just added has not been drawn yet
    const boxes = mesh.clusters?.boxes;
    if (boxes?.length) {
      box.makeEmpty();
      for (let i = 0; i < boxes.length; i += 6) {
        box.min.set(Math.min(box.min.x, boxes[i]), Math.min(box.min.y, boxes[i + 1]), Math.min(box.min.z, boxes[i + 2]));
        box.max.set(Math.max(box.max.x, boxes[i + 3]), Math.max(box.max.y, boxes[i + 4]), Math.max(box.max.z, boxes[i + 5]));
      }
    } else meshBounds(mesh);
    if (!box.isEmpty()) into.union(box.applyMatrix4(mesh.matrixWorld));
  });
  return into;
}
