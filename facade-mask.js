// The baked WebP reserves alpha 128 for opaque masonry and 255 for
// glazing. Keeping RGB under a nonzero alpha survives canvas decoding.
export function facadeMask(ctx, image) {
  const { width, height } = image;
  ctx.drawImage(image, 0, 0);
  const { data } = ctx.getImageData(0, 0, width, height);
  for (let i = 3; i < data.length; i += 4) data[i] = (data[i] - 128) * 2.008;
  return { data: new Uint8Array(data.buffer), width, height };
}
