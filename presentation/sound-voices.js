import { cues } from "../domain/sound-layers.js";

// Move a parameter without a click, and leave it alone while it is already
// on its way there. Most of them rest most of the time.
export function glide(param, value, t, tau = 0.09) {
  const last = param.goal;
  if (last !== undefined && Math.abs(value - last) <= 0.004 * Math.abs(last) + 1e-5) return;
  param.goal = value;
  param.setTargetAtTime(value, t, tau);
}
// Only for a voice that nobody can hear at this moment.
export function place(param, value, t) {
  param.goal = value;
  param.cancelScheduledValues(t);
  param.setValueAtTime(value, t);
}
export function lowpass(ctx, hz) {
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.Q.value = 0.4;
  filter.frequency.value = hz;
  // Block-rate is inaudible on these slow moves and costs far less.
  filter.frequency.automationRate = "k-rate";
  return filter;
}

// Echoes are recorded by the worker at its own rate, left ear then right ear.
// A convolver wants the rate of the context.
export function echoBuffer(ctx, recorded) {
  const from = recorded.getChannelData(0), half = from.length >> 1;
  const ratio = recorded.sampleRate / ctx.sampleRate, n = Math.floor((half - 1) / ratio);
  const tail = ctx.createBuffer(2, n, ctx.sampleRate);
  for (let ear = 0; ear < 2; ear++) {
    const to = tail.getChannelData(ear);
    for (let i = 0; i < n; i++) {
      const u = i * ratio, k = Math.floor(u);
      to[i] = (from[ear * half + k] * (1 - u + k) + from[ear * half + k + 1] * (u - k)) * Math.sqrt(ratio);
    }
  }
  return tail;
}

// One vehicle: loops that share a treble filter and a place, and a door to
// the street and another to the cabin for whoever sits inside.
function voice(ctx, buffers, names, street, cabin) {
  const cut = lowpass(ctx, 5000), pan = ctx.createStereoPanner();
  const open = ctx.createGain(), inside = ctx.createGain(), strikes = ctx.createGain();
  inside.gain.value = 0;
  strikes.connect(cut).connect(pan);
  pan.connect(open).connect(street);
  pan.connect(inside).connect(cabin);
  const parts = {};
  for (const name of names) {
    const source = ctx.createBufferSource(), gain = ctx.createGain();
    source.buffer = buffers.get(name);
    source.loop = true;
    gain.gain.value = 0;
    source.connect(gain).connect(cut);
    // Two trams that arrive together must not run in step.
    source.start(0, Math.random() * source.buffer.duration);
    parts[name] = { source, gain };
  }
  return { cut, pan, open, inside, strikes, parts, id: undefined, free: 0 };
}

// A fixed number of voices per kind, built when first needed and kept. A
// vehicle holds its voice until something clearly nearer wants it, and a
// voice is only handed on once it has faded.
const fade = 0.12, silence = 0.7;
export function voicePool(ctx, buffers, names, count, street, cabin, tune) {
  const voices = [];
  function release(v, t) {
    v.id = undefined;
    v.free = t + silence;
    for (const name of names) glide(v.parts[name].gain.gain, 0, t, fade);
    glide(v.strikes.gain, 0, t, 0.05);
  }
  function update(t, sources, context) {
    const near = sources.length > count
      ? sources
          .sort((a, b) => weight(a) - weight(b))
          .slice(0, count)
      : sources;
    for (const v of voices)
      if (v.id !== undefined && !near.some((s) => s.id === v.id)) release(v, t);
    for (const source of near) {
      let v = voices.find((e) => e.id === source.id), fresh = false;
      if (!v) {
        v = voices.find((e) => e.id === undefined && t >= e.free);
        if (!v) {
          if (voices.length >= count) continue;
          voices.push((v = voice(ctx, buffers, names, street, cabin)));
        }
        v.id = source.id;
        v.gear = 0;
        fresh = true;
      }
      tune(v, source, t, fresh ? place : glide, context);
    }
  }
  const weight = (s) => s.d2 * (voices.some((v) => v.id === s.id) ? 0.6 : 1);
  function quiet(t) {
    for (const v of voices) release(v, t);
  }
  return { update, quiet, voices };
}

// Short sounds. The gain, filter and panner of each strip are reused. Only
// the one-shot player itself is new, because Web Audio allows no other way.
// When every strip is busy the sound is left out.
export function shots(ctx, buffers, count, out, bank = cues, name = "cues") {
  const strips = [];
  const last = {};
  function play(cue, at, { level, pan = 0, cut = 9000, rate = 1, take }) {
    const takes = bank[cue];
    if (!(level > 0.0015) || !buffers.has(name)) return 0;
    if (take === undefined) {
      // Never the same take twice running.
      const n = takes.length;
      take = n > 1 ? (last[cue] = ((last[cue] ?? 0) + 1 + Math.floor(Math.random() * (n - 1))) % n) : 0;
    }
    const { at: from, seconds } = takes[take];
    const length = seconds / rate;
    let strip = strips.find((s) => at >= s.until);
    if (!strip) {
      if (strips.length >= count) return 0;
      strip = { gain: ctx.createGain(), cut: lowpass(ctx, 9000), pan: ctx.createStereoPanner(), until: 0 };
      strip.cut.connect(strip.gain).connect(strip.pan).connect(out);
      strips.push(strip);
    }
    strip.until = at + length + 0.02;
    const source = ctx.createBufferSource();
    source.buffer = buffers.get(name);
    source.playbackRate.value = rate;
    strip.gain.gain.setValueAtTime(level, at);
    strip.pan.pan.setValueAtTime(Math.max(-0.95, Math.min(0.95, pan)), at);
    strip.cut.frequency.setValueAtTime(cut, at);
    source.connect(strip.cut);
    source.start(at, from, seconds);
    return length;
  }
  play.dispose = () => {
    for (const { gain, cut, pan } of strips) for (const node of [gain, cut, pan]) node.disconnect();
    strips.length = 0;
  };
  return play;
}
