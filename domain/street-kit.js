// Street furniture between the stops: benches, bins, racks, planters and
// signs. The baker and the renderer share the footprints and record format.
// Local metres: +X follows the kerb, +Z points away from the carriageway.
export const kit = Object.freeze({
  bench: 0,
  bin: 1,
  rack: 2,
  bollard: 3,
  planter: 4,
  column: 5,
  nameplate: 6,
  cabinet: 7,
  terrace: 8,
  // Only on station platforms, never in the file.
  case: 9,
  screen: 10,
  // Only in the yards of the suburbs (domain/yards.js).
  carpet: 11,
  line: 12,
  sandpit: 13,
  swing: 14,
  slide: 15,
  climber: 16,
  spring: 17,
  bins: 18,
  table: 19,
  shed: 20,
  trampoline: 21,
  flagpole: 22,
  hedge: 23,
  boulder: 24,
  recycling: 25,
  grill: 26,
  porch: 27,
});
// Half extents of the occupied ground, in kit order.
export const footprints = Object.freeze([
  [0.95, 0.34],
  [0.26, 0.26],
  [1.15, 0.92],
  [0.09, 0.09],
  [0.8, 0.36],
  [0.72, 0.72],
  [0.07, 0.07],
  [0.55, 0.24],
  [1.25, 1.25],
  [0.62, 0.1],
  [1.3, 0.62],
  [1.5, 0.35],
  [2.1, 0.6],
  [1.25, 1.25],
  [2, 1.5],
  [0.45, 1.9],
  [1.15, 1.15],
  [0.5, 0.25],
  [2, 1.05],
  [0.95, 0.85],
  [1.35, 1.05],
  [1.6, 1.6],
  [0.16, 0.16],
  [1, 0.36],
  [0.85, 0.65],
  [2.3, 0.65],
  [0.4, 0.4],
  [0.85, 0.6],
]);
// What a walker cannot step through. People duck under the parasol and walk
// between the legs of a sign, but not through the table and its chairs.
export const solids = Object.freeze(footprints.map((half, kind) =>
  kind === kit.terrace ? [0.92, 0.92] : kind === kit.porch ? [0, 0] : half));
// Free walking width in metres that every piece must leave beside it.
export const passage = 1.5;
// Tile-local position in 1/50 m, a full turn in 256 steps, the kind, and a
// variant. Name plates use the variant as an index into the street names.
// Fields are stored in planes, sorted by X, so the file compresses well.
const unit = 50,
  turn = 256;
const planes = [Uint16Array, Uint16Array, Uint16Array, Uint8Array, Uint8Array];
const pad = (n) => (n + 1) & ~1;
const fields = (count) => {
  let at = 0;
  return planes.map((Type) => {
    const start = at;
    at += pad(count * Type.BYTES_PER_ELEMENT);
    return (buffer, offset) => new Type(buffer, offset + start, count);
  });
};

// One file: a JSON directory of names and piece counts, then the planes.
export function packKit(names, tiles) {
  let text = JSON.stringify({ names, tiles: tiles.map(([key, rows]) => [key, rows.length]) });
  let head = new TextEncoder().encode(text);
  if (head.length % 2) head = new TextEncoder().encode(text + " ");
  const rows = tiles.flatMap(([, rows]) =>
    rows.slice().sort((a, b) => a.x - b.x || a.z - b.z || a.kind - b.kind || a.variant - b.variant));
  const count = rows.length, start = 4 + head.length;
  const bytes = new Uint8Array(start + 6 * count + 2 * pad(count));
  new DataView(bytes.buffer).setUint32(0, head.length, true);
  bytes.set(head, 4);
  const [x, z, variant, yaw, kind] = fields(count).map((plane) => plane(bytes.buffer, start));
  let i = 0;
  for (const [, { length }] of tiles) {
    let last = 0;
    for (let j = 0; j < length; j++, i++) {
      const row = rows[i], u = Math.round(row.x * unit);
      x[i] = u - last;
      last = u;
      z[i] = Math.round(row.z * unit);
      variant[i] = row.variant;
      yaw[i] = Math.round((row.yaw * turn) / (2 * Math.PI)) & (turn - 1);
      kind[i] = row.kind;
    }
  }
  return bytes;
}
// Tiles are decoded on request. A visit needs a few of several hundred.
export function openKit(buffer) {
  const size = new DataView(buffer).getUint32(0, true);
  const { names, tiles } = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, 4, size)));
  const count = tiles.reduce((n, [, length]) => n + length, 0);
  if (4 + size + 6 * count + 2 * pad(count) !== buffer.byteLength) throw Error("Invalid street kit");
  const [x, z, variant, yaw, kind] = fields(count).map((plane) => plane(buffer, 4 + size));
  const spans = new Map(), read = new Map();
  let first = 0;
  for (const [key, length] of tiles) {
    spans.set(key, [first, length]);
    first += length;
  }
  return {
    names,
    keys: () => spans.keys(),
    rows(key) {
      let rows = read.get(key);
      if (rows || !spans.has(key)) return rows;
      const [start, length] = spans.get(key);
      rows = [];
      for (let i = start, u = 0; i < start + length; i++) {
        u += x[i];
        rows.push({ x: u / unit, z: z[i] / unit, yaw: (yaw[i] * 2 * Math.PI) / turn, kind: kind[i], variant: variant[i] });
      }
      read.set(key, rows);
      return rows;
    },
  };
}
export function unpackKit(buffer) {
  const { names, keys, rows } = openKit(buffer);
  return { names, pieces: new Map(Array.from(keys(), (key) => [key, rows(key)])) };
}
