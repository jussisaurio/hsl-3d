// The matter clouds are made of: a small block of noise that repeats without a
// seam in all three directions. Two values for each cell. The first is the
// shape of whole clouds, rolling heaps rather than waves, spread evenly from 0
// to 255: a share c of the sky is covered where it exceeds 255 * (1 - c). The
// second is the finer cauliflower that eats into their edges.
export const noiseSize = 64;

function random(seed) {
  return () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 2 ** 32;
}
const smooth = (t) => t * t * t * (t * (t * 6 - 15) + 10);

// Distance to the nearest of the points strewn over a grid of cells, one each.
function heaps(size, cells, next) {
  const out = new Float32Array(size ** 3);
  const points = new Float32Array(cells ** 3 * 3);
  for (let i = 0; i < points.length; i++) points[i] = next();
  const scale = cells / size, wrap = (i) => (i + cells) % cells;
  const near = new Float32Array(27 * 3);
  for (let cz = 0; cz < cells; cz++) for (let cy = 0; cy < cells; cy++) for (let cx = 0; cx < cells; cx++) {
    let n = 0;
    for (let k = -1; k < 2; k++) for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) {
      const at = 3 * ((wrap(cz + k) * cells + wrap(cy + j)) * cells + wrap(cx + i));
      near[n++] = cx + i + points[at];
      near[n++] = cy + j + points[at + 1];
      near[n++] = cz + k + points[at + 2];
    }
    const from = (c) => Math.ceil(c / scale), to = (c) => Math.ceil((c + 1) / scale);
    for (let z = from(cz); z < to(cz); z++) for (let y = from(cy); y < to(cy); y++) for (let x = from(cx); x < to(cx); x++) {
      const px = x * scale, py = y * scale, pz = z * scale;
      let least = 9;
      for (let i = 0; i < 81; i += 3) {
        const dx = near[i] - px, dy = near[i + 1] - py, dz = near[i + 2] - pz, d = dx * dx + dy * dy + dz * dz;
        if (d < least) least = d;
      }
      out[(z * size + y) * size + x] = Math.max(0, 1 - Math.sqrt(least));
    }
  }
  return out;
}

// Smooth random hills.
function hills(size, cells, next, out, weight) {
  const values = new Float32Array(cells ** 3);
  for (let i = 0; i < values.length; i++) values[i] = next() * 2 - 1;
  const low = new Int32Array(size), high = new Int32Array(size), share = new Float32Array(size);
  for (let i = 0; i < size; i++) {
    const at = (i * cells) / size;
    low[i] = Math.floor(at);
    high[i] = (low[i] + 1) % cells;
    share[i] = smooth(at - low[i]);
  }
  const c2 = cells * cells;
  for (let z = 0, o = 0; z < size; z++) for (let y = 0; y < size; y++) {
    const tz = share[z], ty = share[y];
    const a = low[z] * c2 + low[y] * cells, b = low[z] * c2 + high[y] * cells;
    const c = high[z] * c2 + low[y] * cells, d = high[z] * c2 + high[y] * cells;
    for (let x = 0; x < size; x++, o++) {
      const i = low[x], j = high[x], tx = share[x];
      const p = values[a + i] + (values[a + j] - values[a + i]) * tx, q = values[b + i] + (values[b + j] - values[b + i]) * tx;
      const r = values[c + i] + (values[c + j] - values[c + i]) * tx, s = values[d + i] + (values[d + j] - values[d + i]) * tx;
      const front = p + (q - p) * ty, back = r + (s - r) * ty;
      out[o] += weight * (front + (back - front) * tz);
    }
  }
}

// Replace each value by its rank, so that a threshold is a share of the volume.
function even(field) {
  let min = Infinity, max = -Infinity;
  for (const v of field) { if (v < min) min = v; if (v > max) max = v; }
  const bins = 4096, count = new Uint32Array(bins + 1), scale = (bins - 1) / (max - min);
  for (const v of field) count[1 + Math.floor((v - min) * scale)]++;
  for (let i = 1; i <= bins; i++) count[i] += count[i - 1];
  return (v) => {
    const at = (v - min) * scale, i = Math.floor(at);
    return (count[i] + (count[i + 1] - count[i]) * (at - i)) / field.length;
  };
}

export function cloudNoise(size = noiseSize) {
  const next = random(20611), shape = new Float32Array(size ** 3), fine = new Float32Array(size ** 3);
  for (const [cells, weight] of [[4, .9], [8, .42], [16, .2]]) hills(size, cells, next, shape, weight);
  for (const [cells, whole, edge] of [[4, .55, 0], [8, .34, .55], [16, .16, .3], [32, 0, .15]]) {
    const heap = heaps(size, cells, next);
    for (let i = 0; i < heap.length; i++) { shape[i] += whole * heap[i]; fine[i] += edge * heap[i]; }
  }
  const result = new Uint8Array(2 * size ** 3), rank = even(shape), rankFine = even(fine);
  for (let i = 0; i < shape.length; i++) {
    result[2 * i] = 255 * rank(shape[i]);
    result[2 * i + 1] = 255 * rankFine(fine[i]);
  }
  return result;
}
