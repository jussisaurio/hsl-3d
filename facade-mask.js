// Preserve RGB even under non-emissive texels. Ordinary RGBA images lose
// their colour under zero alpha during browser premultiplication.
export function facadeMask(ctx, image) {
  const { width, height } = image;
  ctx.drawImage(image, 0, 0);
  const { data } = ctx.getImageData(0, 0, width, height);
  for (let i = 0; i < data.length; i += 4) {
    const red = data[i], blue = data[i + 2];
    const warmth = Math.min(1, Math.max(0, (red - blue - 20) / 61));
    data[i + 3] = warmth * Math.max(0, red - 157) * 2.6;
  }
  return { data: new Uint8Array(data.buffer), width, height };
}
