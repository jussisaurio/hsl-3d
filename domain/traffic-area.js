// Simulated traffic is stored by tile. A tour belongs to the tile around its
// middle and may reach into others, so every file comes with its bounds.
// Rows: class, points, cars, lights, fast stretches, stretches on a bridge,
// stretches where other lanes cross.
// Points are decimetres, each but the first as the step from the one before.
export function packTour([grade, xy, ...rest]) {
  return [grade, xy.map((v, i) => (i < 2 ? v : v - xy[i - 2])), ...rest];
}
export function unpackTour([grade, steps, ...rest]) {
  const xy = steps.slice();
  for (let i = 2; i < xy.length; i++) xy[i] += xy[i - 2];
  return [grade, xy, ...rest];
}
export function boundsOf(tours) {
  const box = [Infinity, -Infinity, Infinity, -Infinity];
  for (const [, xy] of tours)
    for (let i = 0; i < xy.length; i += 2) {
      box[0] = Math.min(box[0], Math.floor(xy[i] / 10));
      box[1] = Math.max(box[1], Math.ceil(xy[i] / 10));
      box[2] = Math.min(box[2], Math.floor(xy[i + 1] / 10));
      box[3] = Math.max(box[3], Math.ceil(xy[i + 1] / 10));
    }
  return box;
}
// Metres from a point to the bounds, zero inside.
export function awayFrom([west, east, north, south], x, z) {
  return Math.hypot(Math.max(west - x, 0, x - east), Math.max(north - z, 0, z - south));
}
export const areaPath = (key) => "/traffic/" + key + ".json";
