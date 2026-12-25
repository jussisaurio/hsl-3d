import { spring } from "../domain/spring.js";

const degrees = Math.PI / 180;
const patience = 1.6, effort = 1.2, hardest = 2.4, swerve = 0.12, circle = 9;
// What the picture is off its way: in place, in speed along it, in steering
// (the way aside for each metre ahead) and in where the nose points. The last
// two say how fast the steering turns, and the nose for each metre.
export const offset = Object.freeze({ dx: 0, dz: 0, gain: 0, lean: 0, twist: 0, wheel: 0, wind: 0 });
const nose = { value: 0, speed: 0 };
export const wrap = (a) => ((a + 540) % 360 + 360) % 360 - 180;
// The way was replaced by another while it was on screen. The picture goes on
// from where it is, as fast and in the same direction. `was` is the picture as
// it would be now, `now` the new way.
export function part(shown, was, now, most = 150) {
  const bend = Math.max(-75, Math.min(75, wrap(now.angle - was.course))) * degrees;
  shown.dx = was.x - now.x;
  shown.dz = was.z - now.z;
  shown.lean = Math.tan(bend);
  shown.gain = was.speed * Math.cos(bend) - now.pace;
  shown.twist = wrap(was.angle - now.angle + bend / degrees);
  shown.wheel = shown.wind = 0;
  // Nobody drives after a leap like this.
  if (Math.hypot(shown.dx, shown.dz) > most) Object.assign(shown, offset);
}
// The picture a moment after the last one, had nothing changed.
export function carried(shown, dt, out) {
  const course = shown.angle - shown.twist, way = (shown.speed ?? shown.pace) * dt;
  out.x = shown.x + Math.sin(course * degrees) * way;
  out.z = shown.z - Math.cos(course * degrees) * way;
  out.angle = shown.angle;
  out.course = course;
  out.speed = shown.speed ?? shown.pace;
  return out;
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
  shown.speed = shown.pace;
  if (!shown.dx && !shown.dz && !shown.gain && !shown.lean && !shown.twist && Math.abs(planned) <= hardest) return;
  // The way may brake by itself just now, and harder than any driver.
  const least = Math.max(-effort, -hardest - planned), most = Math.max(least, Math.min(effort, hardest - planned));
  const s = Math.sin(shown.angle * degrees), c = -Math.cos(shown.angle * degrees);
  let ahead = shown.dx * s + shown.dz * c, aside = shown.dz * s - shown.dx * c;
  for (let left = dt; left > 1e-9; left -= 1 / 60) {
    const t = Math.min(left, 1 / 60);
    shown.gain = closing(shown.gain, ahead, shown.pace, t, least, most);
    ahead += shown.gain * t;
    // The wheel turns in and back again.
    const pace = shown.pace + shown.gain, steer = Math.max(-swerve, Math.min(swerve, 0.375 * aside / Math.max(1, pace)));
    const before = Math.hypot(1, shown.lean);
    shown.wheel += ((steer - shown.lean) * 1.5 * Math.min(1, pace) - shown.wheel) * (1 - Math.exp(-10 * t));
    const turn = Math.atan(shown.lean + shown.wheel * t) - Math.atan(shown.lean);
    // Not tighter than its turning circle.
    const tight = pace * before * t / circle;
    shown.lean = Math.tan(Math.atan(shown.lean) + Math.max(-tight, Math.min(tight, turn)));
    // Straightening up takes no speed away.
    shown.gain = pace * before / Math.hypot(1, shown.lean) - shown.pace;
    aside -= shown.lean * pace * t;
    nose.value = shown.twist;
    nose.speed = shown.wind;
    shown.twist = spring(nose, 0, 0.4, pace * t);
    shown.wind = nose.speed;
  }
  if (Math.abs(ahead) + Math.abs(aside) + Math.abs(shown.gain) + Math.abs(shown.lean) + Math.abs(shown.twist) < 0.0002) ahead = aside = shown.gain = shown.lean = shown.twist = shown.wheel = shown.wind = 0;
  shown.angle = (shown.angle - Math.atan(shown.lean) / degrees + shown.twist + 720) % 360;
  shown.speed = (shown.pace + shown.gain) * Math.hypot(1, shown.lean);
  shown.dx = ahead * s - aside * c;
  shown.dz = ahead * c + aside * s;
  shown.x += shown.dx;
  shown.z += shown.dz;
}
// The clock of a late vehicle runs faster until it has caught up: a shorter
// stop, and up to a third quicker on the way.
export const catchUp = 0.33;
export function hasten(shown, dt) {
  const { pace } = shown;
  if (shown.own <= 0.005) shown.haste = 2;
  else {
    const rate = effort / Math.max(1, pace), late = Math.max(0, shown.late), hard = Math.abs(shown.planned);
    // It ends as gently as it began, and yields where the way itself is hard.
    const wanted = Math.min(catchUp, late / 2, Math.sqrt(rate * late), Math.max(0, Math.sqrt(2.4 / Math.max(0.1, hard)) - 1));
    const left = Math.max(0, hardest - hard * (1 + shown.haste) ** 2) / Math.max(1, pace);
    const up = shown.planned > 0 ? Math.min(rate, left) : rate, down = shown.planned < 0 ? Math.min(rate, left) : rate;
    shown.haste += Math.max(-down * dt, Math.min(up * dt, wanted - shown.haste));
  }
  if (shown.late - shown.haste * dt > 0.00001) shown.late -= shown.haste * dt;
  else {
    // The last bit is left as a gap, and rejoin() takes on the speed.
    shown.dx -= Math.sin(shown.angle * degrees) * shown.own * shown.late;
    shown.dz += Math.cos(shown.angle * degrees) * shown.own * shown.late;
    shown.late = shown.haste = 0;
  }
}
