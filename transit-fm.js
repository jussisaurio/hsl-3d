import { score, stepsPerBar } from "./domain/transit-score.js";

const tempos = [92, 124, 72];
const chords = [
  [45, 52, 55, 60, 64, 71],
  [41, 48, 57, 60, 64, 67],
  [38, 45, 53, 60, 64, 69],
  [40, 47, 55, 59, 62, 69],
];
export function station(
  api,
  paint,
  failed,
  {
    visibility = document,
    clock = globalThis,
    createContext = () =>
      new (window.AudioContext || window.webkitAudioContext)(),
  } = {},
) {
  let ctx,
    bus,
    echo,
    noise,
    timer,
    revision = 0,
    online,
    next,
    step = 0,
    bar = 0,
    bpm = tempos[0],
    parts = [],
    muted = new Set(),
    playing = false,
    disposed = false;
  function tone(
    at,
    midi,
    length,
    volume,
    type = "sine",
    attack = 0.009,
    send = false,
  ) {
    const osc = ctx.createOscillator(),
      amp = ctx.createGain();
    osc.type = type;
    osc.frequency.value = 440 * 2 ** ((midi - 69) / 12);
    amp.gain.setValueAtTime(0, at);
    amp.gain.linearRampToValueAtTime(volume, at + attack);
    amp.gain.exponentialRampToValueAtTime(0.0001, at + length);
    osc.connect(amp);
    amp.connect(bus);
    if (send) amp.connect(echo);
    osc.start(at);
    osc.stop(at + length + 0.01);
    return osc;
  }
  function tap(at, low) {
    const player = ctx.createBufferSource(),
      amp = ctx.createGain(),
      filter = ctx.createBiquadFilter();
    player.buffer = noise;
    filter.type = "highpass";
    filter.frequency.value = low ? 1700 : 6700;
    amp.gain.setValueAtTime(low ? 0.085 : 0.045, at);
    amp.gain.exponentialRampToValueAtTime(0.0001, at + (low ? 0.18 : 0.08));
    player.connect(filter).connect(amp).connect(bus);
    player.start(at);
  }
  const voices = {
    drums(t) {
      if (step === 0 || step === 4) {
        const kick = tone(t, 35, 0.28, 0.3, "sine", 0.004);
        kick.frequency.setValueAtTime(138, t);
        kick.frequency.exponentialRampToValueAtTime(47, t + 0.068);
      } else tap(t, step === 2 || step === 6);
    },
    bass(t, chord) {
      const root = chord[step === 3 ? 1 : 0] - 12 + (step === 6 ? 12 : 0);
      tone(t, root, 0.62, 0.19);
      tone(t, root + 12, 0.28, 0.034, "triangle");
    },
    bells(t, chord, service) {
      const melody = chord.slice(2);
      const pitch =
        melody[(step * 3 + bar + String(service.line).length) % melody.length] +
        12;
      tone(t, pitch, 0.78, 0.067, "sine", 0.006, true);
      tone(t, pitch + 19, 0.16, 0.017);
    },
    keys(t, chord) {
      for (const m of chord.slice(2))
        tone(t, m, 1.35, 0.034, "triangle", 0.047, true);
    },
    horn(t, chord) {
      tone(t, chord[1], 1.85, 0.055, "triangle", 0.18, true);
    },
  };
  function render(beat = -1) {
    paint({ parts, beat, muted, bpm, online, playing, started: !!ctx });
  }
  function cast(previous) {
    const state = api.state();
    online = state.online;
    parts = score(state, previous);
  }
  function tick() {
    if (!playing || visibility.hidden || ctx.state !== "running") return;
    if (next < ctx.currentTime) next = ctx.currentTime + 0.025;
    while (next < ctx.currentTime + 0.115) {
      if (!step) cast(parts);
      const chord = chords[bar % chords.length];
      for (const { track, steps, offer } of parts)
        if (!muted.has(track.mode) && steps.includes(step))
          voices[track.voice](next, chord, offer.service);
      render(step);
      next += (30 / bpm) * (step % 2 ? 0.91 : 1.09);
      step = (step + 1) % stepsPerBar;
      if (!step) bar++;
    }
  }
  function prepare() {
    ctx = createContext();
    bus = ctx.createGain();
    bus.gain.value = 0.63;
    bus.connect(ctx.destination);
    echo = ctx.createDelay();
    echo.delayTime.value = 0.46;
    const wet = ctx.createGain();
    wet.gain.value = 0.21;
    echo.connect(wet).connect(bus);
    noise = ctx.createBuffer(
      1,
      Math.floor(ctx.sampleRate * 0.2),
      ctx.sampleRate,
    );
    const d = noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  function dispose() {
    if (disposed) return;
    disposed = true;
    playing = false;
    revision++;
    clock.clearInterval(timer);
    visibility.removeEventListener("visibilitychange", sync);
    ctx?.close().catch(() => {});
  }
  function fail(error) {
    if (disposed) return;
    dispose();
    failed(error);
  }
  function sync() {
    const token = ++revision;
    clock.clearInterval(timer);
    if (!ctx || disposed) return;
    if (!playing || visibility.hidden) {
      ctx.suspend().catch(() => {});
      return;
    }
    function advance() {
      if (token !== revision) return;
      try {
        tick();
      } catch (error) {
        fail(error);
      }
    }
    next = ctx.currentTime + 0.04;
    ctx.resume().then(advance, (error) => {
      if (token === revision) fail(error);
    });
    timer = clock.setInterval(advance, 42);
  }
  function refresh() {
    if (disposed) return;
    cast();
    render();
  }
  refresh();
  visibility.addEventListener("visibilitychange", sync);
  return {
    toggle() {
      if (disposed) return;
      try {
        if (!ctx) prepare();
        playing = !playing;
        sync();
        render();
      } catch (error) {
        fail(error);
      }
    },
    mute(mode) {
      if (disposed) return;
      if (muted.has(mode)) muted.delete(mode);
      else muted.add(mode);
      render();
    },
    tempo() {
      if (disposed) return;
      bpm = tempos[(tempos.indexOf(bpm) + 1) % tempos.length];
      render();
    },
    refresh,
    dispose,
  };
}
