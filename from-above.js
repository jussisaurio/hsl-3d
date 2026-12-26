import { surveyBounds } from "./survey-bounds.js";
import { tileFetch } from "./early-tile.js";

// public/from-above.bin: the number of sheets, then four numbers for each (the two of
// the tile, the one of the sheet, its faces), then a bit for each face that a phone
// draws from high above. bake-from-above.js writes it and says which those are.
export function packFaces(lists) {
  const bytes = lists.map(({ on }) => Math.ceil(on.length / 8)), head = 4 + 16 * lists.length, out = new Uint8Array(head + bytes.reduce((a, b) => a + b, 0)), numbers = new Uint32Array(out.buffer, 0, head / 4);
  numbers[0] = lists.length;
  let at = head;
  lists.forEach(({ name, on }, i) => {
    numbers.set([...name.split("-").map(Number), on.length], 1 + 4 * i);
    on.forEach((v, k) => { out[at + (k >> 3)] |= v << (k & 7); });
    at += bytes[i];
  });
  return out;
}
// One number for each face of a sheet, or nothing if the file belongs to another survey.
export function facesOf(file, name, faces) {
  const count = new Uint32Array(file, 0, 1)[0], numbers = new Uint32Array(file, 4, 4 * count), bits = new Uint8Array(file);
  for (let i = 0, at = 4 + 16 * count; i < count; at += Math.ceil(numbers[4 * i + 3] / 8), i++) {
    if (numbers.subarray(4 * i, 4 * i + 3).join("-") !== name) continue;
    return numbers[4 * i + 3] === faces ? Uint8Array.from({ length: faces }, (_, k) => bits[at + (k >> 3)] >> (k & 7) & 1) : undefined;
  }
}
let file;
export const loadFaces = () => file ??= tileFetch("/from-above.bin").then((r) => { if (!r.ok) throw Error("HTTP " + r.status); return r.arrayBuffer(); })
  .catch((error) => { file = undefined; console.warn("Every wall is drawn from above", error); });

// A second index for a sheet whose `above` tells the faces, over the same corners.
// They have five numbers each, or three once first-corners.js has shared them.
export function indexAbove({ indices, vertices, wall, above }) {
  const out = new indices.constructor(indices.length);
  let n = 0;
  for (let t = 0; t < above.length; t++) if (above[t]) for (let k = 0; k < 3; k++) out[n++] = indices[t * 3 + k];
  const index = out.slice(0, n);
  return { index, boxes: surveyBounds(vertices, vertices.length / wall.length, index) };
}
