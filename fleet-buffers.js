import { BufferAttribute, BufferGeometry, Sphere, Vector3 } from "three";
import { cardOnly } from "./presentation/card-only.js";

// Keep triangle order (including the provoking vertex for flat varyings).
// Weld only bit-identical records, including UV islands, normals and finish.
// Run after baking the train light charts, which need unindexed triangles.
export function indexVehicle(geometry) {
  const count = geometry.attributes.position.count;
  const indices = new Uint32Array(count);
  const slots = new Uint32Array(2 ** Math.ceil(Math.log2(count * 2)));
  const mask = slots.length - 1;
  const streams = Object.values(geometry.attributes).map((attribute) => {
    const { array, itemSize } = attribute;
    return {
      attribute,
      size: itemSize,
      words: new Uint32Array(array.buffer, array.byteOffset, array.length),
    };
  });
  let unique = 0;
  for (let i = 0; i < count; i++) {
    let hash = 2166136261;
    for (const { words, size } of streams)
      for (let j = 0; j < size; j++)
        hash = Math.imul(hash ^ words[i * size + j], 16777619);
    let slot = (hash ^ (hash >>> 16)) & mask;
    probe: while (slots[slot]) {
      const candidate = slots[slot] - 1;
      for (const { words, size } of streams)
        for (let j = 0; j < size; j++)
          if (words[i * size + j] !== words[candidate * size + j]) {
            slot = (slot + 1) & mask;
            continue probe;
          }
      break;
    }
    if (!slots[slot]) {
      // The write cursor never passes unread input. Compact in place to
      // keep peak worker memory bounded for the long Sm5 carriage.
      if (i !== unique)
        for (const { words, size } of streams)
          for (let j = 0; j < size; j++)
            words[unique * size + j] = words[i * size + j];
      slots[slot] = ++unique;
    }
    indices[i] = slots[slot] - 1;
  }
  for (const { attribute, size } of streams) {
    attribute.array = attribute.array.slice(0, unique * size);
    attribute.count = unique;
  }
  if (geometry.index) {
    // The articulated pedestrian already shares vertices within each
    // ring. Remap its original triangle stream through the weld table.
    const source = geometry.index.array;
    for (let i = 0; i < source.length; i++) source[i] = indices[source[i]];
    return geometry;
  }
  // WebGL2 reserves the all-ones value for primitive restart.
  geometry.setIndex(new BufferAttribute(
    unique <= 65535 ? new Uint16Array(indices) : indices, 1,
  ));
  return geometry;
}

export function unpackVehicle({ index, attributes, bounds, large, ends }) {
  const geometry = new BufferGeometry();
  // Three sorts even empty instanced batches by sphere centre. Avoid a
  // main-thread position scan when an interior first finishes linking.
  geometry.boundingSphere = new Sphere();
  geometry.boundingSphere.center.fromArray(bounds);
  geometry.boundingSphere.radius = bounds[3];
  geometry.setIndex(new BufferAttribute(index, 1));
  for (const [name, { array, itemSize }] of Object.entries(attributes))
    geometry.setAttribute(name, new BufferAttribute(array, itemSize));
  // See presentation/far-bodies.js.
  if (large) geometry.userData.large = large;
  if (ends) geometry.userData.ends = ends;
  cardOnly(geometry);
  return geometry;
}

// Fleet transforms count from a corner near the eye. The graphics card works in
// 32 bits, and thirty kilometres out those are millimetres apart.
const corner = new Vector3();
export const nearCorner = ({ x, z }) => corner.set(Math.round(x / 64) * 64, 0, Math.round(z / 64) * 64);

// All active instances are rewritten contiguously every frame. Replace
// any pending range from a skipped draw instead of growing the list.
export function uploadInstances(attribute, count) {
  attribute.clearUpdateRanges();
  attribute.addUpdateRange(0, count * attribute.itemSize);
  attribute.needsUpdate = true;
}

const bounds = new Sphere();
function reflectedCount(mesh, view) {
  const { offsets, grades } = mesh.geometry.attributes;
  const matrices = mesh.instanceMatrix.array;
  for (let i = mesh.count - 1; i >= 0; i--) {
    bounds.center.fromArray(matrices, i * 16 + 12);
    if (mesh.scale.x < 0) bounds.center.x *= -1;
    bounds.center.add(mesh.position);
    bounds.radius = mesh.userData.mirrorRadius;
    if (offsets) {
      // The train shader linearly interpolates its five bogie offsets.
      // Bound the entire curve by its largest lateral and vertical shifts.
      let shift = 0;
      for (let k = i * 4; k < i * 4 + 4; k++)
        shift = Math.max(shift, Math.abs(offsets.array[k]) + Math.abs(grades.array[k]));
      bounds.radius += shift;
    }
    if (view.intersectsSphere(bounds)) return i + 1;
  }
  return 0;
}

// A prefix uses the existing uploads, preserving order and shared glass.
// Restore before drawing the primary camera, even if the mirror throws.
export function mirrorFleet(batches, view) {
  for (const mesh of batches.values()) {
    if (view) {
      if (!mesh.count) continue;
      mesh.userData.forwardCount = mesh.count;
      mesh.count = reflectedCount(mesh, view);
    } else {
      if (!mesh.userData.forwardCount) continue;
      mesh.count = mesh.userData.forwardCount;
      mesh.userData.forwardCount = 0;
    }
    mesh.visible = mesh.count > 0;
    if (mesh.glazing) {
      mesh.glazing.count = mesh.count;
      mesh.glazing.visible = mesh.visible;
    }
  }
}
