// The class of the ground at every point of a tile, for the sound of steps. Rows are
// written as runs of one class: where it begins, and three bits for the class.
const classOf = (v) => (v >> 15) | ((v >> 9) & 2) | ((v >> 3) & 4);

export function packGround(cover) {
  const side = Math.sqrt(cover.length), rows = new Uint32Array(side + 1), runs = [];
  for (let y = 0; y < side; y++) {
    for (let x = 0, held = -1; x < side; x++) {
      const kind = classOf(cover[y * side + x]);
      if (kind !== held) runs.push((x << 3) | (held = kind));
    }
    rows[y + 1] = runs.length;
  }
  return { rows, runs: Uint16Array.from(runs) };
}

// `u` and `v` go from 0 to 1 across the tile.
export function groundAt({ rows, runs }, u, v) {
  const side = rows.length - 1, x = Math.floor(u * side), y = Math.floor(v * side);
  let from = rows[y], to = rows[y + 1];
  while (to - from > 1) {
    const middle = (from + to) >> 1;
    if (runs[middle] >> 3 > x) to = middle; else from = middle;
  }
  return runs[from] & 7;
}
