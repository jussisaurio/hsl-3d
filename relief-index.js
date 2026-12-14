// Merge only coplanar blocks. Keep every boundary vertex so an adjacent
// hillside or independently streamed patch never meets a T-junction.
export function reliefIndex(out, heights, steps, offsets) {
  const stride = steps + 1;
  let n = 0;
  for (let y = 0; y < steps; y += 8)
    for (let x = 0; x < steps; x += 8) {
      if (!x && offsets) offsets[y / 8] = n;
      const first = y * stride + x;
      let flat = true;
      for (let j = 0; flat && j <= 8; j++)
        for (let i = 0; i <= 8; i++)
          if (heights[first + j * stride + i] !== heights[first]) {
            flat = false;
            break;
          }
      if (flat) {
        const center = first + 4 * stride + 4;
        let a = first;
        for (const delta of [stride, 1, -stride, -1]) {
          for (let i = 0; i < 8; i++) {
            out[n++] = center;
            out[n++] = a;
            a += delta;
            out[n++] = a;
          }
        }
      } else {
        for (let j = 0; j < 8; j++)
          for (let i = 0; i < 8; i++) {
            const a = first + j * stride + i;
            out[n++] = a;
            out[n++] = a + stride;
            out[n++] = a + 1;
            out[n++] = a + stride;
            out[n++] = a + stride + 1;
            out[n++] = a + 1;
          }
      }
    }
  return n;
}
