// Use signed travel along the body axis. This stays stationary while the
// feed holds its last report and ignores lateral map-matching corrections.
export function updateWheel(state, x, z, yaw) {
  if (state.x !== undefined) {
    const travelled =
      (x - state.x) * Math.sin(yaw) + (z - state.z) * Math.cos(yaw);
    if (Math.abs(travelled) < 4)
      state.angle = (state.angle + travelled / 0.533) % (Math.PI * 2);
  }
  state.x = x;
  state.z = z;
  return state.angle;
}

// A small two-handed steering correction inferred from body yaw.
// Position snaps, held observations and gaps must not twist the wrists.
export function steering(state, yaw, time, travel) {
  const dt = time - state.time;
  const delta = yaw - state.yaw;
  state.time = time;
  state.yaw = yaw;
  if (!(dt >= 0 && dt < 0.4) || travel >= 4) return (state.steer = 0);
  if (!dt) return state.steer;
  const turn = Math.atan2(Math.sin(delta), Math.cos(delta));
  const target =
    travel > 0.0001 && Math.abs(turn) < 0.15
      ? 0.34 * Math.tanh((3.9 * turn) / Math.max(dt * 1.6, travel))
      : 0;
  return (state.steer += (target - state.steer) * -Math.expm1(-dt * 6));
}
