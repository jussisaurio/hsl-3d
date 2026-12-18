// HFP drst is aggregate. A one means at least one door is open.
export function doorLabel(value) {
  return value === 1 ? "Door open" : value === 0 ? "Doors closed" : "";
}

// Do not play catch-up sounds on first observation, after a stale
// interval or when the same vehicle begins a different service.
export function doorChange(previous, v) {
  if (
    !previous ||
    previous.line !== v.line ||
    previous.to !== v.to ||
    !(v.time > previous.time && v.time - previous.time <= 3) ||
    !(v.speed >= 0 && v.speed <= 1) ||
    !Number.isFinite(v.speed)
  )
    return;
  if (previous.doors === 0 && v.doors === 1) return "open";
  if (previous.doors === 1 && v.doors === 0) return "close";
}

// HFP reports acceleration, not a brake switch. Ignore low-speed noise.
// The live sampler already clears acceleration for stale and future fixes.
export function slowing(v, mode = v.mode) {
  return (
    (mode === "bus" || mode === "tram") &&
    Number.isFinite(v.speed) &&
    v.speed >= 0.7 &&
    Number.isFinite(v.acceleration) &&
    v.acceleration <= -0.65
  );
}
