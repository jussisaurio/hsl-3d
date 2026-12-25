import { spring } from "../domain/spring.js";

// After an outage a bus drives its way late, when others already stand on it.
// It goes round them as a driver would: it sees them some metres ahead, takes
// the side that is closer, and comes back behind them.
const degrees = Math.PI / 180, half = 6, wide = 1.25, room = 0.3;
const sight = 20, most = 7, stiffness = 0.3, steepest = 0.35, circle = 9, hardest = 3;
const blocked = [];
function gap(pose, others, aside) {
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
  if (free(0)) return 0;
  let best = most, chosen = 0;
  for (const a of blocked) {
    const cost = Math.abs(a) + 0.3 * Math.abs(a - aside);
    if (Math.abs(a) < most && cost < best && free(a)) { best = cost; chosen = a; }
  }
  return chosen;
}
// Moves the pose of a stream to the side. `others` are the poses around it.
export function passBy({ shown, points, cursor }, pose, others) {
  // Far away it is moved on without a new look at its way.
  if (!shown || shown.aside?.time === shown.time) return;
  const s = (shown.aside ??= { value: 0, speed: 0, time: shown.time }), dt = shown.time - s.time;
  s.time = shown.time;
  if (!(dt >= 0 && dt < 1)) s.value = s.speed = 0;
  // Late after an outage, or still in one and driving on by itself.
  const target = shown.late > 0 || cursor === points.length - 1 ? gap(pose, others, s.value) : 0;
  if (!target && !s.value) return;
  const way = shown.pace * Math.max(0, Math.min(dt, 1)), from = s.value, before = s.speed;
  spring(s, target, stiffness, way);
  // Not tighter than its circle, and gently at speed.
  const bend = way * Math.min(1 / circle, hardest / Math.max(1, shown.pace) ** 2);
  s.speed = Math.max(-steepest, before - bend, Math.min(steepest, before + bend, s.speed));
  s.value = from + s.speed * way;
  if (!target && Math.abs(s.value) + Math.abs(s.speed) < 2e-3) s.value = s.speed = 0;
  const h = pose.angle * degrees;
  pose.x += Math.cos(h) * s.value;
  pose.z += Math.sin(h) * s.value;
  pose.angle = (pose.angle + Math.atan(s.speed) / degrees + 360) % 360;
}
