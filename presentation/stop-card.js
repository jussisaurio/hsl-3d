// Canvas coordinates run down from the top. One RGBA word per texel.
// The two crops are inset to avoid bleeding between artwork at lower mips.
export function compileCard({ width, height, headerEnd, displayStart }) {
  const pixels = width * height;
  const bits = Math.ceil(Math.log2(pixels));
  if (
    ![width, height, headerEnd, displayStart].every(Number.isSafeInteger) ||
    !(
      width > 0 &&
      0 < headerEnd &&
      headerEnd < displayStart &&
      displayStart < height &&
      bits < 32
    )
  )
    throw new RangeError("Invalid stop card dimensions");
  const bands = [0, headerEnd * width, displayStart * width, pixels];
  const backgrounds = bands.length - 1;
  const mask = 2 ** bits - 1;
  const limit = 2 ** (32 - bits);
  const bytes = pixels * Uint32Array.BYTES_PER_ELEMENT;
  function words(data) {
    if (data.byteLength !== bytes)
      throw new RangeError("Invalid stop card size");
    return new Uint32Array(data.buffer, data.byteOffset, pixels);
  }
  function scratch() {
    return new Uint32Array(backgrounds + pixels);
  }
  // Each band starts with its background color. Exceptions share a palette
  // across all layers in the worker job.
  function pack(data, colors, buffer) {
    const source = words(data);
    let count = backgrounds;
    for (let b = 0; b < backgrounds; b++) {
      const background = (buffer[b] = source[bands[b]]);
      for (let i = bands[b]; i < bands[b + 1]; i++) {
        const color = source[i];
        if (color === background) continue;
        let key = colors.get(color);
        if (key === undefined) {
          key = colors.size;
          if (key >= limit) throw Error("Stop label palette overflow");
          colors.set(color, key);
        }
        buffer[count++] = (key << bits) | i;
      }
    }
    return buffer.slice(0, count);
  }
  function restore(target, start, layer, palette) {
    for (let b = 0; b < backgrounds; b++)
      target.fill(layer[b], start + bands[b], start + bands[b + 1]);
    for (let i = backgrounds; i < layer.length; i++) {
      const pixel = layer[i];
      target[start + (pixel & mask)] = palette[pixel >>> bits];
    }
  }
  // UVs in the shader are measured from the bottom. Express vertical
  // margins as fractions of the card, independent of the band boundary.
  function crop(top, bottom) {
    return {
      firstRow: Math.ceil(top * height),
      endRow: Math.floor(bottom * height),
      origin: "vec2(0.02," + (1 - bottom).toFixed(6) + ")",
      scale: "vec2(0.96," + (bottom - top).toFixed(6) + ")",
    };
  }
  const split = displayStart / height;
  if (split <= 0.05 || split >= 0.89)
    throw new RangeError("Empty stop card crop");
  return {
    width,
    height,
    headerEnd,
    displayStart,
    pixels,
    bytes,
    words,
    scratch,
    pack,
    restore,
    plate: crop(0.02, split - 0.03),
    display: crop(split + 0.05, 0.94),
  };
}
export const stopCard = compileCard({
  width: 128,
  height: 128,
  headerEnd: 21,
  displayStart: 64,
});
