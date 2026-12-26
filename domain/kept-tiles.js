// Which blocks stay on the card while the flat map covers the streets. Whoever comes back
// wants the nearest ones first, and those take longest to build again.
// `weight` is an entry's bytes on the card. Returns the block to let go next, if any.
export function farthestBeyond(entries, place, room, size, weight) {
  const range = ({ x, y }) => Math.hypot((x + 0.5) * size - place.x, (y + 0.5) * size - place.z);
  const near = [...entries].map((entry) => [range(entry), entry]).sort(([a], [b]) => a - b);
  let held = 0, last;
  for (const [i, [, entry]] of near.entries()) {
    held += weight(entry);
    // The one that somebody stands on stays in any case.
    if (i && held > room) last = entry;
  }
  return last;
}

// About what a packet of tile.worker.js takes on the card. Pictures come with their
// smaller sizes, a third more. Names that are not here stay in the page. Trees, posts and
// the like are made from the packet later and take as much again: five blocks of the centre
// gave back 110 MB, and this sum said 57.
const madeLater = 2;
const shapes = ["horizon", "xyz", "wall", "normals", "buildingIndex", "frames", "road", "roadIndex", "wires", "grove"];
export function cardBytes(data) {
  const picture = (image) => (image ? (4 / 3) * 4 * image.width * image.height : 0);
  let bytes = picture(data.bitmap) + picture(data.sun) + (data.signs?.data?.byteLength ?? 0);
  for (const name of shapes) bytes += data[name]?.byteLength ?? 0;
  for (const part of data.parts ?? [])
    for (const value of Object.values(part)) if (ArrayBuffer.isView(value)) bytes += value.byteLength;
  return bytes * madeLater;
}
