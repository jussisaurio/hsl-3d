import { attendance } from "../domain/attendance.js";
import { props } from "../domain/street-life.js";
import { coats, smooth } from "./hall-folk.js";
import { pedestrian } from "./pedestrian-state.js";
import { laneSeed, stream } from "./street-random.js";
import { footpath, newFeet, slopeHeight, stepsUp } from "./footpath.js";
import { rounds } from "./rounds.js";
import { strideOf } from "./walk-cycle.js";

// People at a metro station above ground, an estimate like everybody else in the
// streets. Most walk between two places on their half of the platform and wait at
// each. The others come up from the street, wait and go down again. Where they
// are follows from the clock, so nobody appears or vanishes.
const count = 26;

// Rounded corners in a, w and height, then the distance from the start.
function line(points) {
  for (let round = 0; round < 2; round++)
    points = [points[0], ...points.slice(1).flatMap((q, i) => [0.2, 0.8].map((t) => q.map((v, k) => points[i][k] + t * (v - points[i][k])))), points.at(-1)];
  const at = [0];
  for (let i = 1; i < points.length; i++) at.push(at[i - 1] + Math.max(1e-6, Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1])));
  return { points, at, length: at.at(-1) };
}
function place({ points, at }, d, out) {
  let i = 1;
  while (i < at.length - 1 && at[i] < d) i++;
  const t = Math.min(1, Math.max(0, (d - at[i - 1]) / (at[i] - at[i - 1] || 1)));
  for (let k = 0; k < 3; k++) out[k] = points[i - 1][k] + t * (points[i][k] - points[i - 1][k]);
  return out;
}

export function platformFolk(at, seed) {
  const { station: { from, to, roof, starts }, halves, level, plan } = at, list = [], here = [0, 0, 0], ahead = [0, 0, 0];
  // Behind the strip along the edge, clear of the benches, and under the roof.
  const spot = (half, look) => {
    const west = starts?.[halves.indexOf(half)] ?? from, a = west + 5 + (Math.min(roof.to, to) - west - 9) * look();
    return [a, half.edge(a) + half.sign * (1.25 + 0.35 * look()), level(a)];
  };
  // Along the platform a way keeps to the bends of its edge.
  const between = (half, p, q) => {
    const n = Math.max(1, Math.ceil(Math.abs(q[0] - p[0]) / 8)), deep = (r) => half.sign * (r[1] - half.edge(r[0]));
    return Array.from({ length: n + 1 }, (_, i) => {
      const t = i / n, a = p[0] + t * (q[0] - p[0]);
      return [a, half.edge(a) + half.sign * (deep(p) + t * (deep(q) - deep(p))), level(a)];
    });
  };
  // The flights as they are drawn: their lowest step lies one riser over the floor.
  const flights = plan.flights.filter(({ belt }) => !belt).map(({ along: [p, q], w, low, high }) => ({ p, q, w, low, high, count: Math.round((high - low) / 0.165), first: 1 }));
  const find = ([a, w, y]) => {
    for (const flight of flights) {
      const x = stepsUp(flight, a);
      if (x > -2.1 && x < flight.count + 2.1 && w > flight.w[0] && w < flight.w[1] && Math.abs(slopeHeight(flight, x) - y) < 0.7) return { flight, a };
    }
  };
  // Corners are cut in height too. Beside a flight the floor is one of its ends.
  const height = ([a, w, y]) => {
    for (const { p, q, low, high } of flights) for (const [end, floor] of [[p, low], [q, high]]) if (Math.abs(a - end) < 2 && Math.abs(floor - y) < 0.7) return floor;
    return y;
  };
  // From the street on one escalator, a wait on the platform and back on another one.
  function ride(i, look) {
    const { belt, belt: { flight, k }, corner: [ca, cw], rooms: [{ floor: street }] } = plan, half = halves[i % 2], way = plan.ways[i % 2], foot = way.at(-1), end = spot(half, look);
    const s = Math.abs(flight.high - street) < 1 ? 1 : -1, near = s > 0 ? flight.from : flight.to, far = s > 0 ? flight.to : flight.from;
    const lane = (d) => flight.lanes.filter((one) => one.way === d).at(-1).w * k, turn = (a, w) => [k * a, k * w], [out, home] = [lane(s), lane(-s)];
    const stood = [ca - 0.8 * look(), cw + (i % 4 < 2 ? 1 : -1) * (1.7 + 0.5 * look())], hall = (w) => [1.6, 0.1].map((d) => [k * (near + d * s), w]);
    const joined = [Math.max(from + 1.5, foot[0] + 2.5 * Math.sign(end[0] - foot[0])), half.edge(foot[0]) + half.sign * 1.45], away = [...way.slice(belt.after).map(([a, w]) => [a, w]), ...between(half, joined, end).map(([a, w]) => [a, w])];
    const step = (w) => [0.1, 0.9].map((d) => [k * (far - d * s), w]), lies = k < 0 ? turn : undefined;
    return [
      { y: street, wait: 5 + 25 * look(), at: stood, turn: Math.PI / 2 },
      { y: street, walk: [stood, ...hall(out)] },
      { ride: flight, w: k * out, way: s, lies },
      { walk: [...step(out), ...away] },
      { wait: 30 + 90 * look(), at: away.at(-1), turn: half.sign > 0 ? Math.PI : 0 },
      { walk: [...away.toReversed(), ...step(home).toReversed()] },
      { ride: flight, w: k * home, way: -s, lies },
      { y: street, walk: [...hall(home).toReversed(), stood] },
    ];
  }
  const riders = plan.belt?.flight.lanes.length > 1 && rounds({ count: Math.ceil(count / 3), seed, legs: ride, find: () => undefined, height: ([a]) => level(Math.max(from, Math.min(to, a))), toWorld: (a, w) => at.world(a, w) });
  const people = Array.from({ length: count }, (_, i) => i).filter((i) => !riders || i % 3).map((i) => {
    const look = stream(laneSeed([i, seed]));
    look();
    const p = pedestrian({
      attendance: attendance(i * 5 + 1), locked: true, ground: 0, phase: look(),
      size: 0.92 + 0.12 * look(), skin: Math.sqrt(look()), hair: look(), choice: look(), coat: coats[Math.floor(look() * coats.length)],
    });
    const side = i % 2, half = halves[side], end = spot(half, look), up = plan.ways[side];
    const start = i % 3 ? spot(half, look) : undefined, foot = up.at(-1);
    const joined = [Math.max(from + 1.5, foot[0] + 2.5 * Math.sign(end[0] - foot[0])), half.edge(foot[0]) + half.sign * 1.45, foot[2]];
    p.idles = look() < 0.6 ? props.phone : props.waiting;
    p.speed = 1.1 + 0.3 * look();
    const way = line(start ? between(half, start, end) : [...up, ...between(half, joined, end)]), path = (length, at) => footpath({ length, place: at }, { find, height, speed: p.speed, cycle: strideOf(p) });
    p.stepping = newFeet();
    p.way = { there: path(way.length, (d, out) => place(way, d, out)), home: path(way.length, (d, out) => place(way, way.length - d, out)), waits: [start ? 40 + 100 * look() : 4 + 10 * look(), 40 + 120 * look()], shift: 2000 * look(), half };
    return p;
  });
  return function folk(_, time, crowd) {
    list.length = 0;
    for (const p of people) {
      const { there, home, waits, shift, half } = p.way, walk = there.lasts, t = (time + shift) % (2 * walk + waits[0] + waits[1]);
      // Out, a wait, back, a wait.
      const back = t >= walk + waits[1], since = back ? t - walk - waits[1] : t, rest = since - walk, path = back ? home : there, d = path.along(since);
      path.place(d, here);
      const near = Math.min(path.length - 0.3, Math.max(0.3, d));
      path.place(near + 0.3, ahead);
      let da = ahead[0], dw = ahead[1];
      path.place(near - 0.3, ahead);
      da -= ahead[0]; dw -= ahead[1];
      // Whoever waits turns to the rails. A quick turn begins and ends each wait.
      const turned = smooth((rest - 0.3) / 1.2) * (1 - smooth((rest - waits[back ? 0 : 1] + 1.2) / 1.2)), walking = Math.min(smooth(since / 0.6), 1 - smooth(rest / 0.5));
      const course = Math.atan2(dw, da), rails = -half.sign * Math.PI / 2 + 0.5 * Math.sin(shift), next = course + (rest > waits[back ? 0 : 1] / 2 ? Math.PI : 0);
      const bend = Math.atan2(Math.sin(rails - next), Math.cos(rails - next)), angle = next + bend * turned;
      const [x, z] = at.world(here[0], here[1]), [x1, z1] = at.world(here[0] + Math.cos(angle), here[1] + Math.sin(angle));
      p.dir = Math.atan2(x1 - x, z1 - z);
      p.dx = Math.sin(p.dir); p.dz = Math.cos(p.dir);
      p.walk = walking; p.rested = 1 - walking;
      p.y = path.step(d, p.feet = p.stepping);
      p.phase = p.feet.phase;
      p.prop = walking < 0.5 ? p.idles : props.none;
      p.vx = p.dx * p.speed * walking; p.vz = p.dz * p.speed * walking;
      p.px = p.ax = x; p.pz = p.az = z; p.ground = 0;
      p.gaze = 0.4 * Math.sin(time * 0.17 + shift) * (1 - walking);
      p.dt = 0; p.time = time;
      p.wanted = p.attendance < crowd;
      list.push(p);
    }
    if (riders) list.push(...riders(time, crowd));
    return list;
  };
}
