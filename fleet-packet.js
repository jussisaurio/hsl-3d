import { mirrorRadius } from "./fleet-envelope.js";
import { coaches } from "./domain/coach.js";
import { meshSphere } from "./mesh-sphere.js";
import { indexVehicle } from "./fleet-buffers.js";
import { largeParts } from "./large-parts.js";
import { broadFirst } from "./broad-list.js";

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
    // Down the street its thin edges end first, see vehicles.js.
    const ends = role === "body" && kind === "shell" && mode !== "cars" ? broadFirst(geometry.attributes.position.array, index) : undefined;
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
    // The page lets the corners go, so whatever reads them happens here.
    const large = role === "body" && kind === "opening" ? largeParts(geometry.attributes, index) : undefined;
    if (large) transfer.push(large.buffer);
    parts[role] = {
      large,
      ends,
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
