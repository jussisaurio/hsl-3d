// The tools every synthesised sound is written with: noise, tones, envelopes,
// seamless loops. Used by the synthesis worker only.
import { sampleRate } from "./domain/sound-layers.js";

export const tau = 2 * Math.PI;
let seed = 1;
export const sow = (n) => { seed = n; };
// Even noise from -1 to 1. The full state decides, so takes never line up.
export function noise() {
  seed = (seed + 0x6d2b79f5) >>> 0;
  let k = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  k = (k + Math.imul(k ^ (k >>> 7), 61 | k)) ^ k;
  return ((k ^ (k >>> 14)) >>> 0) / 2147483648 - 1;
}
export const between = (a, b) => a + (b - a) * (0.5 + 0.5 * noise());

// Writers add to a buffer and wrap at its end, so an event may straddle the
// seam of a loop. `shape` gives the level at t seconds of `span`.
export function hiss(out, at, span, hz, q, level, shape = swell) {
  const a = (tau * hz) / sampleRate, alpha = Math.sin(a) / (2 * q);
  const f = alpha / (1 + alpha), b = (2 * Math.cos(a)) / (1 + alpha), c = (1 - alpha) / (1 + alpha);
  // Equal loudness whatever the bandwidth, or every retuning needs a new level.
  const gain = level * Math.sqrt((q * 1500) / hz);
  let u1 = 0, u2 = 0, y1 = 0, y2 = 0;
  const start = Math.round(at * sampleRate), n = Math.round(span * sampleRate);
  for (let i = 0; i < n; i++) {
    const u = noise(), y = (u - u2) * f + y1 * b - y2 * c;
    u2 = u1; u1 = u; y2 = y1; y1 = y;
    out[(start + i) % out.length] += gain * shape(i / sampleRate, span) * y;
  }
}
// A sine that slides from one pitch to another.
export function tone(out, at, span, from, to, level, shape = struck) {
  const start = Math.round(at * sampleRate), n = Math.round(span * sampleRate);
  let phase = 0;
  for (let i = 0; i < n; i++) {
    const t = i / sampleRate;
    phase += (tau * (from + ((to - from) * i) / n)) / sampleRate;
    out[(start + i) % out.length] += level * shape(t, span) * Math.sin(phase);
  }
}
export const ease = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
export const swell = (t, span) => Math.sin((Math.PI * t) / span) ** 2;
// Quick but rounded onset, then a natural decay that reaches zero.
export const struck = (t, span) => ease(t / 0.004) * Math.exp((-5 * t) / span) * ease((span - t) / (0.2 * span));
export const knock = (t, span) => ease(t / 0.0015) * Math.exp((-6 * t) / span) * ease((span - t) / (0.3 * span));
export const held = (rise, fall) => (t, span) => ease(t / rise) * ease((span - t) / fall);

// Steady noise for a loop: the tail is folded over the head at equal power.
export function bed(out, layers) {
  const fold = 4096, n = out.length;
  const pcm = new Float32Array(n + fold);
  for (const [hz, q, level, depth = 0.2, cycles = 3] of layers) {
    const phase = between(0, tau), other = between(0, tau), k = tau / (n / sampleRate);
    hiss(pcm, 0, pcm.length / sampleRate, hz, q, level,
      (t) => 1 + depth * 0.5 * (Math.sin(cycles * k * t + phase) + Math.sin((cycles * 2 + 1) * k * t + other)));
  }
  for (let i = 0; i < n; i++)
    out[i] += i < fold
      ? pcm[i] * Math.sin((Math.PI / 2) * (i / fold)) + pcm[n + i] * Math.cos((Math.PI / 2) * (i / fold))
      : pcm[i];
}
// Steady tones, moved to the nearest pitch that closes the loop.
export function drone(out, tones) {
  const span = out.length / sampleRate;
  for (const [hz, level] of tones) {
    const w = (tau * Math.round(hz * span)) / out.length, phase = between(0, tau);
    for (let i = 0; i < out.length; i++) out[i] += level * Math.sin(w * i + phase);
  }
}
export const bubble = (out, at, hz, level) =>
  tone(out, at, 12 / hz + 0.012, hz, hz * 1.35, level, struck);

const vowels = [[720, 1190], [480, 1870], [330, 2260], [490, 870], [340, 1010], [610, 1590]];
// Speech without words, as it reaches you from across a pavement: a voice
// through two moving resonances, with the consonants worn away.
export function murmur(out, base, syllables, turn) {
  let t = 0.02;
  const state = [0, 0, 0, 0];
  let phase = 0, last = vowels[1], before = 0;
  for (let s = 0; s < syllables; s++) {
    const final = s === syllables - 1;
    const span = final ? 0.27 : between(0.12, 0.19);
    const next = vowels[Math.floor(between(0, vowels.length - 0.001))];
    const from = base * (1.08 - 0.03 * s) * between(0.96, 1.06), to = final ? from * turn : from * 0.98;
    const n = Math.round(span * sampleRate), start = Math.round(t * sampleRate);
    for (let i = 0; i < n; i++) {
      const u = i / n;
      phase = (phase + (from + (to - from) * u) / sampleRate) % 1;
      // Air through the vocal folds: a slow opening and a quicker close.
      const puff = phase < 0.6 ? (phase < 0.45 ? ease(phase / 0.45) : ease((0.6 - phase) / 0.15)) : 0;
      // What leaves the lips is the change in that flow, plus some breath.
      const voice = (puff - before) * 7 + 0.05 * puff * noise();
      before = puff;
      let y = 0.25 * voice;
      for (let j = 0; j < 2; j++) {
        const hz = last[j] + (next[j] - last[j]) * ease(u / 0.4);
        const r = Math.exp((-Math.PI * (70 + 50 * j)) / sampleRate), a = 2 * r * Math.cos((tau * hz) / sampleRate);
        const v = voice * (1 - r) * 2 + a * state[2 * j] - r * r * state[2 * j + 1];
        state[2 * j + 1] = state[2 * j];
        state[2 * j] = v;
        y += v * [1, 0.75][j];
      }
      out[start + i] += y * ease(u / 0.2) * (0.25 + 0.75 * ease((1 - u) / 0.35)) * ease((syllables - s - u) / 0.6);
    }
    last = next;
    t += span + (noise() > 0.55 ? 0.05 : 0);
  }
}
export function level(pcm, most, gain = Infinity) {
  let peak = 1e-9;
  for (const s of pcm) peak = Math.max(peak, Math.abs(s));
  const k = Math.min(gain, most / peak);
  for (let i = 0; i < pcm.length; i++) pcm[i] *= k;
}
