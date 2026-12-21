import { mirrorRadius } from "./fleet-envelope.js";
import { coaches } from "./domain/coach.js";
import { meshSphere } from "./mesh-sphere.js";
import { indexVehicle } from "./fleet-buffers.js";

// One disposable geometry per role. Build optional clipping data after
// welding so the triangle ranges refer to the index actually transferred.
export function sendFleetParts(
  kind,
  mode,
  geometryByRole,
  { layout = null, clip } = {},
) {
  const transfer = [];
  const parts = {};
  for (const [role, geometry] of Object.entries(geometryByRole)) {
    const index = (geometry.index ?? indexVehicle(geometry).index).array;
    transfer.push(index.buffer);
    const attributes = {};
    for (const [name, { array, itemSize }] of Object.entries(
      geometry.attributes,
    )) {
      attributes[name] = { array, itemSize };
      transfer.push(array.buffer);
    }
    const boxes =
      role === "body" && clip ? clip(geometry.attributes, index) : null;
    if (boxes) transfer.push(boxes.buffer);
    parts[role] = {
      boxes,
      mirrorRadius:
        role === "body" || role === "glass"
          ? mirrorRadius(geometry.attributes, coaches[mode])
          : undefined,
      index,
      attributes,
      bounds: meshSphere(attributes.position.array, 3),
    };
  }
  self.postMessage({ kind, mode, parts, layout }, transfer);
}
