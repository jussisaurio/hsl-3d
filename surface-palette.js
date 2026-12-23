// Store exact Float32 tints and material selectors once per draw group.
// Pass an earlier palette to extend it; its entries keep their numbers.
export function surfacePalette(size = 64, earlier, used = 0) {
  const palette = new Float32Array(size * 4);
  if (earlier) palette.set(earlier);
  function lookup(r, g, b, kind = 0) {
    r = Math.fround(r);
    g = Math.fround(g);
    b = Math.fround(b);
    kind = Math.fround(kind);
    for (let k = 0; k < used; k += 4)
      if (palette[k] === r && palette[k + 1] === g &&
          palette[k + 2] === b && palette[k + 3] === kind) return k / 4;
    if (used === palette.length) throw Error("Surface palette full");
    palette.set([r, g, b, kind], used);
    used += 4;
    return used / 4 - 1;
  }
  return { palette, lookup, get used() { return used; } };
}
