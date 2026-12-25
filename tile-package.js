// Lists of whole numbers that travel as bytes, and how many belong together. They
// lie sorted by lane: first every x, then every z.
export const numberLists = [["grove", 1], ["lamps", 3], ["masts", 4]];
export function byLane(count, lanes, visit) {
  for (let lane = 0, to = 0; lane < lanes; lane++) for (let i = lane; i < count; i += lanes) visit(i, to++);
}
// Pages tiles contain JSON props, a six-byte tree register and the positions
// of park trees and lamps, followed by compiled vector layers. Keep all views on the same decompressed buffer.
export function unpackTile(bytes) {
  const view = new DataView(bytes);
  const propsSize = view.getUint32(0, true);
  const treeSize = view.getUint32(4, true);
  const counts = numberLists.map((_, k) => view.getUint32(8 + 4 * k, true)), head = 8 + 4 * counts.length;
  const start = head + propsSize, spots = start + treeSize, end = spots + 2 * counts.reduce((a, b) => a + b);
  if (treeSize % 6 || end >= bytes.byteLength)
    throw Error("Invalid tile package");
  const props = JSON.parse(
    new TextDecoder().decode(new Uint8Array(bytes, head, propsSize)),
  );
  let at = spots;
  for (const [k, [name, lanes]] of numberLists.entries()) {
    const count = counts[k], planes = new Uint8Array(bytes, at, 2 * count), list = Array(count);
    byLane(count, lanes, (to, from) => { list[to] = ((planes[from] + 256 * planes[count + from]) << 16) >> 16; });
    // Only tiles with squares have masts.
    if (count || name !== "masts") props[name] = list;
    at += 2 * count;
  }
  return {
    props,
    trees: treeSize ? new DataView(bytes, start, treeSize) : undefined,
    vector: new Uint8Array(bytes, end),
  };
}
