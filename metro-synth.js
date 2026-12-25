// What one hears of the metro, written once in the synthesis worker. Pitches
// that follow from published figures (wheels of 0.8 m, a gear of 7.44, motors
// with four poles) are worked out in simulation/metro-drive.js. The spectra
// follow measurements in other metros: the noise inside a carriage has its
// peaks at 160 and 800 Hz and falls quickly above 1,250.
import { driveLoops, sampleRate } from "./domain/sound-layers.js";
import { bed, between, ease, held, hiss, knock, murmur, noise, struck, swell, tau, tone } from "./sound-writers.js";

// Lines at whole multiples of `base`, so the loop closes by itself. Each one
// swells and fades a little on its own, as coils and housings do.
function lines(out, base, list, sway = 0.25) {
  const span = out.length / sampleRate;
  for (const [multiple, level] of list) {
    const w = (tau * Math.round(multiple * base * span)) / out.length, phase = between(0, tau);
    const slow = (tau * Math.round(between(1, 5))) / out.length, start = between(0, tau);
    for (let i = 0; i < out.length; i++) out[i] += level * (1 + sway * Math.sin(slow * i + start)) * Math.sin(w * i + phase);
  }
}
// An inverter that switches `pulses` times in each period of the motor current
// shakes the motor beside that multiple and beside twice of it.
function pulses(out, name, count) {
  const list = count === 1
    ? [[6, 1], [12, 0.5], [18, 0.26], [24, 0.14], [2, 0.12]]
    : [[count - 3, 0.3], [count - 1, 0.9], [count + 1, 1], [count + 3, 0.34], [2 * count - 2, 0.3], [2 * count, 0.62],
      [2 * count + 2, 0.3], [3 * count - 1, 0.18], [3 * count + 1, 0.2], [4 * count, 0.12]];
  lines(out, driveLoops[name], list.filter(([k]) => k > 0));
}
// An echo as the sum of bands that die away at rates of their own, in seconds
// to a thousandth of the pressure, after the first few walls.
function room(out, bands, early) {
  const n = out.length >> 1, span = n / sampleRate;
  for (let ear = 0; ear < 2; ear++) {
    const side = out.subarray(ear * n, (ear + 1) * n);
    for (const [hz, q, decay, strength] of bands)
      hiss(side, 0, span, hz, q, strength, (t) => ease((t - 0.008) / 0.03) * 10 ** ((-3 * t) / decay) * ease((span - t) / (0.15 * span)));
    // The bands lean into each other, so the treble needs a filter that shuts.
    let low = 0, soft = 0;
    for (let i = 0; i < n; i++) {
      const k = 1 - Math.exp((-tau * 700 * (1 + 9 * Math.exp((-7 * i) / n))) / sampleRate);
      low += k * (side[i] - low);
      soft += k * (low - soft);
      side[i] = soft;
    }
    for (const [from, to, count, strength] of early) for (let i = 0; i < count; i++) {
      const t = between(from, to);
      hiss(side, t, 0.006, between(500, 1300), 0.6, strength * Math.exp(-9 * t), swell);
    }
  }
}

export const metroLoops = {
  pulse1: (out) => pulses(out, "pulse1", 1),
  pulse3: (out) => pulses(out, "pulse3", 3),
  pulse5: (out) => pulses(out, "pulse5", 5),
  pulse9: (out) => pulses(out, "pulse9", 9),
  pulse15: (out) => pulses(out, "pulse15", 15),
  pulse21: (out) => pulses(out, "pulse21", 21),
  // Splits a steady carrier into the pairs beside it. Never heard by itself.
  beat: (out) => lines(out, driveLoops.beat, [[1, 0.7], [3, 0.45], [5, 0.12]], 0),
  carrier: (out) => lines(out, driveLoops.carrier, [[1, 1], [2, 0.42], [3, 0.1]], 0.1),
  // Teeth in mesh, with the turns of motor and wheel on either side.
  gear(out) {
    lines(out, driveLoops.gear, [[19, 1], [18, 0.34], [20, 0.4], [17, 0.12], [21, 0.14], [38, 0.42], [37, 0.14], [39, 0.16], [57, 0.16], [9.5, 0.1]], 0.35);
    bed(out, [[driveLoops.gear * 19, 7, 0.22, 0.3, 4]]);
  },
  // The fan on the shaft blows through the housing.
  motor(out) {
    lines(out, driveLoops.motor, [[1, 0.35], [2, 0.5], [4, 0.24], [11, 0.32], [22, 0.12]], 0.3);
    bed(out, [[230, 0.9, 0.5, 0.15], [620, 0.8, 0.3, 0.15, 5]]);
  },
  // Several wheels, none perfectly round and none of quite the same size.
  turn(out) {
    for (const size of [1, 1.0278, 0.9722, 1.0556]) for (const [k, strength] of [[1, 1], [2, 0.5], [3, 0.24]])
      lines(out, driveLoops.turn * size, [[k, strength]], 0.2);
  },
  // Through the floor.
  rumble(out) {
    bed(out, [[42, 0.9, 0.7, 0.3, 2], [82, 1, 0.8, 0.25, 3], [160, 1.3, 1, 0.2, 5], [255, 1.2, 0.4, 0.2, 4]]);
  },
  // Wheel on rail.
  wheels(out) {
    bed(out, [[330, 1, 0.42, 0.2, 3], [540, 1.4, 0.7, 0.2, 5], [800, 1.7, 1, 0.2, 4], [1180, 1.6, 0.5, 0.2, 7]]);
  },
  skim(out) {
    bed(out, [[1750, 1.2, 0.8, 0.2, 3], [2700, 1, 0.5, 0.25, 5], [4300, 0.9, 0.24, 0.3, 4]]);
  },
  // Air shut in between the rock and the train.
  boom(out) {
    bed(out, [[38, 1.4, 0.8, 0.4, 3], [63, 1.8, 1, 0.45, 4], [98, 1.6, 0.6, 0.4, 5], [210, 0.9, 0.25, 0.4, 7]]);
  },
  grind(out) {
    bed(out, [[1450, 3, 0.8, 0.6, 7], [2300, 4, 0.6, 0.7, 5], [3600, 2, 0.25, 0.7, 9]]);
  },
  pads(out) {
    bed(out, [[240, 1.2, 0.5, 0.3, 5], [690, 1.6, 1, 0.35, 7], [1350, 1.8, 0.45, 0.4, 4]]);
  },
  vent(out) {
    bed(out, [[125, 0.8, 0.75, 0.05], [320, 0.6, 0.6, 0.05], [760, 0.6, 0.3, 0.05], [2100, 0.6, 0.06, 0.05]]);
    lines(out, 1, [[100, 0.035], [148, 0.03], [296, 0.012]], 0.1);
  },
  // Two pistons that do not strike alike, and the motor that turns them.
  compressor(out) {
    const beats = 2 * Math.round((out.length / sampleRate) * 11.4);
    for (let i = 0; i < beats; i++) {
      const at = (i * out.length) / sampleRate / beats, force = (i % 2 ? 0.72 : 1) * between(0.88, 1.1);
      tone(out, at, 0.06, 96, 78, 0.7 * force, knock);
      hiss(out, at + 0.004, 0.028, 540, 1, 0.3 * force, knock);
    }
    lines(out, 1, [[49, 0.12], [98, 0.2], [196, 0.07]], 0.15);
    bed(out, [[280, 0.8, 0.12, 0.1]]);
  },
  // Escalator: chain rollers on their joints, a step at a time, and a motor.
  stairs(out) {
    const steps = Math.round((out.length / sampleRate) * 1.25);
    for (let i = 0; i < steps; i++) for (let k = 0; k < 3; k++) {
      const at = ((i + k / 3) * out.length) / sampleRate / steps + 0.012 * noise(), force = (k ? 0.45 : 1) * between(0.5, 1.1);
      hiss(out, Math.max(0, at), 0.05, between(520, 800), 1.4, 0.34 * force, knock);
      tone(out, Math.max(0, at), 0.07, 150, 128, 0.22 * force, knock);
    }
    bed(out, [[130, 0.9, 0.6, 0.1], [420, 0.7, 0.4, 0.15, 5], [1300, 0.8, 0.12, 0.2, 4]]);
    lines(out, 1, [[100, 0.08], [150, 0.05], [300, 0.03]], 0.2);
  },
  draught(out) {
    bed(out, [[55, 0.7, 0.8, 0.4, 3], [140, 0.6, 1, 0.45, 4], [390, 0.6, 0.45, 0.5, 5], [1100, 0.6, 0.1, 0.5, 7]]);
  },
  // Rock and concrete swallow the bottom and the air the top. Measured echoes
  // of metro tunnels and stations last longest around 500 Hz.
  tunnel: (out) => room(out, [[70, 0.8, 0.9, 1], [170, 0.8, 1.2, 1], [420, 0.8, 1.3, 0.85], [900, 0.8, 1.2, 0.5], [2100, 0.7, 0.6, 0.2]], [[0.009, 0.06, 9, 1.2]]),
  cavern: (out) => room(out, [[120, 0.7, 1.7, 0.6], [270, 0.8, 2.3, 0.7], [540, 0.8, 2.9, 0.8], [1100, 0.8, 2.3, 0.6], [2300, 0.8, 1.4, 0.36], [4600, 0.8, 0.8, 0.16]], [[0.02, 0.12, 9, 0.8], [0.12, 0.3, 6, 0.6]]),
};

// A tone that closes in a slow curve, for a brake or a flange that grips.
function grip(out, at, span, hz, strength, waver, rough, fall = 0) {
  const start = Math.round(at * sampleRate), n = Math.round(span * sampleRate);
  let phase = 0, drift = 0, bite = 0;
  for (let i = 0; i < n; i++) {
    drift += 0.0009 * (noise() - drift);
    bite += 0.012 * (noise() - bite);
    const t = i / sampleRate;
    phase += (tau * hz * (1 + waver * drift * 90 - fall * (t / span) ** 2)) / sampleRate;
    const hold = Math.max(0, 1 + rough * bite * 14);
    out[start + i] += strength * hold * ease(t / 0.09) * ease((span - t) / (0.35 * span)) * Math.sin(phase + 0.6 * Math.sin(2 * phase));
  }
}

export const metroShort = {
  // One axle over a gap: weight on the sleeper, wheel on steel, ringing rail.
  rail(out) {
    tone(out, 0.002, 0.16, between(72, 84), 50, 1, knock);
    tone(out, 0.002, 0.085, between(165, 200), 140, 0.62, knock);
    hiss(out, 0.002, 0.034, between(620, 900), 1.1, 0.75, knock);
    hiss(out, 0.004, 0.02, between(1700, 2300), 1, 0.22, knock);
    for (const hz of [870, 1420, 2130]) tone(out, 0.003, between(0.12, 0.24), hz * between(0.96, 1.04), hz, 0.035, knock);
  },
  // A panel, a grab rail or a ceiling flap that finds its own beat.
  rattle(out) {
    const hz = between(420, 1500), beat = between(0.011, 0.024);
    let force = between(0.5, 1);
    for (let t = 0.004; t < 0.26 && force > 0.06; t += beat * between(0.75, 1.3), force *= between(0.62, 0.9)) {
      hiss(out, t, 0.012, hz * between(0.9, 1.1), 2.6, force, knock);
      tone(out, t, 0.04, hz * 0.52, hz * 0.5, 0.16 * force, knock);
    }
  },
  // Wheels sing at pitches of their own, one at a time and seldom steadily.
  flange(out, take) {
    const hz = [1180, 1630, 2140, 1390, 2620, 1900][take], span = between(0.8, 1.35);
    grip(out, 0.02, span, hz, 0.4, 0.004, 0.8);
    if (take % 2) grip(out, between(0.1, 0.3), span * 0.7, hz * 1.52, 0.12, 0.004, 1);
    hiss(out, 0.02, span, hz * 1.1, 5, 0.3, swell);
  },
  // Pads that stick and slip on the last metres.
  groan(out, take) {
    const hz = [148, 187, 121, 164][take], span = between(0.7, 1);
    // One dry shaking of the caliper, so all its partials move together.
    let phase = 0, drift = 0, bite = 0;
    for (let i = 0, n = Math.round(span * sampleRate); i < n; i++) {
      const t = i / sampleRate, u = t / span;
      drift += 0.0011 * (noise() - drift);
      bite += 0.02 * (noise() - bite);
      phase += (hz * (1 - 0.24 * u * u + 3.2 * drift)) / sampleRate;
      const slipped = phase % 1, tooth = slipped < 0.8 ? slipped / 0.8 : (1 - slipped) / 0.2;
      out[i + 40] += (tooth - 0.5) * Math.max(0, 0.7 + 6 * bite) * ease(u / 0.3) * ease((1 - u) / 0.22);
    }
    hiss(out, 0.02, span, 760, 1.2, 0.42, swell);
  },
  // The train comes to rest and rocks back on its springs.
  settle(out) {
    tone(out, 0.004, 0.24, 58, 44, 1, knock);
    hiss(out, 0.006, 0.05, 420, 1, 0.4, knock);
    const later = between(0.12, 0.2);
    tone(out, later, 0.14, between(210, 260), 190, 0.24, knock);
    hiss(out, later, 0.03, 950, 1.5, 0.22, knock);
  },
  sigh(out) {
    const hz = between(1500, 2100);
    hiss(out, 0.01, 1.15, hz, 0.5, 0.75, (t, s) => ease(t / 0.025) * Math.exp(-4.2 * t) * ease((s - t) / 0.3));
    hiss(out, 0.01, 0.8, 520, 0.7, 0.35, (t, s) => ease(t / 0.04) * Math.exp(-6 * t) * ease((s - t) / 0.2));
    hiss(out, between(0.55, 0.8), 0.05, 1200, 1.4, 0.14, knock);
  },
  // No description of the real tones was found, so these are plain ones.
  warn(out, series) {
    const [hz, step, beep] = [[890, 0.3, 0.17], [1046, 0.24, 0.12], [1318, 0.2, 0.1]][series];
    for (let t = 0.01; t + beep < 1.3; t += step) for (const [k, strength] of [[1, 0.6], [2, series ? 0.08 : 0.2], [3, series ? 0.03 : 0.12]])
      tone(out, t, beep, hz * k, hz * k, strength, held(0.008, 0.035));
  },
  unlock(out) {
    tone(out, 0.003, 0.07, between(230, 290), 180, 0.6, knock);
    hiss(out, 0.003, 0.025, between(1300, 1700), 1.3, 0.7, knock);
    hiss(out, 0.07, 0.12, 2400, 0.6, 0.22, (t, s) => ease(t / 0.01) * (1 - t / s) ** 2);
  },
  // Leaves on their rollers. The oldest trains push with air, the others
  // turn a spindle.
  slide(out, series) {
    const along = (t, s) => ease(t / 0.18) * ease((s - t) / 0.4), span = 1.55;
    hiss(out, 0.02, span, 480, 0.9, 0.42, along);
    hiss(out, 0.02, span, 1500, 0.8, 0.16, along);
    if (series) {
      const hz = [0, 142, 188][series];
      for (const [k, strength] of [[1, 0.16], [2, 0.15], [4, 0.06], [7, 0.03]]) tone(out, 0.02, span, hz * k * 0.86, hz * k * 1.04, strength, along);
    } else hiss(out, 0.02, span, 2700, 0.6, 0.34, (t, s) => ease(t / 0.05) * Math.exp(-2.2 * t) * ease((s - t) / 0.3));
    for (let t = 0.12; t < 1.5; t += between(0.05, 0.16)) hiss(out, t, 0.02, between(700, 1300), 2, 0.2 * swell(t, 1.6), knock);
  },
  thud(out) {
    tone(out, 0.003, 0.15, between(108, 128), 76, 1, knock);
    hiss(out, 0.003, 0.05, between(360, 470), 1, 0.7, knock);
    hiss(out, 0.03, 0.09, 1500, 0.7, 0.16, knock);
    tone(out, between(0.06, 0.1), 0.09, 215, 190, 0.26, knock);
  },
  // Air pushed ahead of a train, or past the mouth of the tunnel.
  gust(out, take) {
    const rise = [0.5, 0.8, 0.35][take];
    const wave = (t, s) => ease(t / rise) * ease((s - t) / (s - rise)) ** 1.4;
    hiss(out, 0.01, 2.2, 70, 0.8, 0.8, wave);
    hiss(out, 0.01, 2.2, 190, 0.6, 0.7, wave);
    hiss(out, 0.08, 2, 520, 0.6, 0.34, wave);
  },
  // Pressure on the ears: felt more than heard.
  thump(out) {
    tone(out, 0.003, 0.6, 46, 31, 1, (t, s) => ease(t / 0.02) * Math.exp(-5 * t) * ease((s - t) / 0.2));
    hiss(out, 0.003, 0.35, 95, 1, 0.5, (t, s) => ease(t / 0.015) * Math.exp(-9 * t) * ease((s - t) / 0.1));
  },
  voice(out, take) {
    murmur(out, [112, 196, 128, 221, 104, 178, 141, 236, 119][take], [5, 6, 3, 5, 6, 4, 6, 3, 2][take], take % 3 ? 0.88 : 1.12);
  },
  cough(out, take) {
    for (const t of take ? [0.01, 0.29] : [0.01]) {
      hiss(out, t, 0.2, 780, 1.1, 0.8, (u, s) => ease(u / 0.008) * Math.exp(-14 * u) * ease((s - u) / 0.06));
      hiss(out, t, 0.24, 1900, 0.8, 0.3, (u, s) => ease(u / 0.01) * Math.exp(-11 * u) * ease((s - u) / 0.06));
      tone(out, t + 0.02, 0.13, 210, 150, 0.35, struck);
    }
  },
  // A sleeve, a bag, a page.
  rustle(out) {
    for (let t = 0.02; t < 0.7; t += between(0.006, 0.05))
      hiss(out, t, between(0.01, 0.05), between(1500, 4200), 0.8, between(0.1, 1) ** 2 * swell(t, 0.75), swell);
  },
  heel(out) {
    const toe = between(0.05, 0.075);
    for (const [t, force] of [[0.004, 1], [toe, 0.5]]) {
      tone(out, t, 0.05, between(180, 240), 120, 0.3 * force, knock);
      hiss(out, t, 0.02, between(1100, 1900), 1.7, 1.1 * force, knock);
      hiss(out, t + 0.003, 0.04, between(2900, 3800), 1.2, 0.35 * force, knock);
    }
  },
};
export const metroLoudness = { rattle: 0.6, sigh: 0.6, warn: 0.5, slide: 0.55, voice: 0.6, rustle: 0.5, cough: 0.6 };
