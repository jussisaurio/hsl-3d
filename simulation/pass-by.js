import { spring } from "../domain/spring.js";

// After an outage a bus drives its way late, when others already stand on it.
// It goes round them as a driver would: it sees them some metres ahead, takes
// the side that is closer, and comes back behind them.
const degrees = Math.PI / 180, half = 6, wide = 1.25, room = 0.3;
const sight = 20, most = 7, stiffness = 0.3, eager = 0.45, steepest = 0.35, circle = 9, hardest = 3;
const blocked = [];
function gap(pose, others, aside, base) {
  const s = Math.sin(pose.angle * degrees), c = -Math.cos(pose.angle * degrees);
  blocked.length = 0;
  for (const o of others) {
    if (o === pose || o.mode !== "bus" || !(o.pace < 0.3)) continue;
    const dx = o.x - pose.x, dz = o.z - pose.z;
    if (Math.abs(dx) + Math.abs(dz) > 60) continue;
    const turn = (o.angle - pose.angle) * degrees, u = Math.abs(Math.cos(turn)), w = Math.abs(Math.sin(turn));
    const ahead = dx * s + dz * c, across = dz * s - dx * c, long = half + u * half + w * wide, side = wide + room + u * wide + w * half;
    // It is too late to steer once they touch.
    if (Math.abs(ahead) < long - 1 && Math.abs(across - aside) < side - room) return aside;
    if (ahead > -long && ahead < long + sight + 2 * pose.pace) blocked.push(across - side, across + side);
  }
  const free = (a) => { for (let i = 0; i < blocked.length; i += 2) if (a > blocked[i] + 1e-6 && a < blocked[i + 1] - 1e-6) return false; return true; };
  if (free(base)) return base;
  let best = most, chosen = base;
  for (const a of blocked) {
    const cost = Math.abs(a) + 0.3 * Math.abs(a - aside);
    if (Math.abs(a) < most && cost < best && free(a)) { best = cost; chosen = a; }
  }
  return chosen;
}
// The kerb of a stop, as a line through its pole. A bus that halts there stands
// with its flank as far from the pole as a tram does on its rails, although its
// receiver may have it on the pavement or in the middle of the street.
const beside = wide + 1.3, inward = 3.5, outward = 4.5, resting = 0.1;
const at = { offset: 0, ahead: 0 };
function kerb(place, line, stops) {
  let best = 24, found = false;
  for (const p of stops) {
    if (p.mode !== "bus" || Math.abs(p.x - place.x) + Math.abs(p.z - place.z) > 48 || !p.services.includes(line)) continue;
    // Who waits at a stop looks at the street, and the kerb runs on to the right.
    const u = Math.cos(p.angle), w = Math.sin(p.angle), h = place.angle * degrees;
    if (Math.sin(h) * u - Math.cos(h) * w < 0.9) continue;
    const dx = p.x - place.x, dz = p.z - place.z, ahead = dx * u + dz * w, offset = dz * u - dx * w - beside;
    if (ahead < -half - 4 || offset < -inward || offset > outward || Math.abs(ahead) >= best) continue;
    best = Math.abs(ahead);
    at.offset = offset;
    at.ahead = ahead;
    found = true;
  }
  return found;
}
// Looks anew only when a report has come. `halt` is what a stop asks of the
// bus now: metres to the right, and 1 before it stands, 2 while it stands, 3
// when it is about to leave and 4 until it is clear of the stop.
const none = { offset: 0, state: 0 };
function berth({ points, cursor, shown }, pose, stops, halt) {
  const from = points[cursor], still = (p) => p.speed >= 0 && p.speed <= resting;
  let place, state = 0;
  if (!still(from) && halt.state > 1 && Math.hypot(pose.x - halt.x, pose.z - halt.z) < 25) return halt.state === 4 ? halt : { ...halt, state: 4 };
  if (still(from)) {
    place = from.knot ?? from;
    state = points.slice(cursor + 1).some((p) => p.time - from.time < 4 && p.speed > 0.8) ? 3 : 2;
  } else for (let i = cursor + 1; i < points.length && points[i].time - from.time < 14; i++) if (still(points[i])) {
    place = points[i].knot ?? points[i];
    state = 1;
    break;
  }
  // Nobody knows yet whether it halts. Slow and just before a stop, it does.
  if (!place && (shown.pace < 5 || shown.pace < 10 && (halt.state || shown.planned < -0.3))) { place = pose; state = 1; }
  if (!place || !kerb({ x: place.x, z: place.z, angle: place.angle ?? pose.angle }, pose.line, stops)) return none;
  if (place === pose && (at.ahead < 0 || at.ahead > 45)) return none;
  return { offset: at.offset, state, x: place === pose ? undefined : place.x, z: place.z };
}
// Moves the pose of a stream to the side. `others` are the poses around it,
// `stops` the poles near the eye.
export function passBy(stream, pose, others, stops = []) {
  const { shown, points, cursor } = stream;
  // Far away it is moved on without a new look at its way.
  if (!shown || pose.aside) return;
  pose.aside = true;
  const s = (shown.aside ??= { value: 0, speed: 0, time: NaN, halt: none }), dt = shown.time - s.time, steady = dt >= 0 && dt < 1;
  s.time = shown.time;
  if (s.points !== points.length || s.from !== points[cursor] || s.stops !== stops) {
    s.points = points.length;
    s.from = points[cursor];
    s.stops = stops;
    s.halt = stops.length ? berth(stream, pose, stops, s.halt) : none;
  }
  const { offset, state, x, z } = s.halt;
  // Seen for the first time, or after a leap of the clock.
  if (!steady) { s.value = state === 2 ? offset : 0; s.speed = 0; }
  // Late after an outage, or still in one and driving on by itself.
  const base = state === 1 || state === 2 ? offset : 0;
  const target = shown.late > 0 || cursor === points.length - 1 ? gap(pose, others, s.value, base) : base;
  // It blinks to the right before it halts and to the left before it leaves.
  pose.signal = state === 1 && shown.pace > 0.3 ? 1 : state === 3 || state === 4 && shown.pace < 6 ? -1 : 0;
  if (!target && !s.value) return;
  const way = steady ? shown.pace * dt : 0, from = s.value, before = s.speed;
  spring(s, target, state === 1 ? eager : stiffness, way);
  // Not tighter than its circle, and gently at speed. In the metres that are
  // left before a halt it has to come parallel to the kerb.
  const bend = way * Math.min(1 / circle, hardest / Math.max(1, shown.pace) ** 2);
  const left = state !== 1 ? Infinity : x === undefined ? shown.pace ** 2 / 2.4 : Math.hypot(x - shown.x, z - shown.z);
  const steep = Math.min(steepest, left / circle);
  s.speed = Math.max(-steep, before - bend, Math.min(steep, before + bend, s.speed));
  s.value = from + s.speed * way;
  if (!target && Math.abs(s.value) + Math.abs(s.speed) < 2e-3) s.value = s.speed = 0;
  const h = pose.angle * degrees;
  pose.x += Math.cos(h) * s.value;
  pose.z += Math.sin(h) * s.value;
  pose.angle = (pose.angle + Math.atan(s.speed) / degrees + 360) % 360;
}
