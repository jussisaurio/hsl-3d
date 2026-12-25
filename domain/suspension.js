import { spring } from "./spring.js";

// The scanned ground has a kink every few metres and a step where a bridge
// begins. A vehicle has springs. Each height or angle it takes from the ground
// passes through here: a climb is followed without lag, a kink bends the way
// of the body gently, and a step is climbed in a second or two.
// `v.clock` is the time of the pose in seconds. Without one nothing is eased.
const states = new WeakMap(), longest = 0.5;
export function suspend(v, name, target, pace, step = Infinity) {
  const { clock } = v;
  if (clock === undefined) return target;
  let all = states.get(v);
  if (!all) states.set(v, all = {});
  const s = all[name] ??= { value: 0, speed: 0, clock: NaN, last: 0, rate: 0, step: { value: 0, speed: 0 } };
  const dt = clock - s.clock;
  if (dt === 0) return target + s.value + s.step.value;
  const change = target - s.last, leaps = Math.abs(change) > step;
  if (!(dt > 0 && dt < longest)) {
    s.value = s.speed = s.step.value = s.step.speed = 0;
    s.rate = NaN;
  } else {
    // The body goes on for this picture as it did before.
    if (leaps) s.step.value -= change - (s.rate || 0) * dt;
    else {
      const rate = change / dt;
      if (s.rate === s.rate) s.speed -= rate - s.rate;
      s.rate = rate;
    }
    spring(s, 0, pace, dt);
    if (s.step.value) spring(s.step, 0, 2, dt);
    if (Math.abs(s.step.value) + Math.abs(s.step.speed) < 1e-4) s.step.value = s.step.speed = 0;
  }
  s.clock = clock;
  s.last = target;
  return target + s.value + s.step.value;
}
