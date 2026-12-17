import { crowdLevel } from "./crowd-hours.js";
import { heightAt } from "./terrain.js";

const clamp = (x) => Math.min(1, Math.max(0, x));
const offsets = [];
for (const radius of [18, 54, 118]) {
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    offsets.push([radius * Math.cos(a), radius * Math.sin(a)]);
  }
}

// Distances in terrain metres. Project sources onto the camera's right axis
// so steering the cab or rotating the map also turns the sound field.
export function soundField(
  camera,
  vehicles,
  cars,
  activity,
  ground = heightAt,
  pedestrians,
) {
  const { x, y, z } = camera.position;
  const right = camera.matrixWorld.elements;
  const pan = (dx, dz) =>
    (dx * right[0] + dz * right[2]) / Math.sqrt(64 + dx * dx + dz * dz);
  const height = Math.max(0, y - ground(x, z));
  const near = 1 / (1 + (height / 105) ** 2);
  // NLS terrain is zero at sea level. Sample a neighbourhood to hear the
  // waterfront on the quay and blend naturally as the camera crosses a pier.
  let sea = 0,
    shore = 0;
  for (const [dx, dz] of offsets) {
    const wet = clamp(1 - ground(x + dx, z + dz));
    sea += wet;
    shore += wet * pan(dx, dz);
  }
  shore = (0.84 * shore) / Math.max(1, sea);
  sea = clamp(sea / (offsets.length * 0.63));
  const station = 1 / (1 + ((x - 175) ** 2 + (z - 388) ** 2) / 22500);
  const square = 1 / (1 + ((x - 840) ** 2 + (z - 753) ** 2) / 16000);
  const downtown = 1 / (1 + (x * x + z * z) / 3200000);
  const mix = {
    wind: [0.004 + 0.09 * (1 - near) + sea * 0.012, 0],
    surf: [sea * near * 0.47, shore - 0.23],
    swell: [sea * near * 0.32, shore + 0.23],
    city: [
      near *
        (1 - sea) *
        (0.009 + 0.045 * downtown + 0.061 * station) *
        (0.43 + 0.57 * activity),
      pan(141 - x, 425 - z) * station * 0.64,
    ],
    crowd: [
      near * activity * 0.46 * (station + 0.77 * square),
      0.77 * (station > square ? pan(175 - x, 386 - z) : pan(840 - x, 753 - z)),
      1,
    ],
    wheels: [0, 0, 1],
    motor: [0, 0, 1],
    rail: [0, 0, 1],
  };
  function add(channel, gain, direction, rate) {
    const c = mix[channel];
    if (gain <= 0) return;
    const power = c[0] ** 2 + gain ** 2;
    const weight = gain ** 2 / power;
    c[0] = Math.sqrt(power);
    c[1] += weight * (direction - c[1]);
    c[2] += weight * (rate - c[2]);
  }
  function vehicle(v) {
    if (v.mode === "metro" || v.mode === "ferry") return;
    const dx = v.x - x,
      dz = v.z - z,
      d2 = dx * dx + dz * dz;
    if (!(d2 < 14400)) return;
    const direction = pan(dx, dz),
      speed = clamp((v.speed || 0) / 16);
    const level = (v.alpha ?? 1) / (1 + (d2 + height * height) / 420);
    if (v.mode === "train" || v.mode === "tram") {
      add(
        "rail",
        level * (0.075 + speed * 0.63),
        direction,
        0.65 + speed * 0.79,
      );
    } else {
      add(
        "motor",
        level * (0.065 + 0.11 * speed),
        direction,
        0.74 + 0.78 * speed,
      );
      add("wheels", level * 0.21 * speed, direction, 0.72 + 0.5 * speed);
    }
  }
  if (height < 160) {
    vehicles.forEach(vehicle);
    cars?.forEach(vehicle);
    pedestrians?.forEach((p) => {
      if (p.riding) return;
      const dx = p.px - x,
        dz = p.pz - z;
      const d2 = dx * dx + dz * dz + height * height;
      if (d2 < 2500) add("crowd", 0.115 / (1 + d2 / 105), pan(dx, dz), 1);
    });
  }
  for (const entry of Object.values(mix)) {
    entry[0] = Math.min(0.61, entry[0]);
    entry[1] = Math.min(0.94, Math.max(-0.94, entry[1]));
  }
  return mix;
}

export function installAmbience() {
  const button = document.querySelector("#ambience");
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio || !window.Worker) {
    button.hidden = true;
    return () => {};
  }
  let ctx,
    master,
    filter,
    worker,
    suspendTimer,
    streets,
    active = false;
  let last = -Infinity;
  const layers = {};
  function fail(error) {
    console.warn("Environmental sound unavailable", error);
    streets?.quiet();
    worker?.terminate();
    ctx?.close().catch(() => {});
    active = false;
    button.title = "Environmental sound unavailable";
    button.disabled = true;
    button.setAttribute("aria-pressed", "false");
  }
  function prepare() {
    ctx = new Audio({ latencyHint: "playback" });
    filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    master = ctx.createGain();
    master.gain.value = 0;
    filter.connect(master).connect(ctx.destination);
    worker = new Worker(new URL("./ambience-synth.js", import.meta.url), {
      type: "module",
    });
    import("./street-sound.js")
      .then(({ streetSound }) => {
        if (ctx.state !== "closed") streets = streetSound(ctx, filter);
      })
      .catch((error) => console.warn("Street effects unavailable", error));
    worker.onerror = fail;
    worker.onmessage = ({ data: { name, pcm, sampleRate } }) => {
      const buffer = ctx.createBuffer(1, pcm.length, sampleRate);
      buffer.copyToChannel(pcm, 0);
      const source = ctx.createBufferSource(),
        gain = ctx.createGain(),
        pan = ctx.createStereoPanner();
      source.buffer = buffer;
      source.loop = true;
      gain.gain.value = 0;
      source.connect(gain).connect(pan).connect(filter);
      source.start();
      layers[name] = { source, gain, pan };
    };
  }
  function suspend() {
    if (ctx && ctx.state !== "closed") ctx.suspend().catch(() => {});
  }
  function sync() {
    if (!ctx || ctx.state === "closed") return;
    clearTimeout(suspendTimer);
    if (!active || document.hidden) streets?.quiet();
    if (document.hidden) {
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.value = 0;
      suspend();
      return;
    }
    last = -Infinity;
    if (active) ctx.resume().catch(fail);
    else suspendTimer = setTimeout(suspend, 210);
    master.gain.setTargetAtTime(
      active ? 0.82 : 0,
      ctx.currentTime,
      active ? 0.16 : 0.026,
    );
  }
  button.addEventListener("click", () => {
    try {
      if (!ctx) prepare();
      active = !active;
      button.title = active
        ? "Turn off environmental sound"
        : "Turn on environmental sound";
      button.setAttribute("aria-pressed", String(active));
      sync();
    } catch (e) {
      fail(e);
    }
  });
  button.addEventListener("stop-chime", () => {
    if (!active || document.hidden || ctx?.state !== "running") return;
    const start = ctx.currentTime;
    for (const [hz, delay] of [
      [784, 0],
      [587, 0.18],
    ]) {
      const tone = ctx.createOscillator(),
        envelope = ctx.createGain();
      const t = start + delay;
      tone.frequency.value = hz;
      envelope.gain.setValueAtTime(0, t);
      envelope.gain.linearRampToValueAtTime(0.07, t + 0.012);
      envelope.gain.exponentialRampToValueAtTime(0.0001, t + 0.79);
      tone.connect(envelope).connect(master);
      tone.start(t);
      tone.stop(t + 0.8);
    }
  });
  document.addEventListener("visibilitychange", sync);
  return function update(
    now,
    camera,
    vehicles,
    seated,
    regional,
    cars,
    pedestrians,
    ride,
    stop,
  ) {
    if (!active || now - last < 100 || document.hidden) return;
    last = now;
    const field = soundField(
      camera,
      vehicles,
      cars,
      crowdLevel(),
      heightAt,
      pedestrians,
    );
    if (regional) streets?.quiet();
    else streets?.update(camera, vehicles, cars, pedestrians, ride, stop);
    const t = ctx.currentTime;
    filter.frequency.setTargetAtTime(seated ? 970 : 10300, t, 0.16);
    for (const name in layers) {
      const { gain, pan, source } = layers[name];
      const [volume, balance, rate] = field[name];
      gain.gain.setTargetAtTime(
        regional ? 0 : volume * (seated ? 0.66 : 1),
        t,
        0.17,
      );
      pan.pan.setTargetAtTime(balance, t, 0.1);
      if (rate) source.playbackRate.setTargetAtTime(rate, t, 0.18);
    }
  };
}
