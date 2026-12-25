import { attendance } from "../domain/attendance.js";
import { axis, floorAt, innerDoors, archways, porches, toWorld, within } from "../domain/great-hall.js";
import { props } from "../domain/street-life.js";
import { pedestrian } from "./pedestrian-state.js";
import { strideOf } from "./walk-cycle.js";
import { laneSeed, stream } from "./street-random.js";

// People in the great hall of the station: from the square to the trains or
// back, some with a suitcase, and some who wait. Nobody counts them there, so
// they are an estimate like everybody else in the streets. Their places follow
// from the clock alone. At the end of a way they stand for a while and return,
// so nobody appears or vanishes in the hall.
export const coats = [[0.13, 0.165, 0.235], [0.5, 0.12, 0.17], [0.36, 0.34, 0.29], [0.115, 0.12, 0.13], [0.1, 0.28, 0.28], [0.22, 0.3, 0.4], [0.6, 0.58, 0.52], [0.718, 0.32, 0.16]];
const inner = innerDoors.pitch, [westArch, , eastArch] = archways.centres, [westPorch, middlePorch, eastPorch] = porches.map((p) => p.doors);
const west = [[-3.3, 4.2], [-3.3, 1], [axis - inner, -0.4], [axis - inner, -2.3], [-4.7, -5], [-4.5, -12]];
const east = [[2.9, 4.2], [2.9, 1], [axis + inner, -0.4], [axis + inner, -2], [5.8, -2.3], [6.6, -5], [6.4, -9.8]];
const porch = (door) => [[door, -45], [door, -47.4], [door, -56], [door, -58]];
// Local metres of domain/great-hall.js, from the square to the platforms.
export const ways = [
  [[-9, 12], ...west, [-1.6, -21], [axis, -33], [axis, -39], ...porch(middlePorch[0]), [-2.2, -64]],
  [[9, 12.5], ...east, [2.4, -21], [axis, -33], [axis, -39], ...porch(middlePorch[1]), [0.9, -63.5]],
  [[-13, 11], ...west, [-4.6, -22], [westArch, -33], [westArch, -39], ...porch(westPorch[2]), [-15.6, -64.5]],
  [[14, 11.5], ...east, [4.8, -22], [eastArch, -33], [eastArch, -39], ...porch(eastPorch[1]), [15.8, -65]],
  // Somebody waits by the wall of a side arm, then goes for the train.
  [[-15.4, -15.2], [-10, -18], [-4, -26], [westArch, -33], [westArch, -39], ...porch(westPorch[1]), [-17, -64]],
  [[14.8, -24], [9, -22], [4.6, -27], [eastArch, -33], [eastArch, -39], ...porch(eastPorch[0]), [13.6, -64.5]],
  [[7.4, -11], [4, -17], [axis, -27], [axis, -33], [axis, -39], [10, -43.5], [25, -44.5]],
  [[-7.6, 12.5], ...west, [-7, -16], [-14.6, -23.8]],
  // From a bench to the trains, and from one side arm to the other.
  [[-3.6, -10.4], [-5.5, -14], [-1.2, -24], [axis, -33], [axis, -39], [-8, -42.5], [-24, -43.6]],
  [[15.2, -14.6], [8, -17], [-6, -23.5], [-15.2, -21]],
];
// Rounded corners, then a point every so often with its distance from the start.
export function trace(points) {
  for (let round = 0; round < 3; round++)
    points = [points[0], ...points.slice(1).flatMap(([x, z], i) => { const [a, b] = points[i]; return [[a + 0.25 * (x - a), b + 0.25 * (z - b)], [a + 0.75 * (x - a), b + 0.75 * (z - b)]]; }), points.at(-1)];
  const at = [0];
  for (let i = 1; i < points.length; i++) at.push(at[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]));
  return { points, at, length: at.at(-1) };
}
export function place({ points, at }, d, out) {
  let i = 1, j = at.length - 1;
  while (i < j) { const m = (i + j) >> 1; if (at[m] < d) i = m + 1; else j = m; }
  const t = Math.min(1, Math.max(0, (d - at[i - 1]) / (at[i] - at[i - 1] || 1)));
  out[0] = points[i - 1][0] + t * (points[i][0] - points[i - 1][0]);
  out[1] = points[i - 1][1] + t * (points[i][1] - points[i - 1][1]);
  return out;
}
export const smooth = (t) => { const u = Math.min(1, Math.max(0, t)); return u * u * (3 - 2 * u); };
const count = 44, reach = 130;

export function createHallFolk() {
  let people;
  const list = [], here = [0, 0], before = [0, 0], after = [0, 0];
  const lines = ways.map(trace);
  const invite = () => Array.from({ length: count }, (_, i) => {
    const look = stream(laneSeed([i, 1919]));
    look();
    const p = pedestrian({
      attendance: attendance(i * 5 + 2), locked: true, ground: 0, phase: look(),
      size: 0.92 + 0.12 * look(), skin: Math.sqrt(look()), hair: look(), choice: look(), coat: coats[Math.floor(look() * coats.length)],
    });
    const line = lines[i % lines.length], speed = 1.12 + 0.35 * look();
    p.speed = speed;
    p.case = look() < 0.42;
    p.idles = look() < 0.6 ? props.phone : props.waiting;
    // Two waits of their own length, and a way of their own through the crowd.
    p.way = { line, speed, waits: [6 + 45 * look(), 10 + 75 * look()], beside: 0.16 + 0.12 * look(), shift: 1000 * look(), turned: [0.9 * (look() - 0.5), 0.9 * (look() - 0.5)] };
    return p;
  });
  return function folk(eye, time, level) {
    list.length = 0;
    if (Math.hypot(eye.x - 139, eye.z - 370) > reach) return list;
    people ??= invite();
    for (const p of people) {
      const { line, speed, waits, beside, shift, turned } = p.way, walk = line.length / speed;
      const t = (time + shift) % (2 * walk + waits[0] + waits[1]);
      // Out, a wait, back, a wait.
      const back = t >= walk + waits[1], since = back ? t - walk - waits[1] : t, gone = Math.min(line.length, since * speed), rest = since - walk;
      const d = back ? line.length - gone : gone, way = back ? -1 : 1;
      place(line, d, here); place(line, Math.max(0, d - 0.3), before); place(line, Math.min(line.length, d + 0.3), after);
      let du = way * (after[0] - before[0]), dw = way * (after[1] - before[1]);
      const l = Math.hypot(du, dw) || 1;
      du /= l; dw /= l;
      // On the right-hand side. While they stand they turn round towards the hall.
      const aside = beside * smooth(Math.min(gone, line.length - gone) / 2.5);
      const u = here[0] - dw * aside, w = here[1] + du * aside, standing = smooth(rest / 0.8);
      const [x, z] = toWorld(u, w), [x1, z1] = toWorld(u + du, w + dw);
      const wait = waits[back ? 0 : 1], turn = Math.PI * smooth((rest - 1.2) / 1.6) + turned[+back] * smooth((rest - 4) / 2) * (1 - smooth((rest - wait + 3) / 2));
      p.dir = Math.atan2(x1 - x, z1 - z) + turn;
      p.dx = Math.sin(p.dir); p.dz = Math.cos(p.dir);
      p.walk = Math.min(smooth(since / 0.8), 1 - standing);
      p.rested = 1 - p.walk;
      p.phase = (gone / strideOf(p)) % 1;
      p.prop = p.case ? props.luggage : p.walk < 0.5 ? p.idles : props.none;
      p.vx = p.dx * speed * p.walk; p.vz = p.dz * speed * p.walk;
      p.px = p.ax = x; p.pz = p.az = z;
      // Outside the walls the ground of the city carries them.
      p.ground = within(u, w) ? 0 : 1;
      p.y = floorAt(w);
      p.gaze = 0.4 * Math.sin(time * 0.17 + p.phase * 6 + shift) * (1 - p.walk);
      p.dt = 0; p.time = time;
      p.wanted = p.attendance < level;
      list.push(p);
    }
    return list;
  };
}
