export const gentle = 2.8; // metres per second squared, as a driver brakes who sees it coming
const ease = 1.2; // metres per second at which he lets the car roll out

// How fast a car may be to come to rest in so many metres, or down to the
// speed of the car ahead. Braking never exceeds the gentle rate.
export function stopping(metres, speed = 0) {
  const v = speed + ease;
  // Too close already: fall back a little instead of stopping dead.
  return metres > 0 ? Math.sqrt(v * v + 2 * gentle * metres) - ease : Math.max(0, speed + metres * 1.5);
}

// How hard this car has to brake for that: no harder than the distance asks.
export function braked(c, limit, metres, speed = 0) {
  if (limit < c.speed) c.force = Math.max(c.force, (c.speed * c.speed - speed * speed) / (2 * Math.max(0.3, metres)));
}
