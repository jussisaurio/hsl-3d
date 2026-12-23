// What a person on the street brings along or does. The figure shader reads
// the same codes, so keep them stable.
export const props = Object.freeze({
  none: 0,
  luggage: 1,
  pram: 2,
  dog: 3,
  phone: 4,
  // Waiting without a phone in hand.
  waiting: 5,
  // Seated in the open, without a shelter's light overhead.
  bench: 6,
  // A paper carrier bag, before Christmas only.
  gifts: 7,
  // Stopped for a chat, with a hand that speaks.
  talk: 8,
});
export const bringsLoad = (prop) => prop > 0 && prop < props.phone;

// Parks and squares as discs [x, z, radius] in metres, from the park areas
// of the map. The station attracts luggage up to a few streets away.
const parks = [
  [370, -40, 230], [-310, -640, 330], [-140, -280, 150], [940, 1990, 300],
  [745, 1370, 170], [-520, -1640, 330], [-120, -1790, 200], [200, -700, 200],
  [-1400, 750, 190], [-1380, -790, 160], [370, 2140, 170], [-300, 1430, 110],
  [340, 735, 55], [450, 738, 55], [560, 742, 55],
];
const squares = [[255, 330, 90], [805, 752, 95]];
const station = [140, 395, 330];
// The Christmas market on Senate Square and the market by the harbour.
const markets = [[735, 530, 300], [805, 752, 220]];
const within = ([u, v, r], x, z) => Math.max(0, 1 - Math.hypot(x - u, z - v) / r);
export const inPark = (x, z) => parks.some((p) => within(p, x, z) > 0);

// Shares of people on their own, and of pairs. All are estimates.
export function streetLife(x, z) {
  const park = inPark(x, z);
  const square = squares.some((p) => within(p, x, z) > 0);
  const travel = Math.min(1, 1.6 * within(station, x, z));
  return {
    luggage: 0.012 + (park ? 0 : 0.17 * travel),
    dog: park ? 0.12 : travel > 0.5 ? 0.008 : 0.032,
    pram: park ? 0.06 : 0.018,
    gifts: 0.17 * Math.min(1, 1.8 * Math.max(...markets.map((p) => within(p, x, z)))),
    child: park ? 0.3 : square ? 0.24 : 0.13,
    couple: park || square ? 0.42 : 0.28,
    // Those who sit, wait or stand at the lights are missing from the lanes.
    elsewhere: park || square || travel ? 0.09 : 0.05,
  };
}
