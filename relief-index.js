// Fewer triangles where the ground is nearly level. Squares of eight cells are cut
// in halves again and again (a right triangle at the middle of its long side) until
// they lie within `tolerance` metres of the heights. Neighbours ask the same corner,
// so they never disagree about it, and every corner on the edge of a sheet stays:
// no patch next to it meets a T-junction. The ground of the backdrop lies two metres
// under the lowest of the real one, see coarse() in terrain-grid.js, and may not come
// through it. `columns` and `rows` are lines that no triangle crosses.
const block = 8, halvings = 6;

export function reliefIndex(out, heights, steps, offsets, { tolerance = 1, columns = [], rows = [] } = {}) {
  const stride = steps + 1, error = reliefErrors(heights, steps, columns, rows);
  let n = 0;
  // The long side goes from a to b, the right angle is at c.
  // `parts` is how often it can still be halved.
  const cut = (a, b, c, parts) => {
    const middle = (a + b) / 2;
    if (parts && error[middle] > tolerance) {
      cut(c, a, middle, parts - 1);
      cut(b, c, middle, parts - 1);
    } else {
      out[n++] = a;
      out[n++] = b;
      out[n++] = c;
    }
  };
  for (let y = 0; y < steps; y += block) {
    if (offsets) offsets[y / block] = n;
    for (let x = 0; x < steps; x += block) {
      const a = y * stride + x, b = a + block, c = a + block * stride, d = c + block;
      if ((x + y) / block % 2) { cut(c, b, a, halvings); cut(b, c, d, halvings); }
      else { cut(a, d, b, halvings); cut(d, a, c, halvings); }
    }
  }
  return n;
}

// How far each corner lies from the line it would be left out of, and never less
// than those that go with it.
function reliefErrors(heights, steps, columns, rows) {
  const stride = steps + 1, error = new Float32Array(stride * stride);
  for (const x of columns) for (let y = 0; y <= steps; y++) error[y * stride + x] = Infinity;
  for (const y of rows) error.fill(Infinity, y * stride, (y + 1) * stride);
  const off = (i, step) => Math.abs(heights[i] - (heights[i - step] + heights[i + step]) / 2);
  for (let half = 1; half < block; half *= 2) {
    const size = 2 * half, q = half / 2;
    const side = (x, y, step) => {
      const i = y * stride + x;
      let most = x % steps && y % steps ? Math.max(error[i], off(i, step)) : Infinity;
      if (q >= 1 && most < Infinity) most = Math.max(most, error[i - q * stride - q], error[i - q * stride + q], error[i + q * stride - q], error[i + q * stride + q]);
      error[i] = most;
    };
    for (let y = 0; y <= steps; y += size) for (let x = half; x < steps; x += size) { side(x, y, half); side(y, x, half * stride); }
    for (let y = half; y < steps; y += size) for (let x = half; x < steps; x += size) {
      const i = y * stride + x, turned = (x - half + y - half) / size % 2;
      error[i] = Math.max(error[i], off(i, half * (turned ? stride - 1 : stride + 1)), error[i - half], error[i + half], error[i - half * stride], error[i + half * stride]);
    }
  }
  return error;
}
