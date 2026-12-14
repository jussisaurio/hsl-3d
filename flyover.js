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
export const duration = shots.length * 5;
export function flyover(seconds) {
  const t = (seconds % duration) / 5;
  const i = Math.floor(t),
    u = t - i;
  const at = (d) => shots[(i + d + shots.length) % shots.length];
  const a = at(-1),
    b = at(0),
    c = at(1),
    d = at(2);
  return b.map(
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
}
