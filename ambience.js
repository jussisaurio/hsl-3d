import { crowdLevel } from "./crowd-hours.js";
import { heightAt } from "./terrain.js";
import { soundField } from "./simulation/sound-field.js";
import { soundLayers } from "./presentation/sound-layers.js";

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
    loops,
    retryRain = 0,
    failed = false,
    suspendTimer,
    streets,
    active = false;
  let last = -Infinity;
  function fail(error) {
    if (failed) return;
    failed = true;
    clearTimeout(suspendTimer);
    console.warn("Environmental sound unavailable", error);
    streets?.quiet();
    loops?.dispose();
    ctx?.close().catch(() => {});
    active = false;
    button.title = "Environmental sound unavailable";
    button.disabled = true;
    button.setAttribute("aria-pressed", "false");
  }
  function synth(name) {
    return new Worker(new URL("./ambience-synth.js", import.meta.url), {
      type: "module",
      name,
    });
  }
  function prepare() {
    ctx = new Audio({ latencyHint: "playback" });
    filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    master = ctx.createGain();
    master.gain.value = 0;
    filter.connect(master).connect(ctx.destination);
    loops = soundLayers(ctx, filter, synth);
    loops.load("city", fail);
    if (failed) return;
    import("./street-sound.js")
      .then(({ streetSound }) => {
        if (!failed && ctx.state !== "closed")
          streets = streetSound(ctx, filter);
      })
      .catch((error) => console.warn("Street effects unavailable", error));
  }
  function suspend() {
    if (ctx && ctx.state !== "closed") ctx.suspend().catch(() => {});
  }
  function sync() {
    if (failed || !ctx || ctx.state === "closed") return;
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
      if (failed) return;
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
    { vehicles, seated, regional, cars, pedestrians, ride, stop, weather },
  ) {
    if (!active || now - last < 100 || document.hidden) return;
    last = now;
    const { x, y, z } = camera.position;
    const right = camera.matrixWorld.elements;
    const field = soundField(
      { x, y, z, rightX: right[0], rightZ: right[2] },
      vehicles,
      cars,
      crowdLevel(),
      heightAt,
    );
    if (!regional) weather?.sound(field);
    if (field.rain[0] && now >= retryRain) {
      loops.load("rain", (error) => {
        retryRain = performance.now() + 30000;
        console.warn("Rain sound unavailable", error);
      });
    }
    if (regional) streets?.quiet();
    else streets?.update(camera, vehicles, cars, pedestrians, ride, stop);
    const t = ctx.currentTime;
    filter.frequency.setTargetAtTime(seated ? 970 : 10300, t, 0.16);
    for (const [name, { gain, pan, source }] of loops.layers) {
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
