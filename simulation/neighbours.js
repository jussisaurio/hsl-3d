// Who of a list stands near a place, for a crowd of lookers in one picture. The list
// is laid out in square cells once, and each looks into the nine cells around it, so
// `size` has to be at least as far as anybody looks. Numbers in, numbers out: nothing
// is made anew in a picture, and what stands outside of the square is left out.
export function neighbours() {
  let heads = new Int32Array(0), next = new Int32Array(64), west = 0, north = 0, side = 0, cell = 1;
  const found = [], inside = (a) => a >= 0 && a < side;
  return {
    // A square around the lookers, who are at most `reach` from its middle.
    lay(x, z, reach, size) {
      cell = size;
      side = Math.ceil((2 * reach) / size) + 2;
      west = x - reach - size;
      north = z - reach - size;
      if (heads.length < side * side) heads = new Int32Array(side * side);
      heads.fill(-1);
    },
    add(i, x, z) {
      const a = Math.floor((x - west) / cell), b = Math.floor((z - north) / cell);
      if (!inside(a) || !inside(b)) return;
      if (i >= next.length) {
        const more = new Int32Array(2 * i);
        more.set(next);
        next = more;
      }
      next[i] = heads[a * side + b];
      heads[a * side + b] = i;
    },
    // Overwrite before trimming so a new search can reuse the backing store.
    near(x, z) {
      let count = 0;
      const a = Math.floor((x - west) / cell), b = Math.floor((z - north) / cell);
      for (let i = a - 1; i <= a + 1; i++) for (let j = b - 1; j <= b + 1; j++)
        if (inside(i) && inside(j)) for (let k = heads[i * side + j]; k >= 0; k = next[k]) found[count++] = k;
      found.length = count;
      return found;
    },
  };
}
