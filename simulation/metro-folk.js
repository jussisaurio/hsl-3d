import { toWorld } from "../domain/great-hall.js";
import { doors, doorways, levels, long, short, stair } from "../domain/metro-way.js";
import { rounds } from "./rounds.js";

// People between the tunnel under the square and the metro, an estimate like
// everybody else in the streets. Each goes round for ever: down to the platform by
// the escalators that run down, a wait, up by those that run up, a wait in the
// tunnel. So nobody appears or vanishes, and where they are follows from the clock.
const count = 34;
const door = (i) => (doorways[i][0] + doorways[i][1]) / 2;
const downShort = short.lanes.find(({ way }) => way > 0).w, upShort = short.lanes.find(({ way }) => way < 0).w;
const downLong = long.lanes.find(({ way }) => way > 0).w, upLong = long.lanes.filter(({ way }) => way < 0).map(({ w }) => w);
const waiting = [[-22.6, 11.2], [-8, 7.3], [3.5, 11.3], [12, 7.4], [-3, 11.3]];

function round(i, look) {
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
  return legs;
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
  let folk, open;
  return function people(time, level) {
    if (open !== doors.open) { open = doors.open; folk = rounds({ count, seed: 1982, legs: round, find: stairAt, height: floorBelow, toWorld }); }
    return folk(time, level);
  };
}
