import { tileSize, halfTile } from "./domain/grid.js";
import { Box3, DynamicDrawUsage, Frustum, InstancedBufferAttribute, Matrix4, Vector3 } from "three";

const planes = new Frustum(), matrix = new Matrix4(), point = new Vector3();
const side = 6, size = tileSize / side;
// Avoid rearranging translucent crowns. Each tile retains the source used
// by reflections and shadows. Compact in source order only at cell changes.
export function groveView(source, origin, near, partial) {
  const cells = new Uint8Array(source.count), boxes = new Array(side * side);
  const transforms = source.instanceMatrix;
  for (let i = 0; i < source.count; i++) {
    point.fromArray(transforms.array, 16 * i + 12);
    const x = Math.max(0, Math.min(side - 1, Math.floor((point.x + halfTile) / size)));
    const z = Math.max(0, Math.min(side - 1, Math.floor((point.z + halfTile) / size)));
    const k = cells[i] = x + side * z;
    (boxes[k] ??= new Box3()).expandByPoint(point.add(origin));
  }
  // Match the tile's crown expansion, including wind and billboard rotation.
  for (const box of boxes) box?.expandByScalar(32);
  const selected = new Uint8Array(boxes.length);
  // Distant tiles cannot show branches. Borrow those idle buffers and
  // check their revision after camera cuts and secondary passes.
  partial.instanceMatrix = near.instanceMatrix;
  partial.instanceColor = near.instanceColor;
  let revision = -1;
  partial.boundingSphere = source.boundingSphere;
  partial.onBeforeRender = source.onBeforeRender;
  partial.visible = false;
  partial.count = 0;
  let version = -1;
  function refresh(attribute) {
    attribute.clearUpdateRanges();
    attribute.addUpdateRange(0, partial.count * attribute.itemSize);
    attribute.needsUpdate = true;
  }
  function independent(attribute) {
    return new InstancedBufferAttribute(
      new Float32Array(source.count * attribute.itemSize), attribute.itemSize,
    ).setUsage(DynamicDrawUsage);
  }
  function update(camera, branches = false) {
    planes.setFromProjectionMatrix(matrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    let changed = revision !== partial.instanceMatrix.version, all = true, any = false;
    for (let k = 0; k < boxes.length; k++) {
      const box = boxes[k];
      if (!box) continue;
      const visible = planes.intersectsBox(box) && box.distanceToPoint(camera.position) < 1601;
      if (visible) any = true;
      else all = false;
      if (selected[k] !== +visible) changed = true;
      selected[k] = +visible;
    }
    source.visible = all;
    partial.visible = any && !all;
    if (!partial.visible) return;
    // A tile can straddle both sides of the branch cutoff. Detach just
    // once, only when both passes need packed instances in the same frame.
    if (branches && partial.instanceMatrix === near.instanceMatrix) {
      partial.instanceMatrix = independent(transforms);
      partial.instanceColor = independent(source.instanceColor);
      changed = true;
    }
    if (!changed && version === source.instanceColor.version) return;
    version = source.instanceColor.version;
    let count = 0;
    for (let i = 0; i < cells.length; i++) {
      if (!selected[cells[i]]) continue;
      if (changed) partial.instanceMatrix.copyAt(count, transforms, i);
      partial.instanceColor.copyAt(count++, source.instanceColor, i);
    }
    partial.count = count;
    if (changed) refresh(partial.instanceMatrix);
    revision = partial.instanceMatrix.version;
    refresh(partial.instanceColor);
  }
  return { partial, update };
}
