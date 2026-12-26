import { behind, box, unit } from "../deep-ways.js";

// Entrance B in Merituulentie leads level into the ticket hall. From there a long escalator
// goes down to a room over the northern track and a short one on to the platform.
const down = 1, up = -1, street = 3.67, lobby = -16.2;
const B = { at: [-18.64, -58.33], out: unit(-16, -22.5), street, ground: street }, inner = { at: B.at, out: B.out };
const long = { from: 4.1, to: -32.4, high: street, low: lobby, front: -33.8, north: -21.1, south: -12.9, steel: 2.4, lanes: [{ w: -19.3, way: down }, { w: -17, way: up }, { w: -14.7, way: up }] };
const short = { from: -36.8, to: -24.7, high: lobby, turned: true, front: -23.3, north: -4.1, south: 4.1, steel: 2.4, lanes: [{ w: 2.3, way: down }, { w: 0, way: up }, { w: -2.3, way: up }] };
const west = -42, wide = 3.4;
export const niittykumpu = {
  name: "Niittykumpu", swedish: "Ängskulla", file: "niittykumpu", level: -22,
  site: { x: -9741.39677, z: 443.1418, yaw: 0.6925152 },
  sources: {
    mapped: "OpenStreetMap: platform ways 489603958 and 559493970, long escalator 489603961 (72 s), short escalator 489603959, the room between them 489603960, passage from entrance B 489603962 and 489603966, entrance node 10737974268",
    estimated: "all heights: from the mapped length of both escalators at 30 degrees, 19.9 m and 5.8 m, counted from our ground at the door. The width of all rooms, three steps abreast as photographed, which of them run down",
    pictures: "Wikimedia Commons, Category:Niittykumpu metro station, 2017 to 2024, CC BY-SA 4.0: a black hall with chequered panels, orange to the south and green to the north, walls of steel beside the long escalators, ribbed walls and white columns in the ticket hall",
    left: "entrances A and C lead through a shop, whose rooms we do not have, and our ground at A is the pit of the building site. The platform is mapped 7 m further to the west, under the room over the track: every door of a train opens on ours, its last 4 m stand in the tunnel. It is also up to 0.6 m wider than our rails allow. Lifts",
  },
  hall: {
    within: 1.7, past: { west: 7.6, side: 0.65 }, ends: { west: -33.6, east: 40.6 }, edge: 1.65, beyond: 2.95, vault: { spring: 3.2, rise: 5 },
    lined: { of: ["tiled", "tiles"], upright: true, pitch: 5.6, low: 5.4, each: 5, glow: 3 },
    paint: { rock: [0.045, 0.045, 0.05], wall: [0.07, 0.07, 0.075], stone: [0.46, 0.46, 0.45], floor: [0.56, 0.55, 0.52], tiled: [0.13, 0.46, 0.09], tiles: [0.72, 0.20, 0.08] },
    benches: [-12, 2, 16, 30].map((u) => ({ u, w: 0, long: 2.4, deep: 0.55 })), folk: [12, 18],
  },
  way: {
    paint: { steel: [0.72, 0.71, 0.69], tread: [0.34, 0.34, 0.33], wall: [0.44, 0.44, 0.45], vault: [0.13, 0.13, 0.13], floor: [0.50, 0.49, 0.46], ceiling: [0.74, 0.74, 0.73], column: [0.80, 0.80, 0.79] },
    shafts: [long, short], doors: { B },
    rooms: [
      { skew: 0, points: [[-20.1, behind(inner, 0, -20.1)], [-17.1, behind(inner, 0, -17.1)], [9, -30], [4.6, -30]], floor: street, high: wide, doors: { 0: "B" }, open: [[2, 4.6, 9, wide]] },
      { points: box(long.from, 24, -30, -12.7), floor: street, high: 4.2, open: [[0, 4.6, 9, wide], [3, long.north, long.south, 3.4]], columns: [[14, -24.5], [14, -17.5], [20, -24.5], [20, -17.5]], leaves: [21.6] },
      { points: box(west, long.front, long.north, -4.3), floor: lobby, high: wide, open: [[1, long.north, long.south, 2.9], [2, west, short.from, wide]] },
      { points: box(west, short.from, -4.3, 4.3), floor: lobby, high: wide, open: [[0, west, short.from, wide], [1, short.north, short.south, 3.4]] },
    ],
    signs: [{ at: [23.92, -21, street], way: 1 }],
  },
};
