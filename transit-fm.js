// One looping bar per chord. GPS reports choose the density of each part.
// Sample at bar boundaries so the performance never changes halfway through a beat.
export const tracks = [
  ["bus", "Drums", "#7cc9ff"],
  ["train", "Bass", "#cba5ff"],
  ["tram", "Bells", "#75edbc"],
  ["metro", "Keys", "#ffb371"],
  ["ferry", "Horn", "#76e3f6"],
];
const patterns = [
  [0, 4, 2, 6, 7, 3, 5, 1],
  [0, 5, 3, 6, 2, 7, 1, 4],
  [2, 6, 1, 4, 7, 3, 5, 0],
  [0, 5, 3, 7, 2, 6, 4, 1],
  [0, 6, 3, 5, 2, 7, 4, 1],
];
export function score(vehicles, time, previous = [], random = Math.random) {
  return tracks.map(([mode], i) => {
    const old = previous[i]?.id;
    let service = null,
      n = 0;
    for (const v of vehicles) {
      if (
        v.mode !== mode ||
        !(v.speed >= 0) ||
        !Number.isFinite(v.speed) ||
        !(time - v.time >= 0 && time - v.time < 9)
      )
        continue;
      if (v.id === old) {
        service = v;
        break;
      }
      if (v.speed > 0 && random() * ++n < 1) service = v;
    }
    const speed = service ? Math.round(service.speed * 3.6) : 0;
    const beats = service
      ? Math.min(
          [8, 5, 6, 4, 2][i],
          [3, 1, 1, 1, 1][i] + Math.floor(speed / [10, 14, 9, 20, 20][i]),
        )
      : 0;
    return {
      id: service?.id,
      line: service?.line,
      speed,
      steps: patterns[i].slice(0, beats),
    };
  });
}
const chords = [
  [45, 52, 55, 60, 64, 71],
  [41, 48, 57, 60, 64, 67],
  [38, 45, 53, 60, 64, 69],
  [40, 47, 55, 59, 62, 69],
];
export function station(api, paint, failed) {
  let ctx,
    bus,
    echo,
    noise,
    clock,
    next,
    step = 0,
    bar = 0,
    bpm = 92,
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
  function note(i, t, c) {
    if (i === 0) {
      if (step === 0 || step === 4) {
        const kick = tone(t, 35, 0.28, 0.3, "sine", 0.004);
        kick.frequency.setValueAtTime(138, t);
        kick.frequency.exponentialRampToValueAtTime(47, t + 0.068);
      } else tap(t, step === 2 || step === 6);
    }
    if (i === 1) {
      const root = c[step === 3 ? 1 : 0] - 12 + (step === 6 ? 12 : 0);
      tone(t, root, 0.62, 0.19);
      tone(t, root + 12, 0.28, 0.034, "triangle");
    }
    if (i === 2) {
      const pitch =
        c[2 + ((step * 3 + bar + String(parts[i].line).length) % 4)] + 12;
      tone(t, pitch, 0.78, 0.067, "sine", 0.006, true);
      tone(t, pitch + 19, 0.16, 0.017);
    }
    if (i === 3)
      for (const m of c.slice(2))
        tone(t, m, 1.35, 0.034, "triangle", 0.047, true);
    if (i === 4) tone(t, c[1], 1.85, 0.055, "triangle", 0.18, true);
  }
  function tick() {
    if (!playing || document.hidden || ctx.state !== "running") return;
    if (next < ctx.currentTime) next = ctx.currentTime + 0.025;
    while (next < ctx.currentTime + 0.115) {
      const state = api.state();
      if (!step || !parts.length)
        parts = score(state.vehicles, state.time, parts);
      const c = chords[bar % 4];
      for (let i = 0; i < parts.length; i++)
        if (!muted.has(i) && parts[i].steps.includes(step)) note(i, next, c);
      paint(parts, step, muted, bpm, state.online);
      next += (30 / bpm) * (step % 2 ? 0.91 : 1.09);
      step = (step + 1) % 8;
      if (!step) bar++;
    }
  }
  function prepare() {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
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
  function sync() {
    clearInterval(clock);
    if (!ctx || disposed) return;
    if (playing && !document.hidden) {
      next = ctx.currentTime + 0.04;
      ctx
        .resume()
        .then(tick)
        .catch(() => {
          if (!disposed) failed();
        });
      clock = setInterval(tick, 42);
    } else ctx.suspend().catch(() => {});
  }
  document.addEventListener("visibilitychange", sync);
  function refresh() {
    const state = api.state();
    parts = score(state.vehicles, state.time);
    paint(parts, -1, muted, bpm, state.online);
  }
  refresh();
  return {
    toggle() {
      try {
        if (!ctx) prepare();
        playing = !playing;
        sync();
        return playing;
      } catch {
        failed();
        return false;
      }
    },
    mute(i) {
      if (muted.has(i)) muted.delete(i);
      else muted.add(i);
      paint(parts, -1, muted, bpm, api.state().online);
    },
    tempo() {
      bpm = bpm === 92 ? 124 : bpm === 124 ? 72 : 92;
      paint(parts, -1, muted, bpm, api.state().online);
    },
    refresh,
    dispose() {
      disposed = true;
      playing = false;
      clearInterval(clock);
      document.removeEventListener("visibilitychange", sync);
      ctx?.close().catch(() => {});
    },
  };
}
