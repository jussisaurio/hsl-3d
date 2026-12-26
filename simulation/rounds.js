import { attendance } from "../domain/attendance.js";
import { props } from "../domain/street-life.js";
import { footpath, newFeet, rideLasts, rideStep } from "./footpath.js";
import { coats, place, smooth, trace } from "./hall-folk.js";
import { pedestrian } from "./pedestrian-state.js";
import { laneSeed, stream } from "./street-random.js";
import { strideOf } from "./walk-cycle.js";

// People who go round for ever on ways that are known beforehand, below the ground. Where
// they are follows from the clock alone, so nobody appears or vanishes.
// `legs(i, look)` is the round of one of them, a list of
//   { walk: points, y }        on foot; `y` is the floor, else height(point) is asked
//   { ride: flight, w, way }   on an escalator, `way` 1 down and -1 up; `lies(a, b)` turns its
//                              metres into those of the others where they differ
//   { wait: seconds, at, turn, y }
//   { away: seconds }          behind a door, not to be seen
// `find(point)` tells the stair at a point, see footpath.js.
export function rounds({ count, seed, legs: legsOf, find, height, toWorld }) {
  const list = [], here = [0, 0], ahead = [0, 0], step = { u: 0, y: 0, settled: 0 };
  function round(i, look, p) {
    const legs = legsOf(i, look), speed = 1.15 + 0.35 * look();
    p.speed = speed;
    const cycle = strideOf(p);
    let total = 0;
    for (const leg of legs) {
      if (leg.walk) {
        const line = trace(leg.walk);
        leg.path = footpath({ length: line.length, place: (d, out) => place(line, d, out) }, { find, height: leg.y === undefined ? height : () => leg.y, speed, cycle });
      }
      leg.lasts = leg.path ? leg.path.lasts : leg.ride ? rideLasts(leg.ride) : leg.wait ?? leg.away;
      leg.starts = total;
      total += leg.lasts;
    }
    return { legs, total, speed, shift: total * look() };
  }
  const people = Array.from({ length: count }, (_, i) => {
    const look = stream(laneSeed([i, seed]));
    look();
    const p = pedestrian({
      attendance: attendance(i * 7 + 3), locked: true, ground: 0, phase: look(),
      size: 0.92 + 0.12 * look(), skin: Math.sqrt(look()), hair: look(), choice: look(), coat: coats[Math.floor(look() * coats.length)],
    });
    p.idles = look() < 0.6 ? props.phone : props.waiting;
    p.way = round(i, look, p);
    p.stepping = newFeet();
    return p;
  });
  return function folk(time, level) {
    list.length = 0;
    for (const p of people) {
      const { legs, total, speed, shift } = p.way, t = (time + shift) % total;
      let i = legs.length - 1;
      while (legs[i].starts > t) i--;
      const leg = legs[i], since = t - leg.starts;
      if (leg.away) continue;
      let u, w, du = 0, dw = 1, y, walk = 0;
      p.feet = undefined;
      p.still = !!leg.ride;
      if (leg.path) {
        const { length, along, step: tread, place: at } = leg.path, d = along(since);
        at(d, here); at(Math.min(length, d + 0.3), ahead);
        [u, w] = here;
        if (length - d < 0.3) { const back = at(length - 0.3, ahead); du = u - back[0]; dw = w - back[1]; } else { du = ahead[0] - u; dw = ahead[1] - w; }
        y = tread(d, p.feet = p.stepping);
        walk = Math.min(smooth(since / 0.6), smooth((leg.lasts - since) / 0.6));
        p.phase = p.feet.phase;
      } else if (leg.ride) {
        rideStep(leg.ride, leg.way, since, time - since, step);
        u = step.u; y = step.y; w = leg.w + 0.12 * step.settled; du = -leg.way; dw = 0;
        if (leg.lies) { [u, w] = leg.lies(u, w); [du, dw] = leg.lies(du, dw); }
      } else {
        [u, w] = leg.at; y = leg.y ?? height(leg.at);
        const a = leg.turn + 0.35 * Math.sin(time * 0.05 + shift);
        du = Math.sin(a); dw = Math.cos(a);
      }
      const l = Math.hypot(du, dw) || 1, [x, z] = toWorld(u, w), [x1, z1] = toWorld(u + du / l, w + dw / l), dir = Math.atan2(x1 - x, z1 - z);
      p.dir = dir; p.dx = Math.sin(dir); p.dz = Math.cos(dir);
      p.walk = walk; p.rested = 1 - walk;
      p.prop = walk < 0.5 && !leg.ride ? p.idles : props.none;
      p.vx = p.dx * speed * walk; p.vz = p.dz * speed * walk;
      p.px = p.ax = x; p.pz = p.az = z; p.y = y; p.ground = 0;
      p.gaze = 0.4 * Math.sin(time * 0.17 + shift) * (1 - walk);
      p.dt = 0; p.time = time;
      p.wanted = p.attendance < level;
      list.push(p);
    }
    return list;
  };
}
