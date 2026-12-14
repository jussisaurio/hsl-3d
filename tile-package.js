// Pages tiles contain JSON props and a six-byte tree register followed by
// unchanged vector layers. Keep all views on the same decompressed buffer.
export function unpackTile(bytes) {
  const view = new DataView(bytes);
  const propsSize = view.getUint32(0, true);
  const treeSize = view.getUint32(4, true);
  const start = 8 + propsSize;
  if (treeSize % 6 || start + treeSize >= bytes.byteLength)
    throw Error("Invalid tile package");
  const props = JSON.parse(
    new TextDecoder().decode(new Uint8Array(bytes, 8, propsSize)),
  );
  return {
    props,
    trees: treeSize ? new DataView(bytes, start, treeSize) : undefined,
    vector: new Uint8Array(bytes, start + treeSize),
  };
}
