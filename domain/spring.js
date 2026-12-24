// A critically damped spring, solved exactly, so a late frame cannot ring or
// overshoot. It starts and stops without a kink.
export function spring(s, target, stiffness, dt) {
  const d = s.value - target, k = Math.exp(-stiffness * dt);
  const t = (s.speed + stiffness * d) * dt;
  s.speed = (s.speed - stiffness * t) * k;
  return (s.value = target + (d + t) * k);
}
