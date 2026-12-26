// Shapes that never change are only needed until the graphics card has them.
// Three.js would keep a second copy of each on the page for as long as they stand,
// more than 100 MB on a phone. A lost card is no reason to keep them: the page
// starts over then, see gpu/card.js.
//
// Only for a geometry that nobody reads, changes, or draws again after dispose().
// Counts, bounds and the type of the numbers stay. `watch.read` is for tools: it
// hears of whoever still looks at an array that is gone. A tool that has to read the
// arrays itself sets __HSL_KEEP_ARRAYS__ before the page starts.
export const watch = { read: null };

const holds = new WeakMap(), sent = new WeakMap();
const parts = ({ index, attributes }) => new Set([index, ...Object.values(attributes)].filter(Boolean).map((a) => a.isInterleavedBufferAttribute ? a.data : a));

function letGo(part) {
  if (globalThis.__HSL_KEEP_ARRAYS__) return;
  const { array } = part;
  // Enough zeros for one triangle. Who draws a disposed geometry once more to
  // link a program would get an error from an empty buffer.
  const few = new array.constructor(Math.min(array.length, 4 * Math.max(3, 3 * (part.stride ?? part.itemSize))));
  if (few.byteLength >= array.byteLength) return;
  part.array = few;
  if (watch.read) Object.defineProperty(part, "array", { get() { watch.read(part, few); return few; }, configurable: true });
}
function uploaded() {
  sent.set(this, this.version);
  if (!holds.get(this)) letGo(this);
}
// Lets the arrays go once the card has them. With `hold` they stay until the
// function that comes back is called, for shapes that somebody still has to read.
export function cardOnly(geometry, hold = false) {
  // Three.js would look for the bounds in the arrays.
  if (!geometry.boundingSphere) geometry.computeBoundingSphere();
  // And presentation/behind-houses.js, for small ones.
  if (!geometry.boundingBox && geometry.attributes.position?.count < 4000 && !geometry.isInstancedBufferGeometry) geometry.computeBoundingBox();
  return partsOnly(parts(geometry), hold);
}
// The same for some attributes of a shape whose others are shared or still change.
// The caller knows its bounds.
export function partsOnly(all, hold = false) {
  for (const part of all) {
    if (hold) holds.set(part, (holds.get(part) ?? 0) + 1);
    part.onUpload(uploaded);
  }
  return () => {
    if (!hold) return;
    hold = false;
    for (const part of all) {
      holds.set(part, holds.get(part) - 1);
      // Changed since the card got it: then the next picture sends it, and lets go.
      if (!holds.get(part) && sent.get(part) === part.version) letGo(part);
    }
  };
}

// The same for a picture. Only for one that nobody reads, changes, or shows again
// after dispose(): it would be blank then. Its size stays.
export function letPictureGo({ source }) {
  const { data } = source;
  if (!data || source.dataReady === false) return;
  const { width, height, depth } = data;
  source.data = { width, height, depth, data: null };
  source.dataReady = false;
  data.close?.();
  // Safari gives the memory of a canvas back late, unless it is made small.
  if (data.getContext) data.width = data.height = 0;
}
export function pictureOnly(texture) {
  texture.onUpdate = letPictureGo;
  return texture;
}
