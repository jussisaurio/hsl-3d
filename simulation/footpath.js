import { stanceShare } from "../domain/pedestrian-rig.js";

// How somebody goes along a fixed way, over stairs and on escalators. One rule for
// all of them: every foot stands on one place until it lifts, on a stair that is the
// middle of a whole step. The body rises along the slope and never jumps with the
// steps. Who stands on an escalator belongs to one step and moves exactly as it does.
//
// A flight of stairs is { p, q, low, high, count, first }: where the lowest step
// begins and the highest ends along its axis, the floors that it joins and how many
// steps it has. The lowest step lies `first` risers over the floor, 0 or 1.
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const smooth = (t) => { const u = clamp(t, 0, 1); return u * u * (3 - 2 * u); };
const bent = (t) => (t < -0.5 ? 0 : t < 0.5 ? (t + 0.5) ** 2 / 2 : t);
// The place on a flight counted in steps, the height of one of them, and the slope
// through the middle of all, rounded where it meets the floors.
export const stepsUp = ({ p, q, count }, a) => (a - p) / (q - p) * count;
export const stepHeight = ({ low, high, count, first }, k) => low + (high - low) * clamp(k + first, 0, count) / count;
export const slopeHeight = ({ low, high, count, first }, x) => { const t = x + first - 0.5; return low + (high - low) * (bent(t) - bent(t - count)) / count; };

// Metres a second on a stair, seen from above, and metres before it to slow down.
const climbing = 0.58, ease = 0.9, grain = 0.05, stride = 0.5, beyond = 2;
// The hips stay this part of a tread lower on a stair, or the lower leg could not reach.
const bend = 0.19;

// `line` is a way with { length } and place(d, out). `find(here)` tells the flight at a
// point of it and the place along its axis, as { flight, a }, or nothing. `height(here)`
// is the floor everywhere else. `cycle` is what two steps of this person measure.
export function footpath({ length, place }, { find = () => undefined, height, speed, cycle }) {
  const here = [0, 0, 0], runs = [];
  // Two steps before the first and after the last belong to the stair as well.
  function onStair(d) {
    const on = find(place(d, here)), x = on && stepsUp(on.flight, on.a);
    return on && x >= -beyond && x <= on.flight.count + beyond ? { flight: on.flight, x } : undefined;
  }
  // Every stair is longer than a stride, so a look at each stride finds it.
  for (let d = 0, after = 0; d <= length; d += stride) {
    const found = d >= after && onStair(d);
    if (!found) continue;
    const run = { flight: found.flight, d: [], x: [] };
    let at = Math.max(after, d - stride);
    while (onStair(at)?.flight !== run.flight) at += grain;
    for (let on; at <= length && (on = onStair(at))?.flight === run.flight; at += grain) { run.d.push(at); run.x.push(on.x); }
    runs.push(run);
    after = at;
    d = Math.max(d, Math.floor(at / stride) * stride - stride);
  }
  // Where feet are put down, from beginning to end.
  const holds = [], heights = [], pieces = [];
  const level = (d) => height(place(d, here));
  const put = (d, y) => { holds.push(d); heights.push(y); };
  function walkTo(end) {
    const from = holds.length ? holds.at(-1) : 0, steps = Math.max(1, Math.round((end - from) / (cycle / 2)));
    if (!holds.length) put(0, level(0));
    for (let i = 1; i < steps; i++) { const d = from + (end - from) * i / steps; put(d, level(d)); }
  }
  for (const { flight, d, x } of runs) {
    if (x.length < 2) continue;
    const up = x.at(-1) > x[0] ? 1 : -1, from = Math.min(x[0], x.at(-1)), to = Math.max(x[0], x.at(-1)), on = [];
    for (let k = Math.max(-1, Math.ceil(from - 0.5)); k <= flight.count && k + 0.5 <= to; k++) {
      let i = 1;
      while (i < x.length - 1 && (x[i] - k - 0.5) * up < 0) i++;
      on.push([d[i - 1] + (d[i] - d[i - 1]) * (k + 0.5 - x[i - 1]) / (x[i] - x[i - 1]), stepHeight(flight, k)]);
    }
    if (on.length < 2) continue;
    if (up < 0) on.reverse();
    walkTo(on[0][0]);
    for (const [at, y] of on) if (!holds.length || at > holds.at(-1) + 0.01) put(at, y);
    pieces.push({ flight, d, x });
  }
  walkTo(length);
  put(length, level(length));
  // On the slope of a stair, or on the floor.
  let steep = 0;
  function rise(d) {
    steep = 0;
    for (const { flight, d: at, x } of pieces) if (d >= at[0] && d <= at.at(-1)) {
      const i = Math.min(x.length - 2, Math.floor((d - at[0]) / grain)), t = (d - at[i]) / grain, on = x[i] + t * (x[i + 1] - x[i]);
      steep = Math.abs(flight.q - flight.p) / flight.count * smooth((on + 1.8) / 1.3) * smooth((flight.count + 1.8 - on) / 1.3);
      return slopeHeight(flight, on);
    }
    return level(d);
  }
  // Slower on a stair, with some way to get there.
  const spots = [0], times = [0];
  function reach(d) {
    const from = spots.at(-1), middle = (from + d) / 2;
    if (d <= from) return;
    let far = Infinity;
    for (const { d: at } of pieces) far = Math.min(far, Math.max(at[0] - middle, middle - at.at(-1), 0));
    times.push(times.at(-1) + (d - from) / (climbing + (Math.max(speed, climbing) - climbing) * smooth(far / ease)));
    spots.push(d);
  }
  for (const { d: at } of pieces) {
    const end = Math.min(length, at.at(-1) + ease);
    for (let d = Math.max(0, at[0] - ease); d < end; d += grain) reach(d);
    reach(end);
  }
  reach(length);
  const lasts = times.at(-1);
  function along(since) {
    if (since <= 0) return 0;
    if (since >= lasts) return length;
    let i = 0, j = times.length - 1;
    while (j - i > 1) { const m = (i + j) >> 1; if (times[m] <= since) i = m; else j = m; }
    return spots[i] + (since - times[i]) / (times[j] - times[i]) * (spots[j] - spots[i]);
  }
  // Fills `feet` for the pose: for either foot how far it is in its step, where it
  // stands before or behind the body, how high over or under it and how far down it
  // came to get there. Returns the height of the body.
  function step(d, feet) {
    let i = 0, j = holds.length - 1;
    while (j - i > 1) { const m = (i + j) >> 1; if (holds[m] <= d) i = m; else j = m; }
    const y = rise(d), last = holds.length - 1;
    // Half way through its time on the ground a foot is right under the body.
    const beat = i + (d - holds[i]) / (holds[j] - holds[i]) + stanceShare;
    feet.phase = beat / 2 % 1;
    feet.bend = bend * steep;
    for (let side = 0; side < 2; side++) {
      // The last place this foot was put down. The other foot has the odd ones.
      const k = 2 * Math.floor((beat - side) / 2) + side, a = clamp(k, 0, last), b = clamp(k + 2, 0, last);
      const next = (beat - k) / 2 > stanceShare ? b : a;
      feet.down[side] = Math.max(0, heights[Math.max(0, next - 2)] - heights[next]);
      feet.from[side] = holds[a] - d; feet.to[side] = holds[b] - d;
      feet.low[side] = heights[a] - y; feet.high[side] = heights[b] - y;
    }
    return y;
  }
  return { length, lasts, along, step, place, holds, heights };
}
export const newFeet = () => ({ phase: 0, bend: 0, down: [0, 0], from: [0, 0], to: [0, 0], low: [0, 0], high: [0, 0] });

// Somebody on an escalator, `since` seconds after stepping on at the time `begun`.
// `ride` is a flight of domain/metro-way.js and way 1 for down. Fills
// `out` with the place along u, the height and how far they have settled, 0 to 1.
// They step to the middle of the step that comes by, and off it at the end.
export function rideStep(ride, way, since, begun, out) {
  const { from, to, depth, seconds, speed, height } = ride, lasts = (from - to + 0.2) / speed;
  // The steps are where the clock says, for the picture as for whoever stands on them.
  const first = (way > 0 ? -0.1 : from - to + 0.1) / depth, moved = way * begun / seconds;
  const own = Math.floor(first - moved) + 0.5 + moved + way * since / seconds, linear = first + way * since / seconds;
  const settled = smooth(since / 0.6) * smooth((lasts - since) / 0.6);
  out.u = from - depth * (linear + (own - linear) * settled);
  out.y = height(from - own * depth);
  out.settled = settled;
  return out;
}
export const rideLasts = ({ from, to, speed }) => (from - to + 0.2) / speed;
