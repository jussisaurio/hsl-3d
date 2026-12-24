// Sound is off until the visitor asks for it. The button makes the context,
// inside the click that permits it, and only then fetches the rest.
export function installAmbience() {
  const button = document.querySelector("#ambience");
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio || !window.Worker) {
    button.hidden = true;
    return () => {};
  }
  let ctx,
    master,
    failed = false,
    suspendTimer,
    street,
    active = false;
  let last = -Infinity, scene;
  function fail(error) {
    if (failed) return;
    failed = true;
    clearTimeout(suspendTimer);
    console.warn("Environmental sound unavailable", error);
    street?.quiet();
    street?.dispose();
    ctx?.close().catch(() => {});
    active = false;
    button.title = "Environmental sound unavailable";
    button.disabled = true;
    button.setAttribute("aria-pressed", "false");
  }
  function prepare() {
    ctx = new Audio({ latencyHint: "playback" });
    master = outlet(ctx);
    import("./street-sound.js")
      .then(({ streetSound }) => {
        if (failed) return;
        street = streetSound(ctx, master, {
          spawn: (name) => new Worker(new URL("./ambience-synth.js", import.meta.url), { type: "module", name }),
          failed: fail,
        });
      })
      .catch(fail);
  }
  function suspend() {
    if (ctx && ctx.state !== "closed") ctx.suspend().catch(() => {});
  }
  function sync() {
    if (failed || !ctx || ctx.state === "closed") return;
    clearTimeout(suspendTimer);
    if (!active || document.hidden) street?.quiet();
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
      active ? 1 : 0,
      ctx.currentTime,
      active ? 0.5 : 0.026,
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
  return function update(now, camera, frame) {
    if (!active || now - last < 100 || document.hidden) return;
    last = now;
    // A cut in a film: step back while the voices move to the new place.
    if (frame.scene !== scene && scene && ctx.state === "running") {
      master.gain.setTargetAtTime(0.2, ctx.currentTime, 0.04);
      master.gain.setTargetAtTime(1, ctx.currentTime + 0.2, 0.4);
    }
    scene = frame.scene;
    street?.update(camera, frame);
  };
}

// The way out: a volume that starts closed, then a gentle hand on whatever
// comes too close together. Shared with the offline renders of the checks.
export function outlet(ctx) {
  const master = ctx.createGain(), hold = ctx.createDynamicsCompressor(), trim = ctx.createGain();
  master.gain.value = 0;
  hold.threshold.value = -14;
  hold.knee.value = 12;
  hold.ratio.value = 6;
  hold.attack.value = 0.004;
  hold.release.value = 0.3;
  // The compressor raises everything by a fixed amount of its own.
  trim.gain.value = 0.62;
  master.connect(hold).connect(trim).connect(ctx.destination);
  return master;
}
