import * as T from "three";
import { touchScreen } from "../device.js";
import { largeParts, small } from "../large-parts.js";
import { partsOnly } from "./card-only.js";

// From high above a phone draws vehicles without what is smaller than a pixel there:
// wheels, mirrors, lamps, couplings. The corners stay the same, only the list of
// triangles is shorter.
// `focal` is the pixels of a metre at a distance of one metre.
export const bodiesAreFar = (above, focal, touch = touchScreen) => touch && small * focal < above;

const plain = new WeakMap(), full = new WeakMap();
export function farBody(mesh, far) {
  const { geometry } = mesh;
  if (far === full.has(geometry)) return;
  if (!far) return void (mesh.geometry = full.get(geometry));
  if (!plain.has(geometry)) {
    const less = new T.BufferGeometry();
    for (const [name, attribute] of Object.entries(geometry.attributes)) less.setAttribute(name, attribute);
    less.setIndex(new T.BufferAttribute(geometry.userData.large ?? largeParts(geometry.attributes, geometry.index.array), 1));
    partsOnly([less.index]);
    delete geometry.userData.large;
    less.boundingSphere = geometry.boundingSphere;
    less.boundingBox = geometry.boundingBox;
    plain.set(geometry, less);
    full.set(less, geometry);
  }
  mesh.geometry = plain.get(geometry);
}
