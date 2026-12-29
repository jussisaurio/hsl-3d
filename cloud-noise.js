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
function heaps(size, cells, next, nearest) {
  const points = new Float32Array(cells ** 3 * 3);
  for (let i = 0; i < points.length; i++) points[i] = next();
  const scale = cells / size, wrap = (i) => (i + cells) % cells;
  // A point contributes only within a radius of one. Visit its box, including
  // periodic copies at the seams, instead of testing 27 neighbours per voxel.
  nearest.fill(1);
  const from = v => Math.max(0, Math.ceil((v - 1) / scale));
  const until = v => Math.min(size, Math.ceil((v + 1) / scale));
  for (let cz = -1; cz <= cells; cz++) for (let cy = -1; cy <= cells; cy++) for (let cx = -1; cx <= cells; cx++) {
    const at = 3 * ((wrap(cz) * cells + wrap(cy)) * cells + wrap(cx));
    const px = Math.fround(cx + points[at]), py = Math.fround(cy + points[at + 1]), pz = Math.fround(cz + points[at + 2]);
    const x0 = from(px), x1 = until(px), y0 = from(py), y1 = until(py), z1 = until(pz);
    for (let z = from(pz); z < z1; z++) {
      const dz = pz - z * scale;
      for (let y = y0; y < y1; y++) {
        const dy = py - y * scale;
        if (dy * dy + dz * dz >= 1) continue;
        const row = (z * size + y) * size;
        for (let x = x0; x < x1; x++) {
          const dx = px - x * scale, d = dx * dx + dy * dy + dz * dz;
          if (d < nearest[row + x]) nearest[row + x] = d;
        }
      }
    }
  }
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
  const nearest = new Float64Array(size ** 3);
  for (const [cells, whole, edge] of [[4, .55, 0], [8, .34, .55], [16, .16, .3], [32, 0, .15]]) {
    heaps(size, cells, next, nearest);
    for (let i = 0; i < nearest.length; i++) {
      const heap = Math.fround(1 - Math.sqrt(nearest[i]));
      shape[i] += whole * heap;
      fine[i] += edge * heap;
    }
  }
  const result = new Uint8Array(2 * size ** 3), rank = even(shape), rankFine = even(fine);
  for (let i = 0; i < shape.length; i++) {
    result[2 * i] = 255 * rank(shape[i]);
    result[2 * i + 1] = 255 * rankFine(fine[i]);
  }
  return result;
}
