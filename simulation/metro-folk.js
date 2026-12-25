import { attendance } from "../domain/attendance.js";
import { toWorld } from "../domain/great-hall.js";
import { doors, doorways, levels, long, short, stair } from "../domain/metro-way.js";
import { props } from "../domain/street-life.js";
import { coats, place, smooth, trace } from "./hall-folk.js";
import { pedestrian } from "./pedestrian-state.js";
import { laneSeed, stream } from "./street-random.js";
import { footpath, newFeet, rideLasts, rideStep } from "./footpath.js";
import { strideOf } from "./walk-cycle.js";

// People between the tunnel under the square and the metro, an estimate like
// everybody else in the streets. Each goes round for ever: down to the platform by
// the escalators that run down, a wait, up by those that run up, a wait in the
// tunnel. So nobody appears or vanishes, and where they are follows from the clock.
const count = 34;
const door = (i) => (doorways[i][0] + doorways[i][1]) / 2;
const downShort = short.lanes.find(({ way }) => way > 0).w, upShort = short.lanes.find(({ way }) => way < 0).w;
const downLong = long.lanes.find(({ way }) => way > 0).w, upLong = long.lanes.filter(({ way }) => way < 0).map(({ w }) => w);
const waiting = [[-22.6, 11.2], [-8, 7.3], [3.5, 11.3], [12, 7.4], [-3, 11.3]];

function round(i, look, p) {
  const [u, w] = waiting[i % waiting.length], home = [u + 2 * look() - 1, w], side = 0.5 * look(), up = upLong[i % upLong.length], out = door(up < 34 ? 0 : up < 36 ? 1 : 4), spot = [-105 - 9 * look(), 31.5 + 8 * look()];
  const compass = [-50 + 14 * look(), 27 + 20 * look()];
  // With the doors to the platform shut they meet somebody on the compass level.
  const lower = doors.open ? [
    { walk: [[short.to - 0.1, downShort], [-28, downShort], [-38, 32.5 + 7 * look()], [-52, 35.5 + look()], [-59.5, downLong], [long.from + 0.1, downLong]] },
    { ride: long, w: downLong, way: 1 },
    { walk: [[long.to - 0.1, downLong], [-96.6, downLong], [-98.2, door(3)], [-100.6, door(3)], [-103, 36], spot] },
    { wait: 15 + 90 * look(), at: spot, turn: look() < 0.5 ? 0 : Math.PI },
    { walk: [spot, [-102.6, out], [-100.6, out], [-98.2, out], [-96.6, up], [long.to - 0.1, up]] },
    { ride: long, w: up, way: -1 },
    { walk: [[long.from + 0.1, up], [-59.5, up], [-50, 38.6 + 2 * look()], [-36, 37.5 + 3 * look()], [-28.4, upShort], [short.to - 0.1, upShort]] },
  ] : [
    { walk: [[short.to - 0.1, downShort], [-28, downShort], [-36, 32.5 + 7 * look()], compass] },
    { wait: 20 + 60 * look(), at: compass, turn: 6 * look() },
    { walk: [compass, [-36, 37.5 + 3 * look()], [-28.4, upShort], [short.to - 0.1, upShort]] },
  ];
  const legs = [
    { wait: 8 + 40 * look(), at: home, turn: w > 9 ? Math.PI : 0 },
    { walk: [home, [-14.9 - side, 10.4], [-14.9 - side, 14], [-14.9 - side, 21], [-15 - side, 31], [-16.4, downShort], [short.from + 0.1, downShort]] },
    { ride: short, w: downShort, way: 1 },
    ...lower,
    { ride: short, w: upShort, way: -1 },
    { walk: [[short.from + 0.1, upShort], [-16.2, upShort], [-13 + side, 32], [-12.7 + side, 21], [-12.7 + side, 14], [-12.7 + side, 10.4], home] },
  ];
  const speed = 1.15 + 0.35 * look();
  p.speed = speed;
  const cycle = strideOf(p);
  let total = 0;
  for (const leg of legs) {
    if (leg.walk) {
      const line = trace(leg.walk);
      leg.path = footpath({ length: line.length, place: (d, out) => place(line, d, out) }, { find: stairAt, height: floorBelow, speed, cycle });
    }
    leg.lasts = leg.path ? leg.path.lasts : leg.ride ? rideLasts(leg.ride) : leg.wait;
    leg.starts = total;
    total += leg.lasts;
  }
  return { legs, total, speed, shift: total * look() };
}
// The floors under a way on foot, and the only stair between two of them.
export function floorBelow([u, w]) {
  if (u < long.to) return levels.platform;
  if (u < short.to) return levels.compass;
  return w < stair.from + stair.steps * stair.tread / 2 ? levels.tunnel : levels.deck;
}
const treads = { p: stair.from + stair.steps * stair.tread, q: stair.from, low: levels.deck, high: levels.tunnel, count: stair.steps, first: 0 };
const stairAt = ([u, w]) => (u > stair.west && u < stair.east ? { flight: treads, a: w } : undefined);

export function createMetroFolk() {
  let people, open;
  const list = [], here = [0, 0], ahead = [0, 0], step = { u: 0, y: 0, settled: 0 };
  const invite = () => Array.from({ length: count }, (_, i) => {
    const look = stream(laneSeed([i, 1982]));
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
    if (open !== doors.open) { open = doors.open; people = invite(); }
    for (const p of people) {
      const { legs, total, speed, shift } = p.way, t = (time + shift) % total;
      let i = legs.length - 1;
      while (legs[i].starts > t) i--;
      const leg = legs[i], since = t - leg.starts;
      let u, w, du = 0, dw = 1, y, walk = 0;
      p.feet = undefined;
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
      } else {
        [u, w] = leg.at; y = floorBelow(leg.at);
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
