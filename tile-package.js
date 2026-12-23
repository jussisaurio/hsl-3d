// Pages tiles contain JSON props, a six-byte tree register and the positions
// of park trees, followed by compiled vector layers. Keep all views on the same decompressed buffer.
export function unpackTile(bytes) {
  const view = new DataView(bytes);
  const propsSize = view.getUint32(0, true);
  const treeSize = view.getUint32(4, true);
  const count = view.getUint32(8, true);
  const start = 12 + propsSize, spots = start + treeSize;
  if (treeSize % 6 || spots + 2 * count >= bytes.byteLength)
    throw Error("Invalid tile package");
  const props = JSON.parse(
    new TextDecoder().decode(new Uint8Array(bytes, 12, propsSize)),
  );
  const planes = new Uint8Array(bytes, spots, 2 * count);
  props.grove = Array.from({ length: count }, (_, i) => planes[i] + 256 * planes[count + i]);
  return {
    props,
    trees: treeSize ? new DataView(bytes, start, treeSize) : undefined,
    vector: new Uint8Array(bytes, spots + 2 * count),
  };
}
