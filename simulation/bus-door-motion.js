// Feed reports are discrete and may skip states on first sight or resume.
// Never replay a movement after a pause or open a moving vehicle.
export function aperture(states, v, now) {
  const target =
    v.doors === 1 && Number.isFinite(v.speed) && v.speed >= 0 && v.speed <= 1
      ? 1
      : 0;
  let state = states.get(v);
  if (!state) {
    if (!target && v.doors !== 0) return 0;
    state = { value: target, now };
    states.set(v, state);
  }
  const elapsed = now - state.now;
  state.now = now;
  if (!(elapsed >= 0 && elapsed < 0.45)) state.value = target;
  else if (target) state.value = Math.min(1, state.value + elapsed / 1.18);
  else state.value = Math.max(0, state.value - elapsed / 0.98);
  return state.value;
}

// Sample once from the current feed before any vehicle filtering, mesh
// selection or crowd decisions. Both consumers see the same leaf position.
export function createDoorMotion() {
  const states = new WeakMap();
  const open = [];
  function sample(vehicles, now) {
    open.length = 0;
    for (const v of vehicles) {
      if (v.mode !== "bus" && v.mode !== "tram") continue;
      const value = aperture(states, v, now);
      if (v.mode === "bus" && value === 1 && v.doors === 1) open.push(v);
    }
    return open;
  }
  return { sample, value: v => states.get(v)?.value ?? 0 };
}
