import { toWorld } from "../domain/great-hall.js";
import { levels, passage, stair as steps } from "../domain/metro-way.js";
import { arm, armFloor, armShops, exitA, exitB, exitCity, passages, shops } from "../domain/station-tunnel.js";
import { rounds } from "./rounds.js";

// People in the passages round the compass level, an estimate like everybody else: in by
// exit A, round to the deck over the compass level, a wait before a shop, and out again,
// one in three by the escalator of exit B.
// Behind the doors to the street they are not to be seen.
const { stair } = exitA.wells[0].own, count = 18, right = -69.5, left = -68;
const { flight: upB } = exitB.wells[0].own, rideB = { ride: upB, w: upB.lanes[0].w, way: -1, lies: (a, b) => [-b, a] }, middleB = -upB.lanes[0].w;
const waits = [...shops.filter((shop) => shop.floor === levels.deck).map(({ u, look, w }) => [u, w + look * 1.1, look]), [-71.6, 33, 1], [-14.5, 28.2, 1]];
function round(i, look) {
  const near = 0.7 * (look() - 0.5), door = i % 2 ? -66.9 : -69.8, [u, w, facing] = waits[i % waits.length], spot = [u + 2 * look() - 1, w], turn = facing > 0 ? Math.PI : 0;
  const north = 19.4 + near, west = -70.4 + near, south = 51.1 + 0.6 * near, deck = [-19 + near, 27 + 3 * look()];
  const inside = [[door, 2.9], [door, 4], [-68.6, 4.6], [left, 5], [left, 14.8], [-69, 16.8]], outside = [[-70, 16.8], [right, 14.8], [right, 5], [door - 0.2, 4], [door, 2.9]];
  // A shop to the south lies on the long way round, one to the north on the short one.
  const short = [[-24, 19.2], [-20, 21.5]], round = [[-22, south], [-19.5, 47.5], [-14.2, 44], [-14.2, 31]], bend = [[west, 48.8], [west, 51]];
  const there = u > -16 ? [[-66, north], ...short, spot] : u < -70 ? [[west, 21], spot] : w < 30 ? [[-66, north], spot] : [[west, 21], ...bend, [-66, south], spot];
  const on = u > -16 ? [spot, deck] : u < -70 ? [spot, ...bend, [-66, south], ...round, deck] : w < 30 ? [spot, [spot[0] + 2, north], ...short, deck] : [spot, [Math.min(-23, spot[0] + 3), south], ...round, deck];
  return [
    { away: 4 + 25 * look() },
    { walk: [...inside, ...there] },
    { wait: 8 + 40 * look(), at: spot, turn },
    { walk: on },
    { wait: 5 + 20 * look(), at: deck, turn: 6 * look() },
    ...i % 3 === 1 ? [
      { walk: [deck, [-14.2, 31], [-14.2, 44], [-19.5, 47.5], [-22, south], [-64.4, south], [middleB, 51.8], [middleB, upB.to - 0.1]] },
      { ...rideB },
      { walk: [[middleB, upB.from + 0.1], [middleB, 69], [-63.6, 70.2], [-62, 69], [-62, 61], [-62, 59]] },
    ] : [{ walk: [deck, [-20, 21.5], [-24, 19.8], [-66, north], ...outside] }],
  ];
}
const flight = { p: stair.from - stair.steps * stair.tread, q: stair.from, low: levels.deck, high: exitA.street, count: stair.steps, first: 0 };
const onStairA = ([u, w]) => (u < -67 && w < 16.5 ? { flight, a: -w } : undefined);
export const tunnelFolk = () => rounds({
  count, seed: 1967, legs: round, toWorld,
  find: onStairA,
  height: ([u, w]) => (u < -65 && w < 10 ? exitA.street : w > 58 ? exitB.street : levels.deck),
});

// Others go round by the eastern arm: from the passage under the great hall to a shop, on
// to the deck over the compass level and back up the stairs beside it.
const slope = { p: steps.from + steps.steps * steps.tread, q: steps.from, low: levels.deck, high: levels.tunnel, count: steps.steps, first: 0 };
const alongArm = armShops.filter(({ u }) => u >= arm.west);
function loop(i, look) {
  const shop = alongArm[i % alongArm.length], side = 11.3 - shop.look * 0.5 + 0.5 * (look() - 0.5), spot = [shop.u + shop.look * 1.1, shop.w + 2 * look() - 1], home = [[-7.6, 7.6], [15.5, 11], [-9.5, 11.2], [16.5, 7.7]][i % 4], south = 51.1 + 0.4 * (look() - 0.5), up = -13.4 - 1.2 * look();
  return [
    { wait: 8 + 30 * look(), at: home, turn: 6 * look() },
    { walk: [home, [home[0] < 0 ? 5 : 13.5, 9.6], [11.3, 10.6], [11.3, 15], [side, 19], spot] },
    { wait: 8 + 40 * look(), at: spot, turn: shop.look > 0 ? -Math.PI / 2 : Math.PI / 2 },
    { walk: [spot, [side, Math.min(spot[1] + 2, 49.6)], [10.6, 50.6], [8.4, south], [-13, south], [-14.2, 50], [-14.2, 44], [up, 30], [up, 21], [up, 12.6], [up + 0.6, 9.8], home] },
  ];
}
const inArm = (u, w) => u > 9 && w > arm.north;
export const armFolk = () => rounds({
  count: 12, seed: 1973, legs: loop, toWorld,
  find: ([u, w]) => (u > steps.west && u < steps.east && w > passage.south && w < 19 ? { flight: slope, a: w } : undefined),
  height: ([u, w]) => (inArm(u, w) ? armFloor(w) : w < (slope.p + slope.q) / 2 ? levels.tunnel : levels.deck),
});

// And some in the cross passage to Citycenter. Half of them come in by exit A, stand before
// Alko and leave by the escalator into the block, which runs up only. The others wait for
// somebody at its foot and go back to the deck.
const alko = armShops.find(({ name }) => name === "Alko"), y = levels.deck, { flight: upCity } = exitCity.wells[0].own, laneCity = upCity.lanes[0].w, [doorCity, front] = exitCity.doors[0].at(0, 0);
const [linkWest, linkEast] = passages.link, [, , north, south] = passages.cross;
function cityRound(i, look) {
  const near = 0.5 * (look() - 0.5), k = i >> 1, ring = 51.1 + near, out = [linkWest + 1.1 + near / 2, 54], back = [linkEast - 0.9 + near / 2, 54], east = south - 0.9 + near / 2, west = north + 0.9 + near / 2;
  if (i % 2) {
    const home = [-16 - 1.5 * k, 28 + 2 * look()], foot = [33.8 + 0.9 * k, 60.7 + 0.4 * look()];
    return [
      { y, wait: 10 + 20 * look(), at: home, turn: 6 * look() },
      { y, walk: [home, [-14.2, 32], [-14.2, 44], [-14.2, ring], [-12.6, ring], [-8, ring], [out[0], ring], out, [linkWest + 1.3, 59.6], [0, east], [30, east], foot] },
      { y, wait: 30 + 60 * look(), at: foot, turn: 0.6 * look() },
      { y, walk: [foot, [30, west], [2, west], [back[0], west], [back[0], 58], back, [back[0], ring - 0.4], [-6, ring - 0.4], [-12, ring - 0.2], [-13.6, ring - 0.2], [-13.6, 49], [-13.6, 44], [-13.4, 32], home] },
    ];
  }
  const door = k % 2 ? -66.9 : -69.8, spot = [alko.u + 1.1, alko.w + 0.9 * (k - 1)];
  return [
    { away: 4 + 25 * look() },
    { walk: [[door, 2.9], [door, 4], [-68.6, 4.6], [left, 5], [left, 14.8], [-69, 16.8], [-70.6 + near, 21], [-70.6 + near, 48.8], [-69.4, ring], [-60, ring], [-8, ring], [out[0], ring], out, [spot[0], 58.6], spot] },
    { y, wait: 15 + 45 * look(), at: spot, turn: -Math.PI / 2 },
    { y, walk: [spot, [0, east], [35, east], [35.6, 63.6], [36.4, laneCity], [upCity.to - 0.1, laneCity]] },
    { ride: upCity, w: laneCity, way: -1 },
    { y: exitCity.street, walk: [[upCity.from + 0.1, laneCity], [51.8, 64.6], [doorCity, 63], [doorCity, front + 0.9], [doorCity, front - 1]] },
  ];
}
export const cityFolk = () => rounds({ count: 6, seed: 1979, legs: cityRound, toWorld, find: onStairA, height: ([u, w]) => (u < -65 && w < 10 ? exitA.street : y) });
