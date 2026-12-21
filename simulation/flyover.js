// Keyframes are in projected metres, radians and seconds. Use a periodic
// cubic path so each landmark arrives with continuous camera velocity.
const shots = [
  [153, 333, 224, 0.46, -0.44],
  [150, 344, 169, 0.36, 0.25],
  [185, 338, 217, 0.375, 1.05],
  [325, 370, 461, 0.57, 1.65],
  [607, 408, 494, 0.57, 1.36],
  [731, 412, 287, 0.46, 0.54],
  [732, 397, 216, 0.37, -0.15],
  [728, 445, 302, 0.48, -0.79],
  [729, 699, 464, 0.5, -1.45],
  [623, 747, 441, 0.44, -2.16],
  [432, 739, 310, 0.37, -2.56],
  [257, 646, 455, 0.49, -2.24],
  [196, 417, 480, 0.52, -1.76],
  [147, 277, 339, 0.5, -1.14],
];
const shotSeconds = 5;
export const duration = shots.length * shotSeconds;
export function flyover(seconds) {
  const t = (seconds % duration) / shotSeconds;
  const i = Math.floor(t),
    u = t - i;
  const at = (d) => shots[(i + d + shots.length) % shots.length];
  const a = at(-1),
    b = at(0),
    c = at(1),
    d = at(2);
  const [x, z, distance, elevation, yaw] = b.map(
    (v, k) =>
      v +
      0.5 *
        u *
        (c[k] -
          a[k] +
          u *
            (2 * a[k] -
              5 * v +
              4 * c[k] -
              d[k] +
              u * (3 * (v - c[k]) + d[k] - a[k]))),
  );
  return { x, z, distance, elevation, yaw };
}

// A flyover is a camera animation, independent of the live vehicle clock.
// Ease into flight after scene startup and avoid jumping across a long task.
export function flightClock() {
  let previous,
    running = 0,
    period = 1000 / 60;
  return (now, moving) => {
    const dt = now - previous;
    previous = now;
    if (!moving || !(dt > 0) || dt > 250) {
      running = 0;
      return 0;
    }
    period += 0.1 * (Math.min(dt, 40) - period);
    running += Math.min(dt, 20);
    const t = Math.min(1, running / 650);
    return 0.001 * period * t * t * (3 - 2 * t);
  };
}
