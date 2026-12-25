// The picture of a canvas as bytes, the lowest row first. Safari copies an ImageBitmap to
// the graphics card in a call that waits until its graphics process has caught up, in the
// middle of a drag. Bytes go there without waiting. The canvas has to be one that is read
// often, so that it lies in memory.
export function pixelsOf(context, width, height = width) {
  const picture = context.getImageData(0, 0, width, height), { data } = picture, row = width * 4, kept = new Uint8ClampedArray(row);
  for (let top = 0, low = (height - 1) * row; top < low; top += row, low -= row) {
    kept.set(data.subarray(top, top + row));
    data.copyWithin(top, low, low + row);
    data.set(kept, low);
  }
  return picture;
}
// The same for a file. Meant for a worker: the picture is there twice for a moment.
// `side` makes it that wide and high instead.
export async function decodedPixels(blob, side) {
  const image = await createImageBitmap(blob, { premultiplyAlpha: "none" }), width = side ?? image.width, height = side ?? image.height;
  const canvas = new OffscreenCanvas(width, height), context = canvas.getContext("2d", { willReadFrequently: true });
  context.imageSmoothingQuality = "high";
  context.drawImage(image, 0, 0, width, height);
  image.close();
  const pixels = pixelsOf(context, width, height);
  canvas.width = canvas.height = 0;
  return pixels;
}
