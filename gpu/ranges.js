// Safari checks every index a draw reads against the size of the vertex buffers, with a draw
// of its own over the whole range, and then remembers that range: first index and count
// (Buffer::canSkipDrawIndexedValidation in WebKit). The map picks other ranges with each
// movement of the camera, so while it was dragged its triangles went through the card twice.
//
// So a long range is cut into pieces that come back: blocks of a fixed size at fixed
// places, twice as long wherever two fit together. Only the two short ends are new.
const smallest = 3 << 9, largest = smallest << 7;

// ranges: [first, count, first, count ...] in indices of triangles. Draws exactly the same.
export function lasting(ranges) {
  const into = [];
  for (let i = 0; i < ranges.length; i += 2) {
    let from = ranges[i];
    const end = from + ranges[i + 1];
    // The start of a buffer to its end, as most things are drawn, is always the same range.
    // A cut has to fall between two triangles, and the blocks begin at multiples of three.
    if (from % 3 || end - from <= smallest * 2) { into.push(from, end - from); continue; }
    const edge = Math.ceil(from / smallest) * smallest;
    if (edge > from) { into.push(from, edge - from); from = edge; }
    while (end - from >= smallest) {
      let size = smallest;
      while (size < largest && from % (size * 2) === 0 && end - from >= size * 2) size *= 2;
      into.push(from, size);
      from += size;
    }
    if (end > from) into.push(from, end - from);
  }
  return into;
}
