// The same periodic wind spectrum as bake-waves.py. Generate independent
// Gaussian coefficients directly in frequency space. Taking the real part
// of the inverse implicitly averages conjugate pairs. As in the bake, the
// absolute amplitude cancels when normalizing each channel.
const n = 256,
  count = n * n;
export function seaField() {
  const re = new Float64Array(count),
    im = new Float64Array(count);
  const sine = new Float64Array(n),
    reverse = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    sine[i] = Math.sin((i * 2 * Math.PI) / n);
    reverse[i] = (reverse[i >> 1] >> 1) | ((i & 1) << 7);
  }
  // Radix-2 inverse transform, first along rows, then along columns.
  function pass(step, stride) {
    for (let row = 0; row < n; row++) {
      const base = row * stride;
      for (let i = 0; i < n; i++) {
        if (reverse[i] <= i) continue;
        const a = base + step * i,
          b = base + step * reverse[i];
        const r = re[a],
          v = im[a];
        re[a] = re[b];
        im[a] = im[b];
        re[b] = r;
        im[b] = v;
      }
      for (let half = 1; half < n; half *= 2) {
        const jump = n / (2 * half);
        for (let block = 0; block < n; block += 2 * half) {
          for (let k = 0; k < half; k++) {
            const a = base + step * (block + k),
              b = a + half * step;
            const c = sine[k * jump + 64],
              s = sine[k * jump];
            const r = c * re[b] - s * im[b],
              v = s * re[b] + c * im[b];
            re[b] = re[a] - r;
            im[b] = im[a] - v;
            re[a] += r;
            im[a] += v;
          }
        }
      }
    }
  }
  let seed = 815;
  function uniform() {
    seed ^= seed << 13;
    seed ^= seed >>> 17;
    seed ^= seed << 5;
    return (seed >>> 0) / 4294967296;
  }
  const real = new Float64Array(count),
    imaginary = new Float64Array(count);
  for (let i = 1; i < count; i++) {
    const x = (i << 24) >> 24,
      z = (i << 16) >> 24;
    const k2 = x * x + z * z;
    const magnitude =
      (Math.exp(-64 / k2 - k2 / (85 * 85)) *
        Math.sqrt((0.26 ** 2 + (x * x) / k2) * -2 * Math.log(uniform()))) /
      k2;
    const phase = 2 * Math.PI * uniform();
    real[i] = magnitude * Math.cos(phase);
    imaginary[i] = magnitude * Math.sin(phase);
  }
  const field = new Uint8ClampedArray(4 * count);
  function encode(values, channel) {
    let sum = 0;
    for (let i = 0; i < count; i++) sum += values[i] * values[i];
    const scale = 37 / Math.sqrt(sum / count);
    for (let i = 0; i < count; i++)
      field[i * 4 + channel] = 127.5 + scale * values[i];
  }
  // Pack two real outputs in each complex inverse. Pair k with -k before
  // transforming. Nyquist bins mirror onto themselves on that axis.
  for (let channel = 0; channel < 4; channel += 2) {
    for (let i = 0; i < count; i++) {
      const x = (i << 24) >> 24,
        z = (i << 16) >> 24;
      const j = ((-z & 255) << 8) | (-x & 255);
      const r = real[i],
        v = imaginary[i],
        a = real[j],
        b = imaginary[j];
      if (channel === 0) {
        const u = (j << 24) >> 24,
          w = (j << 16) >> 24;
        re[i] = -x * v - u * b - z * r + w * a;
        im[i] = x * r - u * a - z * v - w * b;
      } else {
        const k2 = x * x + z * z;
        re[i] = r + a - k2 * (v - b);
        im[i] = v - b + k2 * (r + a);
      }
    }
    pass(1, n);
    pass(n, 1);
    encode(re, channel);
    encode(im, channel + 1);
  }
  return new Uint8Array(field.buffer);
}
