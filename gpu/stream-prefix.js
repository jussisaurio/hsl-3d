// Opt in only streams that replace the entire live prefix on every edit.
// Three uses updateRanges for subsequent writes but ignores them when
// allocating a buffer. A brand new GPU buffer needs no copy of unused space.
const streams = new WeakMap();
export function prefixStream(attribute) {
  streams.set(attribute.array, attribute.updateRanges);
}

export function initialBytes(data) {
  const ranges = streams.get(data);
  if (ranges?.length === 1 && ranges[0].start === 0)
    return ranges[0].count * data.BYTES_PER_ELEMENT;
  return data.byteLength;
}
