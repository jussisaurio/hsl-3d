// The ground of a tile without the cells of its level squares: the sea, quays and
// squares of a town. Everything else keeps its triangles, for streets lie exactly on
// them. A level square is a fan around its middle, through those points on its edge
// that its neighbours or the next tile use, so there is no gap.
const block = 4;
export function flatGround(heights, steps, first) {
  const stride = steps + 1, across = steps / block, side = new Uint8Array(across * across);
  const level = (x, y, size) => {
    const y0 = heights[(y * stride + x) * block];
    for (let j = 0; j <= size * block; j++) for (let i = 0; i <= size * block; i++) if (heights[(y * block + j) * stride + x * block + i] !== y0) return false;
    return true;
  };
  // The largest squares first. 255 is a block that lies in the square of another.
  for (const size of [16, 8, 4, 2, 1]) for (let y = 0; y + size <= across; y += size) for (let x = 0; x + size <= across; x += size) {
    if (side[y * across + x] || !level(x, y, size)) continue;
    for (let j = 0; j < size; j++) side.fill(255, (y + j) * across + x, (y + j) * across + x + size);
    side[y * across + x] = size;
  }
  const used = new Uint8Array(stride * stride);
  for (let i = 0; i <= steps; i++) used[i] = used[steps * stride + i] = used[i * stride] = used[i * stride + steps] = 1;
  for (let y = 0; y < across; y++) for (let x = 0; x < across; x++) {
    const size = side[y * across + x], at = (y * stride + x) * block;
    if (size === 255) continue;
    if (size) for (const k of [0, size * block, size * block * stride, size * block * (stride + 1)]) used[at + k] = 1;
    else for (let j = 0; j <= block; j++) used.fill(1, at + j * stride, at + j * stride + block + 1);
  }
  const out = [];
  // `first` are the blocks in the order of the shared index, so neighbours stay close.
  for (const at of first) {
    const size = side[Math.floor(at / stride) / block * across + at % stride / block];
    if (size === 255) continue;
    if (!size) {
      for (let j = 0; j < block; j++) for (let i = 0; i < block; i++) {
        const a = at + j * stride + i;
        out.push(a, a + stride, a + 1, a + stride, a + stride + 1, a + 1);
      }
      continue;
    }
    const n = size * block, middle = at + n / 2 * (stride + 1);
    let from = at, i = at;
    for (const delta of [stride, 1, -stride, -1]) for (let k = 0; k < n; k++) {
      i += delta;
      if (used[i]) { out.push(middle, from, i); from = i; }
    }
  }
  return Uint16Array.from(out);
}
