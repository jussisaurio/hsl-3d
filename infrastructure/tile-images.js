// The picture of a canvas as bytes, the lowest row first. Safari copies an ImageBitmap to
// the graphics card in a call that waits until its graphics process has caught up, in the
// middle of a drag. Bytes go there without waiting. The canvas has to be one that is read
// often, so that it lies in memory.
export function pixelsOf(context, side) {
  const picture = context.getImageData(0, 0, side, side), { data } = picture, row = side * 4, kept = new Uint8ClampedArray(row);
  for (let top = 0, low = (side - 1) * row; top < low; top += row, low -= row) {
    kept.set(data.subarray(top, top + row));
    data.copyWithin(top, low, low + row);
    data.set(kept, low);
  }
  return picture;
}
