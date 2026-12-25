// All sound is computed once from arithmetic, in a worker: no recordings,
// downloads or permission requests, and no per-sample work on the page.
import { cues, engineCycle, sampleCount, sampleRate, soundGroups } from "./domain/sound-layers.js";

const tau = 2 * Math.PI;
let seed = 1;
// Even noise from -1 to 1. The full state decides, so takes never line up.
function noise() {
  seed = (seed + 0x6d2b79f5) >>> 0;
  let k = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  k = (k + Math.imul(k ^ (k >>> 7), 61 | k)) ^ k;
  return ((k ^ (k >>> 14)) >>> 0) / 2147483648 - 1;
}
const between = (a, b) => a + (b - a) * (0.5 + 0.5 * noise());

// Writers add to a buffer and wrap at its end, so an event may straddle the
// seam of a loop. `shape` gives the level at t seconds of `span`.
function hiss(out, at, span, hz, q, level, shape = swell) {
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
function tone(out, at, span, from, to, level, shape = struck) {
  const start = Math.round(at * sampleRate), n = Math.round(span * sampleRate);
  let phase = 0;
  for (let i = 0; i < n; i++) {
    const t = i / sampleRate;
    phase += (tau * (from + ((to - from) * i) / n)) / sampleRate;
    out[(start + i) % out.length] += level * shape(t, span) * Math.sin(phase);
  }
}
const ease = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
const swell = (t, span) => Math.sin((Math.PI * t) / span) ** 2;
// Quick but rounded onset, then a natural decay that reaches zero.
const struck = (t, span) => ease(t / 0.004) * Math.exp((-5 * t) / span) * ease((span - t) / (0.2 * span));
const knock = (t, span) => ease(t / 0.0015) * Math.exp((-6 * t) / span) * ease((span - t) / (0.3 * span));
const held = (rise, fall) => (t, span) => ease(t / rise) * ease((span - t) / fall);

// Steady noise for a loop: the tail is folded over the head at equal power.
function bed(out, layers) {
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
function drone(out, tones) {
  const span = out.length / sampleRate;
  for (const [hz, level] of tones) {
    const w = (tau * Math.round(hz * span)) / out.length, phase = between(0, tau);
    for (let i = 0; i < out.length; i++) out[i] += level * Math.sin(w * i + phase);
  }
}
// Four-stroke engine. The cylinders differ a little, which gives an idle its
// slow lope. Each firing rings the block and the exhaust pipe.
function engine(out, cycle, cylinders, ring, clatter) {
  const strength = Array.from({ length: cylinders }, () => between(0.72, 1.1));
  for (let start = 0; start < out.length; start += cycle)
    for (let k = 0; k < cylinders; k++) {
      const at = (start + (k * cycle) / cylinders + between(0, 14)) / sampleRate;
      const power = strength[k] * between(0.9, 1.1);
      for (const [hz, level, span] of ring)
        tone(out, at, span, hz * 1.06, hz * 0.95, level * power);
      hiss(out, at + 0.002, 0.03, clatter, 1.1, 0.35 * power, knock);
    }
}
const bubble = (out, at, hz, level) =>
  tone(out, at, 12 / hz + 0.012, hz, hz * 1.35, level, struck);

const loops = {
  wind(out) {
    bed(out, [[120, 0.6, 1, 0.3, 2], [330, 0.9, 0.55, 0.4, 3], [850, 0.7, 0.2, 0.4, 5]]);
  },
  surf(out) {
    bed(out, [[150, 0.8, 0.7, 0.3, 2], [420, 0.7, 0.5, 0.4, 3], [1300, 0.6, 0.18, 0.5, 4]]);
  },
  city(out) {
    bed(out, [[75, 0.6, 1], [170, 0.7, 0.8, 0.25, 2], [430, 0.6, 0.5, 0.25, 4], [1050, 0.7, 0.16, 0.3, 3]]);
  },
  // Air conditioning and the trembling of panels, inside and on the roof.
  cabin(out) {
    bed(out, [[190, 0.7, 1, 0.06], [480, 0.6, 0.6, 0.05], [1250, 0.6, 0.2, 0.05]]);
    drone(out, [[100, 0.05], [200, 0.022], [300, 0.014]]);
  },
  diesel(out) {
    engine(out, engineCycle.diesel, 6, [[66, 0.55, 0.1], [131, 0.8, 0.07], [247, 0.75, 0.04], [520, 0.3, 0.022]], 1150);
    bed(out, [[210, 0.7, 0.16, 0.05]]);
  },
  ferry(out) {
    engine(out, engineCycle.ferry, 8, [[50, 0.6, 0.12], [101, 0.9, 0.08], [203, 0.7, 0.05], [330, 0.34, 0.03]], 620);
    bed(out, [[160, 0.7, 0.35, 0.1], [520, 0.7, 0.12, 0.1]]);
  },
  tyre(out) {
    bed(out, [[260, 0.7, 0.5, 0.1], [780, 0.6, 1, 0.1], [1700, 0.7, 0.4, 0.1]]);
  },
  // Steel on steel at 10 m/s. Wheels, rail and slab ring at different places.
  roll(out) {
    bed(out, [[95, 0.8, 0.6, 0.1], [310, 1, 0.9, 0.12], [690, 2, 0.7, 0.12, 4], [1350, 1.4, 0.4, 0.1], [2700, 1.2, 0.1]]);
  },
  // Gears and motor at 10 m/s. Playback speed carries the pitch, so a loop
  // follows the vehicle from a standstill to full speed.
  traction(out) {
    drone(out, [
      [208, 0.5], [212.5, 0.2], [416, 0.24], [562, 1], [568.5, 0.34], [555.5, 0.34],
      [1124, 0.3], [1131, 0.12], [1686, 0.09], [843, 0.13],
    ]);
    bed(out, [[562, 9, 0.35, 0.3, 5]]);
  },
  // Stick and slip of a flange. Narrow noise sings without a pure whistle.
  squeal(out) {
    bed(out, [[1680, 60, 1, 0.8, 7], [1725, 45, 0.6, 0.9, 5], [2510, 70, 0.4, 0.9, 6], [3390, 60, 0.13, 0.9, 9]]);
  },
  hull(out) {
    bed(out, [[240, 0.6, 0.7, 0.3, 3], [620, 0.6, 0.8, 0.4, 4], [1500, 0.6, 0.35, 0.4, 5]]);
    for (let t = 0; t < 8.8; t += between(0.02, 0.16)) bubble(out, t, between(380, 1100), between(0.03, 0.14));
  },
  // The posts at a Helsinki crossing knock slowly while the walker waits
  // and quickly while the way is free.
  wait: (out) => ticks(out, 2),
  walk: (out) => ticks(out, 8),
  rain(out) {
    bed(out, [[900, 0.5, 0.35, 0.1], [2400, 0.5, 0.7, 0.12], [5200, 0.7, 0.4, 0.12]]);
    for (let t = 0; t < 8.3; t += between(0.001, 0.009))
      hiss(out, t, 0.012, between(2400, 6200), 1.6, between(0.1, 1) ** 3 * 1.3, knock);
  },
  // Thin roofs answer each drop with their own short note.
  patter(out) {
    bed(out, [[700, 0.6, 0.35, 0.1], [1700, 0.7, 0.3, 0.1]]);
    for (let t = 0; t < 7.1; t += between(0.002, 0.03)) {
      const force = between(0.1, 1) ** 2;
      hiss(out, t, 0.016, between(1100, 2400), 2, force, knock);
      tone(out, t, 0.045, between(430, 760), 420, 0.35 * force, knock);
    }
  },
  street: (out) => echo(out, 2.1, 6, 3200),
  hall: (out) => echo(out, 0.72, 11, 2400),
};
function ticks(out, count) {
  const step = out.length / sampleRate / count;
  for (let i = 0; i < count; i++) {
    tone(out, i * step + 0.01, 0.05, 1240, 1190, 0.6, knock);
    tone(out, i * step + 0.01, 0.022, 2870, 2700, 0.16, knock);
  }
}
// Impulse response: a few early walls, then a tail that loses its treble.
function echo(out, decay, walls, treble) {
  const n = out.length >> 1, span = n / sampleRate;
  for (let ear = 0; ear < 2; ear++) {
    const side = out.subarray(ear * n, (ear + 1) * n);
    let low = 0;
    for (let i = 0; i < n; i++) {
      const t = i / sampleRate;
      const k = 1 - Math.exp((-tau * treble * Math.exp((-1.6 * t) / span)) / sampleRate);
      low += k * (noise() - low);
      side[i] = low * ease((t - 0.012) / 0.03) * 10 ** ((-3 * t * decay) / 1.9) * ease((span - t) / (0.2 * span)) * 0.5;
    }
    for (let i = 0; i < walls; i++) {
      const t = between(0.011, 0.09);
      hiss(side, t, 0.004, 1500, 0.5, 1.6 * Math.exp(-14 * t), swell);
    }
  }
}

// One take of a short sound, written from the start of `out`.
const vowels = [[720, 1190], [480, 1870], [330, 2260], [490, 870], [340, 1010], [610, 1590]];
const short = {
  // Heel, then the ball of the foot.
  stone(out) {
    const roll = between(0.045, 0.07);
    for (const [t, force] of [[0.004, 1], [roll, 0.55]]) {
      tone(out, t, 0.05, between(170, 210), 110, 0.34 * force, knock);
      hiss(out, t, 0.024, between(900, 1500), 1.6, 1.1 * force, knock);
      hiss(out, t + 0.004, 0.05, between(2600, 3600), 1.2, 0.4 * force, knock);
    }
  },
  // Dry snow crunches: grains break by the hundred as the heel lands and again
  // as the toe pushes off, each a dry tick at a strength of its own. Nothing
  // here swells or slides upwards, or the step turns into suction.
  snow(out) {
    const toe = between(0.13, 0.165);
    for (const [from, span, force] of [[0.004, between(0.075, 0.1), 1], [toe, between(0.09, 0.125), 0.62]]) {
      hiss(out, from, 0.035, 240, 0.8, 0.16 * force, knock);
      for (let t = 0; t < span; t += between(0.0003, 0.0021)) {
        const weight = ease(t / 0.006) * (1 - t / span) ** 0.8;
        hiss(out, from + t, 0.0045, between(2300, 7200), 0.8, force * weight * between(0.12, 1) ** 3 * 2.6, knock);
      }
    }
  },
  gravel(out) {
    tone(out, 0.004, 0.06, 140, 90, 0.4, knock);
    for (let t = 0.004; t < 0.18; t += between(0.002, 0.013))
      hiss(out, t, 0.014, between(1500, 4600), 2.4, between(0.2, 1) ** 2 * (1 - t / 0.2) * 2, knock);
  },
  grass(out) {
    tone(out, 0.004, 0.08, 110, 70, 0.6, knock);
    hiss(out, 0.004, 0.17, 1100, 0.6, 0.35, swell);
    hiss(out, 0.03, 0.15, 3300, 0.8, 0.14, swell);
  },
  wet(out) {
    short.stone(out);
    // Spray thrown aside: fine drops, falling away at once.
    for (let t = 0.012; t < 0.12; t += between(0.001, 0.006))
      hiss(out, t, 0.007, between(3000, 6800), 1, between(0.1, 1) ** 2 * (1 - t / 0.13) ** 2 * 2.8, knock);
  },
  // Wheel across a gap: the thud of the bogie, then ringing rail.
  joint(out) {
    tone(out, 0.002, 0.12, 92, 66, 1, knock);
    tone(out, 0.002, 0.07, between(230, 270), 200, 0.55, knock);
    hiss(out, 0.002, 0.03, between(700, 1000), 1.2, 0.8, knock);
    for (const hz of [1130, 1710]) tone(out, 0.003, 0.12, hz * between(0.98, 1.02), hz, 0.06, knock);
  },
  // A small wave against a quay wall, with trapped air behind it.
  lap(out) {
    const span = between(0.8, 1.25);
    hiss(out, 0.01, span, between(330, 520), 1, 0.4, (t, s) => ease(t / (0.25 * s)) * (1 - t / s) ** 1.6);
    hiss(out, 0.09, span, between(1100, 1700), 0.7, 0.3, (t, s) => ease(t / (0.3 * s)) * (1 - t / s) ** 2);
    for (let t = 0.12; t < span; t += between(0.02, 0.17)) bubble(out, t, between(330, 900), between(0.06, 0.3) * (1 - 0.6 * t / span));
  },
  // Herring gull: a rounded cry that leaps up and falls away, repeated.
  gull(out, take) {
    const base = [980, 1090, 900, 1030, 1150][take], count = [1, 4, 2, 6, 3][take];
    let t = 0.02;
    for (let i = 0; i < count; i++) {
      const span = count === 1 ? 0.95 : between(0.24, 0.32) + (i ? 0 : 0.2);
      const level = count > 3 ? 0.55 + 0.45 * swell(i + 0.8, count) : 1 - 0.12 * i;
      cry(out, t, span, base * between(0.97, 1.03), level * 0.6);
      t += span + (count > 3 ? 0.07 : 0.16);
      if (t > 2) break;
    }
  },
  ask: (out) => murmur(out, 176, 6, 1.14),
  reply: (out) => murmur(out, 118, 4, 0.88),
  air(out) {
    hiss(out, 0.01, 0.72, 2600, 0.5, 0.8, (t, s) => ease(t / 0.03) * Math.exp(-3.4 * t) * ease((s - t) / 0.2));
    hiss(out, 0.01, 0.5, 900, 0.7, 0.35, (t, s) => ease(t / 0.05) * Math.exp(-5 * t) * ease((s - t) / 0.2));
    tone(out, 0.52, 0.12, 130, 90, 0.4, knock);
  },
  latch(out) {
    tone(out, 0.004, 0.1, between(170, 200), 110, 0.8, knock);
    hiss(out, 0.004, 0.035, between(900, 1200), 1.2, 0.8, knock);
    hiss(out, 0.075, 0.03, between(1500, 1900), 1.4, 0.35, knock);
  },
  // Door leaves run on a small electric drive.
  drive(out) {
    const along = held(0.12, 0.22);
    for (const [k, level] of [[1, 0.5], [2, 0.3], [3.02, 0.12]]) tone(out, 0.01, 0.92, 172 * k, 205 * k, level, along);
    hiss(out, 0.01, 0.92, 720, 0.9, 0.35, along);
  },
  pips(out) {
    for (let i = 0; i < 4; i++) {
      tone(out, 0.01 + i * 0.27, 0.13, 1320, 1320, 0.6, held(0.012, 0.05));
      tone(out, 0.01 + i * 0.27, 0.13, 2640, 2640, 0.07, held(0.012, 0.05));
    }
  },
  chime(out) {
    for (const [t, hz] of [[0.01, 660], [0.3, 880]]) for (const [k, level] of [[1, 0.6], [2, 0.12], [3, 0.03]])
      tone(out, t, 1.1, hz * k, hz * k, level, struck);
  },
  // The gong under the cab floor, struck twice.
  bell(out) {
    for (const t of [0.01, 0.31]) {
      for (const [hz, level, span] of [[742, 0.5, 1.45], [748, 0.3, 1.2], [1496, 0.26, 0.9], [2085, 0.16, 0.6], [2930, 0.07, 0.4]])
        tone(out, t, span, hz, hz, level, struck);
      hiss(out, t, 0.02, 1900, 1, 0.25, knock);
    }
  },
  // Brakes blow off their air once the bus stands.
  release(out, take) {
    const hz = [1900, 2500][take];
    hiss(out, 0.01, 0.82, hz, 0.5, 0.8, (t, s) => ease(t / 0.02) * Math.exp(-6 * t) * ease((s - t) / 0.3));
    hiss(out, 0.01, 0.3, 480, 0.8, 0.4, (t, s) => ease(t / 0.02) * Math.exp(-9 * t) * ease((s - t) / 0.1));
  },
  horn(out) {
    for (const [hz, level] of [[392, 0.4], [494, 0.34], [784, 0.16], [988, 0.12], [1176, 0.06]])
      tone(out, 0.01, 0.34, hz * 0.985, hz, level, held(0.03, 0.12));
  },
};
function cry(out, at, span, base, level) {
  const n = Math.round(span * sampleRate), start = Math.round(at * sampleRate);
  let phase = 0, rough = 0;
  for (let i = 0; i < n; i++) {
    const u = i / n;
    // Up fast, a short plateau, then a long fall.
    const pitch = base * (0.74 + 0.42 * ease(u / 0.16) - 0.36 * ease((u - 0.3) / 0.7));
    rough += 0.06 * (noise() - rough);
    phase += (tau * pitch * (1 + 0.05 * rough)) / sampleRate;
    const throat = 0.35 + 0.65 * swell(u, 1);
    let y = 0;
    for (let k = 1; k <= 5; k++) y += (Math.sin(k * phase + 0.4 * k) * [0.55, 1, 0.55, 0.24, 0.08][k - 1] * throat ** (k - 1));
    out[start + i] += 0.42 * level * y * ease(u / 0.08) * ease((1 - u) / 0.45) * (1 + 0.5 * rough);
  }
}
// Speech without words, as it reaches you from across a pavement: a voice
// through two moving resonances, with the consonants worn away.
function murmur(out, base, syllables, turn) {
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
const loudness = { snow: 0.42, grass: 0.5, lap: 0.6, gull: 0.7, ask: 0.6, reply: 0.6, air: 0.6, release: 0.6, drive: 0.5 };

export function synthesize(name) {
  const pcm = new Float32Array(sampleCount(name));
  seed = 1 + pcm.length * 7;
  if (name !== "cues") loops[name](pcm);
  else for (const [kind, list] of Object.entries(cues)) list.forEach(({ at, seconds }, take) => {
    const start = Math.round(at * sampleRate);
    const part = pcm.subarray(start, start + Math.round(seconds * sampleRate));
    seed = 1 + start * 13;
    short[kind](part, take);
    level(part, loudness[kind] ?? 0.8);
    // Whatever still rings is let down to true silence at the cut.
    for (let i = 0, n = 220; i < n; i++) part[part.length - 1 - i] *= ease(i / n);
  });
  let sum = 0;
  for (const s of pcm) sum += s * s;
  // Loops leave here equally loud, so the mix is written in one scale.
  if (name === "wait" || name === "walk") level(pcm, 0.6);
  else if (name === "street" || name === "hall") for (let i = 0, k = Math.sqrt(2 / sum); i < pcm.length; i++) pcm[i] *= k;
  else if (name !== "cues") level(pcm, 0.83, 0.115 / Math.sqrt(sum / pcm.length));
  return pcm;
}
function level(pcm, most, gain = Infinity) {
  let peak = 1e-9;
  for (const s of pcm) peak = Math.max(peak, Math.abs(s));
  const k = Math.min(gain, most / peak);
  for (let i = 0; i < pcm.length; i++) pcm[i] *= k;
}
if (typeof WorkerGlobalScope !== "undefined" && self instanceof WorkerGlobalScope) {
  for (const name of Object.keys(soundGroups[self.name])) {
    const pcm = synthesize(name);
    self.postMessage({ name, pcm, sampleRate }, [pcm.buffer]);
  }
  self.close();
}
