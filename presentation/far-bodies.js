import * as T from "three";
import { touchScreen } from "../device.js";
import { partsOnly } from "./card-only.js";

// From high above a phone draws vehicles without what is smaller than a pixel there:
// wheels, mirrors, lamps, couplings. The corners stay the same, only the list of
// triangles is shorter.
const small = 0.6;

// The triangles of all parts that are large enough. Parts are what hangs together.
export function largeParts({ position }, index) {
  const rows = new Map(), names = new Map(), chief = [];
  const name = (map, key, fresh) => { if (!map.has(key)) map.set(key, fresh()); return map.get(key); };
  const find = (i) => (chief[i] === i ? i : (chief[i] = find(chief[i])));
  const corner = Array.from({ length: position.count }, (_, i) => {
    // To the millimetre. Two numbers in a row, since three do not fit into one.
    const [x, y, z] = [position.getX(i), position.getY(i), position.getZ(i)].map((v) => Math.round(v * 1000) + 2 ** 19);
    const row = name(rows, x * 2 ** 20 + y, () => rows.size);
    return name(names, row * 2 ** 20 + z, () => chief.push(chief.length) - 1);
  });
  for (let i = 0; i < index.length; i += 3)
    for (const k of [1, 2]) chief[find(corner[index[i + k]])] = find(corner[index[i]]);
  const parts = new Map();
  for (const i of index) {
    const part = find(corner[i]), at = [position.getX(i), position.getY(i), position.getZ(i)];
    const box = parts.get(part) ?? parts.set(part, { low: [...at], high: [...at] }).get(part);
    at.forEach((v, e) => { box.low[e] = Math.min(box.low[e], v); box.high[e] = Math.max(box.high[e], v); });
  }
  const seen = ({ low, high }) => {
    const [, middle] = high.map((v, e) => v - low[e]).sort((a, b) => b - a);
    return middle >= small && high[1] > 1.2;
  };
  return index.filter((_, i) => seen(parts.get(find(corner[index[i - (i % 3)]]))));
}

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
