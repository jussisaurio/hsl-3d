// The arithmetic of a camera crew. Angles in radians, lengths in metres, a
// lens is the vertical field of view in degrees on a wide screen.
const rad = Math.PI / 180;
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const mix = (a, b, k) => a + (b - a) * k;
export const smooth = (t) => (t = clamp(t, 0, 1), t * t * (3 - 2 * t));

// Share of a move after t of its seconds: it gathers speed, runs evenly and
// comes to rest. What waits for the next shot afterwards stands still.
export function travel(t, seconds, ramp = Math.min(2.2, seconds * 0.35)) {
  t = clamp(t, 0, seconds);
  const v = 1 / (seconds - ramp);
  // The integral of a smoothstep, so that the acceleration has no step either.
  const run = (u) => ramp * (u * u * u - 0.5 * u * u * u * u);
  if (t < ramp) return v * run(t / ramp);
  if (t > seconds - ramp) return 1 - v * run((seconds - t) / ramp);
  return v * (t - ramp / 2);
}

// An upright screen sees less to the sides, so it opens the lens.
export function lensFor(fov, aspect) {
  const wide = Math.tan(fov * rad / 2) * clamp((16 / 9) / aspect, 1, 4) ** 0.46;
  return clamp(2 * Math.atan(wide) / rad, 1, 72);
}

// Where to look so that `at` lands on (sx, sy) of the picture, -1 to 1 from
// the left and from the bottom. An upright picture is tall enough for a sky
// above the subject. Without this the street in front fills half of it.
export function compose(out, eye, at, fov, aspect, sx = 0, sy = 0) {
  const dx = at.x - eye.x, dy = at.y - eye.y, dz = at.z - eye.z, flat = Math.hypot(dx, dz) || 1e-3;
  const span = Math.tan(fov * rad / 2);
  // An upright screen has no room for a subject at the side.
  const yaw = Math.atan2(dx, -dz) - Math.atan(sx * Math.min(1, aspect / 1.2) * span * aspect);
  const pitch = clamp(Math.atan2(dy, flat) - Math.atan((sy - 0.3 * Math.max(0, 1 - aspect)) * span), -1.55, 1.2);
  const r = Math.max(20, Math.hypot(flat, dy));
  out.x = eye.x + r * Math.cos(pitch) * Math.sin(yaw);
  out.y = eye.y + r * Math.sin(pitch);
  out.z = eye.z - r * Math.cos(pitch) * Math.cos(yaw);
  return out;
}

// A hand on the tripod. It learns the speed of what it follows, so it neither
// falls behind nor passes the jumps of a position report on to the picture.
// `seconds` is how long it takes to believe a change.
export function follower(seconds) {
  let value, speed = 0;
  return (goal, dt, pace = 0) => {
    if (value === undefined) { speed = pace; return (value = goal); }
    if (!(dt > 0)) return value;
    const keep = Math.exp(-1.6 * dt / seconds), guess = value + speed * dt, miss = goal - guess;
    value = guess + (1 - keep * keep) * miss;
    speed += (1 - keep) ** 2 / dt * miss;
    return value;
  };
}

// The orbit of the map, x, z, distance, elevation and yaw, that has the same
// eye and as nearly as possible the same view. `subject` is a point above the
// ground that the orbit looks at. A map cannot look up at the sky.
export function orbitOf({ eye, aim }, ground) {
  const dx = aim.x - eye.x, dy = aim.y - eye.y, dz = aim.z - eye.z, r = Math.hypot(dx, dy, dz) || 1;
  const ux = dx / r, uy = dy / r, uz = dz / r, flat = Math.hypot(ux, uz) || 1e-6, yaw = Math.atan2(-ux, -uz);
  const at = (t, height) => {
    const x = eye.x + ux * t, z = eye.z + uz * t, rise = Math.max(1.4, eye.y - ground(x, z)), away = Math.max(2, t * flat);
    return { x, z, yaw, distance: Math.max(5.5, Math.hypot(away, rise)), elevation: clamp(Math.atan2(rise, away), 0.02, 1.57), subject: height > 0.05 ? { x, z, height } : undefined };
  };
  let hit;
  for (let t = 4; t < 2200 && !hit; t *= 1.03) if (eye.y + uy * t <= ground(eye.x + ux * t, eye.z + uz * t)) hit = t;
  // From high up the ground in the middle is the natural centre.
  if (hit > 60) return at(hit, 0);
  // Near the ground it turns about something close, or walls get in its way.
  const most = Math.min(hit ?? 80, clamp(5 * (eye.y - ground(eye.x, eye.z)), 12, 80));
  for (const t of [most, 50, 30, 16, 8]) {
    if (t > most) continue;
    const height = eye.y + uy * t - ground(eye.x + ux * t, eye.z + uz * t);
    if (height >= -0.1 && height <= 0.8 * t) return at(t, height);
  }
  if (hit) return at(hit, 0);
  // Nothing but sky or a far horizon in the middle: keep the eye and the bearing.
  const rise = Math.max(1.4, eye.y - ground(eye.x, eye.z)), away = Math.min(2000, rise / Math.tan(0.07));
  return at(away / flat, 0);
}
