const degrees = Math.PI / 180;
const patience = 1.6, effort = 1.2, hardest = 2.7, swerve = 0.12;
// What the picture is off its way, in place, in speed along it and in steering.
export const offset = Object.freeze({ dx: 0, dz: 0, gain: 0, lean: 0 });
// The way was replaced by another while it was on screen. The picture goes on
// from where it is.
export function part(shown, was, now) {
  shown.dx += was.x - now.x;
  shown.dz += was.z - now.z;
  shown.gain += was.pace - now.pace;
  // Nobody drives after a leap like this.
  if (Math.hypot(shown.dx, shown.dz) > 150) Object.assign(shown, offset);
}
// The speed on top of `pace` that closes a gap, a moment later: as fast as it
// can still brake away within the gap.
export function closing(gain, ahead, pace, t, least = -effort, most = effort) {
  const gap = Math.abs(ahead), wanted = -Math.sign(ahead) * Math.min(gap / patience, Math.sqrt(1.4 * effort * gap), 3 + pace / 4);
  return Math.max(-pace, gain + Math.max(least, Math.min(most, (wanted - gain) * 2.5)) * t);
}
// Closes the gap to the way as a driver would: no harder than in service,
// never backwards, and to the side only as far as it moves ahead.
export function rejoin(shown, dt, planned) {
  if (!shown.dx && !shown.dz && !shown.gain && !shown.lean) return;
  // The way may brake by itself just now.
  const least = Math.max(-effort, Math.min(0, -hardest - planned)), most = Math.min(effort, Math.max(0, hardest - planned));
  const s = Math.sin(shown.angle * degrees), c = -Math.cos(shown.angle * degrees);
  let ahead = shown.dx * s + shown.dz * c, aside = shown.dz * s - shown.dx * c;
  for (let left = dt; left > 1e-9; left -= 1 / 60) {
    const t = Math.min(left, 1 / 60);
    shown.gain = closing(shown.gain, ahead, shown.pace, t, least, most);
    ahead += shown.gain * t;
    // The wheel turns in and back again. `lean` is the way aside for each metre.
    const pace = shown.pace + shown.gain, steer = Math.max(-swerve, Math.min(swerve, 0.375 * aside / Math.max(1, pace)));
    shown.lean += (steer - shown.lean) * 1.5 * t * Math.min(1, pace);
    aside -= shown.lean * pace * t;
  }
  shown.angle = (shown.angle - Math.atan(shown.lean) / degrees + 360) % 360;
  if (Math.abs(ahead) + Math.abs(aside) + Math.abs(shown.gain) + Math.abs(shown.lean) < 0.0002) ahead = aside = shown.gain = shown.lean = 0;
  shown.dx = ahead * s - aside * c;
  shown.dz = ahead * c + aside * s;
  shown.x += shown.dx;
  shown.z += shown.dz;
}
