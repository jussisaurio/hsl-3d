// Both kinds of window tile use eight floats per instance. Group bytes by
// significance and difference adjacent records modulo 256 before gzip.
// Unlike coordinates rounded to fixed-point this preserves every float bit.
const stride = 32;
const header = [87, 73, 78, 1]; // WIN v1. Raw pages have no remainder.

export function packWindows(source) {
  if (source.length % stride) throw Error("Incomplete window record");
  const result = new Uint8Array(source.length + header.length);
  result.set(header);
  let cursor = header.length;
  for (let lane = 0; lane < stride; lane++) {
    let last = 0;
    for (let i = lane; i < source.length; i += stride) {
      result[cursor++] = source[i] - last;
      last = source[i];
    }
  }
  return result;
}

export function readWindows(buffer) {
  if (!(buffer.byteLength % stride)) return new Float32Array(buffer);
  const bytes = new Uint8Array(buffer);
  if (
    bytes.length % stride !== header.length ||
    header.some((v, i) => bytes[i] !== v)
  )
    throw Error("Invalid window tile");
  const result = new Uint8Array(bytes.length - header.length);
  let cursor = header.length;
  for (let lane = 0; lane < stride; lane++) {
    let value = 0;
    for (let i = lane; i < result.length; i += stride)
      result[i] = value += bytes[cursor++];
  }
  return new Float32Array(result.buffer);
}
