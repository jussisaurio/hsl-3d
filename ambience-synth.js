// Short, decorrelated beds are synthesised once in a worker. No audio files,
// permission requests or per-sample work in the animation loop.
export const sampleRate = 22050;
export const durations = {
  wind: 13.41,
  surf: 16.23,
  swell: 11.97,
  city: 10.37,
  crowd: 9.83,
  wheels: 4.12,
  motor: 3.27,
  rail: 4.91,
};

export function synthesize(name) {
  const size = Math.round(durations[name] * sampleRate);
  // Overlap-add across the loop boundary to avoid clicks, even on low drones.
  const blend = 2048;
  const pcm = new Float32Array(size + blend);
  let seed = size;
  function noise() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 2147483648 - 1;
  }
  const tau = 2 * Math.PI;
  // Band-limited turbulence, with different gust and swell periods per layer.
  function band(
    hz,
    q,
    level,
    period,
    start = 0,
    span = pcm.length,
    attack = 0.5,
  ) {
    const w = (tau * hz) / sampleRate,
      a = Math.sin(w) / (2 * q);
    const f = a / (1 + a),
      b = (2 * Math.cos(w)) / (1 + a),
      c = (1 - a) / (1 + a);
    let u1 = 0,
      u2 = 0,
      y1 = 0,
      y2 = 0;
    const phase = noise() * Math.PI;
    const end = Math.min(start + span, pcm.length);
    for (let i = start; i < end; i++) {
      const u = noise(),
        y = (u - u2) * f + y1 * b - y2 * c;
      u2 = u1;
      u1 = u;
      y2 = y1;
      y1 = y;
      const t = (i - start) / span;
      const env = period
        ? 0.71 + 0.29 * Math.sin((i * tau) / (period * sampleRate) + phase)
        : Math.min(t / attack, (1 - t) / (1 - attack));
      pcm[i] += level * env * y;
    }
  }
  if (name === "wind") {
    band(118, 0.78, 1, 6.1);
    band(349, 2.1, 0.24, 4.7);
    band(1160, 0.63, 0.057, 3.8);
  } else if (name === "surf" || name === "swell") {
    band(122, 1.1, 0.5, 4.62);
    band(302, 0.95, 0.18, 2.9);
    for (
      let i = 0;
      i < size;
      i += Math.round((2.3 + noise() * 0.78) * sampleRate)
    ) {
      // Wash, then a thinner receding hiss. Longer waves run under both.
      band(740, 0.69, 0.35, 0, i, 65200, 0.3);
      band(2960, 0.87, 0.14, 0, i + 8400, 48200, 0.2);
    }
    for (
      let i = 0;
      i < size;
      i += Math.round((0.09 + 0.085 * noise()) * sampleRate)
    )
      band(
        1020 + 620 * noise(),
        6,
        0.36,
        0,
        i,
        Math.round(2300 + 1720 * noise()),
        0.12,
      );
  } else if (name === "city") {
    band(99, 0.74, 1, 3.3);
    band(228, 3, 0.32, 5.1);
    band(1010, 0.6, 0.068, 2.8);
    band(1990, 1.2, 0.045, 4.9);
  } else if (name === "crowd") {
    // Layer short, slightly pitched vowel-like resonances into indistinct babble.
    for (let i = 0; i < pcm.length; i += Math.round(470 + noise() * 360)) {
      const hz = 160 + noise() * 62,
        span = Math.round(3800 + noise() * 2600);
      band(hz, 7, 1, 0, i, span, 0.34);
      band(hz * 3, 5, 0.65, 0, i, span, 0.38);
      band(hz * (8 + noise() * 2), 7, 0.22, 0, i, span, 0.44);
      if (noise() > 0.64) band(3340, 1, 0.05, 0, i, 1800, 0.13);
    }
  } else if (name === "wheels") {
    band(405, 1.1, 0.6, 1.86);
    band(1240, 1.3, 1, 2.75);
    band(3120, 0.68, 0.32, 1.54);
  } else {
    const rail = name === "rail";
    band(rail ? 267 : 85, 1.4, 1, 2.4);
    band(rail ? 930 : 172, 2.4, 0.2, 1.6);
    let phase = 0;
    for (let i = 0; i < pcm.length; i++) {
      phase +=
        (tau * (rail ? 110 : 64) * (1 + 0.014 * Math.sin(i * 0.00015))) /
        sampleRate;
      pcm[i] +=
        0.043 * Math.sin(phase) +
        0.021 * Math.sin(phase * 2) +
        0.014 * Math.sin(phase * (rail ? 6 : 3));
    }
  }
  let sum = 0,
    peak = 0;
  for (let i = 0; i < size; i++) {
    if (i < blend)
      pcm[i] = pcm[i] * (i / blend) + pcm[i + size] * (1 - i / blend);
    sum += pcm[i] * pcm[i];
    peak = Math.max(peak, Math.abs(pcm[i]));
  }
  const factor = Math.min(0.83 / peak, 0.115 / Math.sqrt(sum / size));
  for (let i = 0; i < size; i++) pcm[i] *= factor;
  return pcm.subarray(0, size);
}
if (
  typeof WorkerGlobalScope !== "undefined" &&
  self instanceof WorkerGlobalScope
) {
  for (const name in durations) {
    const pcm = synthesize(name);
    self.postMessage({ name, pcm, sampleRate }, [pcm.buffer]);
  }
  self.close();
}
