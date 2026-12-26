import { flight } from "./metro-way.js";
import { railHeight, trackPoint } from "./metro-line.js";

// The metro stations that are not halls in the rock. Outlines, stairs, lifts and
// entrances: OpenStreetMap, extracts of 25 December 2026. Local metres: `a` runs
// along the platform to the east, `w` to the right of that, heights over the sea.
// Heights follow the rails of metro-line.js, which are an estimate themselves.
export const edge = 1.65; // from the middle of the rails to the platform
export const rise = 1.05; // from the rails to the platform
const clear = 4.35; // from the rails to a roof over them, our estimate

// The survey's roofs stop a walker up to 3.5 m in front of a house: a margin of 1.5 m
// for the camera, in cells of 2 m. So the floor of a hall goes on that far outside.
export const approach = 4.6;

// Rooms are boxes [a0, a1, w0, w1] from `floor` to `top`, so that every line of
// sight meets one inner face, see surface-platforms.js. An opening lies in the
// wall `at` one of the four sides, from p to q along it and from `low` to `high`.
// One that leads into the open is `out`, with panes in it. Its walls outside reach
// down into the ground, or to the `foot` of a room that hangs over it.
const doorHigh = 2.4;
// Running escalators as [middle, way], 1 for down. The slope reaches from `top` to `bottom`,
// `flat` metres of level steps lie before and after it, `half` is half a step's width.
function running({ top, bottom, high, low, flat, lanes, half = 0.5, after = 6 }) {
  const k = Math.sign(top - bottom), line = flight(k * top + flat, k * bottom - flat, high, low, 0.5, lanes.map(([w, way]) => ({ w: k * w, way })));
  return {
    belt: { k, after, flight: { ...line, half } },
    flights: lanes.map(([w, way]) => ({ along: [k * line.end, k * line.begin], w: [w - half, w + half], low, high, belt: way })),
  };
}
function kulosaari() {
  const street = 10.2;
  return {
    name: "Kulosaari", swedish: "Brändö",
    // From the west end of the platform along its middle line (ways 197541555, 197541556).
    origin: [3782.55, -1609], along: [3915.8, -1633.8], from: 0, to: 135.4,
    // The mapped roof over the platform and both tracks. Only its outline and its
    // colour (#b7b1a6) are known: it has to clear the trains, the rest is ours.
    roof: { from: -2.6, to: 94.6, left: -7.8, right: 9.3, over: clear, thick: 0.36 },
    // A room that stands on the platform, drawn with the houses of the map.
    booths: [[95.6, 105.8, -1.75, 1.35]],
    // The hall between the tracks, up to the measured 16.3 m. Its lift is mapped
    // at 8.8 m on the street floor. Our ground is 10 m high at the door.
    build(level) {
      const up = level(-1.9), box = [-31.4, -1.9, -2.7, 2.75];
      // The photographs show two escalators side by side, the map one line.
      const { belt, flights } = running({ top: -8.6, bottom: -14.5, high: up, low: street, flat: 1.3, lanes: [[-1.75, 1], [-0.2, -1]], after: 4 });
      return {
        belt, corner: [-29.4, 0],
        slab: -1.9,
        rooms: [{
          box, floor: street, top: 16.3,
          glazed: [{ at: "a0", p: -2.6, q: 2.65, low: 10.25, high: 15.9, bays: 4, bars: [12.7] }, ...["w0", "w1"].map((at) => ({ at, p: -31.2, q: -2.1, low: 13.9, high: 16.1, bays: 8 }))],
          holes: [
            { at: "a0", p: -1.3, q: 1.3, low: street, high: street + doorHigh, out: true },
            { at: "a1", p: -1.4, q: 1.4, low: up, high: up + doorHigh, out: true },
          ],
        }],
        // Straight up, past a gallery beside their head.
        flights,
        floors: [[-7.3, -1.96, -2.64, 2.69, up], [-14.3, -7.3, 0.95, 2.69, up]],
        rails: [[-14.3, -7.3, 0.95, 0.98, up], [-14.3, -14.27, 0.95, 2.69, up]],
        lifts: [[-16.5, -14.4, 1.0, 2.67, street, up + doorHigh]],
        // Where a walker's middle may be, with the floor there.
        areas: [
          [-31.4 - approach, -30.4, -1.05, 1.05, { along: [-31.4, -31.4 - approach], low: street, high: street - 0.2 }],
          [-31, -16.2, -2.34, 2.39, street],
          ...flights.map(({ along, w: [p, q] }) => [-16.4, -7, p + 0.2, q - 0.2, { along, low: street, high: up }]),
          [-7.2, -2.3, -2.28, 2.33, up],
          [-13.9, -5.4, 1.31, 2.33, up],
          [-2.5, -1.3, -1.15, 1.15, up],
        ],
        // The way from the street to each half of the platform, as [a, w, height].
        ways: [-1, 1].map((s) => [[-30.3, 0.5 * s, street], [-17, -0.2, street], [-14.5, -0.2, street], [-8.6, -0.2, up], [-4.5, 0.5 * s, up], [-1.9, 0.8 * s, up], [1, 1.2 * s, up]]),
      };
    },
    // Photographs of 2011 to 2023: dark steel, greenish panes over a base of grey concrete.
    look: { frame: [0.10, 0.11, 0.12], skin: [0.40, 0.40, 0.40], band: { w: [-1.9, 1.95], h: 3.7, high: 0.62, letter: "A", front: "a0" } },
  };
}

function kalasatama() {
  const street = 4.8, head = 17;
  return {
    name: "Kalasatama", swedish: "Fiskehamnen",
    // The middle between the tracks, with a platform on either side of them
    // (ways 1069671584, 1069671585).
    origin: [2050.5, -1478], along: [2174.2, -1449.65], from: 1, to: 128.2,
    backs: [
      [[1, -8.5], [41.7, -8.7], [41.8, -6.7], [56.2, -6.7], [56.3, -8.8], [128.2, -8.5]],
      [[1, 9.2], [41.7, 9.2], [41.8, 8], [56.2, 8], [56.3, 9.4], [105, 9.4], [105.1, 8.2], [109.2, 8.2], [109.3, 9.5], [128.2, 9.4]],
    ],
    roof: { from: 0, to: 128.3, left: -8.8, right: 9.5, over: clear, thick: 0.36 },
    booths: [],
    // Surveyed walls that give way, as [a0, a1, w0, w1]. They cross the tracks.
    clearing: [[36, 57, -11.2, 12.7]],
    // The hall lies on the street under the tracks. From there a shaft goes up on
    // either side: four flights and a lift. Their outlines are mapped. The survey
    // of the city has one roof over all of them and the tracks, 18.4 m high.
    build(level) {
      const up = level(50), storey = (up - street) / 4, high = street + 3.3;
      const plan = { slab: undefined, rooms: [], flights: [], floors: [], rails: [], lifts: [], areas: [], ways: [], solids: [[36.6, 43, -3.7, 5.2, 2, 10.8], [36.6, 56.4, -10.6, 12.1, 17, 18.4]] };
      plan.rooms.push({
        box: [43, 56.2, -6.7, 8], floor: street, top: high, shell: [43, 56.2, -6.7, 8, 10.8],
        holes: [
          { at: "a1", p: 2.2, q: 4.6, low: street, high: street + doorHigh, out: true },
          { at: "a0", p: -6.3, q: -4.1, low: street, high: street + doorHigh, out: true },
        ],
      });
      plan.areas.push([43.3, 55.9, -6.3, 7.6, street], [55.7, 56.2 + approach, 2.5, 4.3, { along: [56.2, 56.2 + approach], low: street, high: street - 0.4 }], [43 - approach, 43.5, -6, -4.4, { along: [43, 43 - approach], low: street, high: street - 0.4 }]);
      for (const s of [-1, 1]) {
        const wall = s > 0 ? 8 : -6.7, across = (p, q) => [wall + s * p, wall + s * q].sort((x, y) => x - y);
        const room = plan.rooms.length, door = { p: 53.4, q: 55.2 };
        const at = s > 0 ? "w0" : "w1";
        plan.rooms.push({
          box: [47.4, 56, ...across(0.05, 3.75)], floor: street, top: up + 2.9, shell: [41.8, 56.2, ...across(0, 3.95), head],
          holes: [{ at, ...door, low: street, high: street + doorHigh }, { at, ...door, low: up, high: up + doorHigh, out: true }],
        });
        plan.rooms[0].holes.push({ at: s > 0 ? "w1" : "w0", ...door, low: street, high: street + doorHigh, to: room });
        // The landings in the east, with the lift in their outer corner.
        plan.lifts.push([54.5, 55.94, ...across(2.2, 3.7), street, up + 2.8]);
        const landing = (y) => plan.areas.push([53.1, 54.14, ...across(0.46, 3.34), y], [53.1, 55.6, ...across(0.46, 1.84), y]);
        const outer = across(2.0, 3.45), inner = across(0.25, 1.7), run = [49.6, 53.2];
        for (let k = 0; k < 4; k++) {
          // Up to the west on the outer lane, back on the inner one.
          const low = street + k * storey, high = low + storey, along = k % 2 ? run : [run[1], run[0]], w = k % 2 ? inner : outer;
          plan.flights.push({ along, w, low, high });
          plan.areas.push([run[0] - 0.2, run[1] + 0.2, w[0] + 0.2, w[1] - 0.2, { along, low, high }]);
          const side = k % 2 ? [run[1], 55.9] : [47.5, run[0]], [l, r] = across(0.1, 3.7);
          plan.floors.push([...side, l, r, high]);
          if (k % 2) landing(high);
          else plan.areas.push([side[0] + 0.36, side[1] + 0.1, l + 0.36, r - 0.36, high]);
        }
        landing(street);
        const lane = (w) => (w[0] + w[1]) / 2, mid = (door.p + door.q) / 2, [entry] = across(0.9, 0.9), [out] = across(-1.2, -1.2);
        plan.ways.push([
          [55.4, 3.4 - 0.4 * s, street], [mid, out, street], [mid, entry, street], [53.7, lane(outer), street],
          ...plan.flights.slice(-4).flatMap(({ along: [p, q], w, low, high }) => [[p, lane(w), low], [q, lane(w), high], [q + Math.sign(q - p) * 0.7, lane(w), high]]),
          [mid, entry, up], [mid, out, up],
        ]);
        plan.rails.push([run[1], run[1] + 0.03, ...outer, up]);
        for (const y of [street, up]) plan.areas.push([door.p + 0.3, door.q - 0.3, ...across(-0.7, 0.7), y]);
      }
      return plan;
    },
  };
}
// Heights at the stations from Siilitie on are read from the city's laser scan of 2021
// (tasks/open-stations.md): platform, roofs and streets.
function siilitie() {
  const street = 5.6, hall = 10.2, foot = 175, slope = Math.tan(Math.PI / 6), wide = [-0.75, 2.85];
  return {
    name: "Siilitie", swedish: "Igelkottsvägen",
    // One island (ways 560085513, 35696431) and a roof over it and both tracks from 37.7
    // on, whose top lies at 19.6 m. The first 37 m of the platform are open.
    origin: [5772.6, -3380.98], along: [5825.69, -3465.72], from: 0, to: 137.8,
    roof: { from: 37.7, to: 167.8, left: -7.7, right: 10.4, over: 6.8, thick: 0.36 },
    booths: [],
    // The platform goes on as a corridor between the tracks, over a street path. Three
    // escalators lead down to hall A, which lies under the tracks: its roof is at 10.2 m.
    // The map has them from 167.5 to 179.4, which is too short for their height. The roof
    // over them falls from 12.1 m at 168 to 10.2 at 172, so with the usual 30 degrees
    // they reach from 161.3 to 175. Two run up here and one down, our estimate.
    build(level) {
      const up = level(137.8), head = foot - (up - street) / slope, [l, r] = wide, inner = [l + 0.06, r - 0.06];
      const flat = 0.8, { belt, flights } = running({ top: head, bottom: foot, high: up, low: street, flat, lanes: [[-0.12, -1], [1.05, -1], [2.22, 1]], half: 0.4, after: 4 });
      const lanes = flights.map(({ w }) => w), landing = head - 2.6;
      return {
        // From one into the next, see show() in surface-platforms.js.
        row: true, belt, corner: [183.6, 1.3],
        rooms: [
          { box: [172, 185.2, -5.3, 7.5], floor: street, top: hall, glazed: [{ at: "a1", p: -5.2, q: 7.4, low: 5.65, high: 9.8, bays: 8, bars: [8.0] }, ...["w0", "w1"].map((at) => ({ at, p: 172.3, q: 185.1, low: 5.75, high: 9.8, bays: 5, bars: [8.0] }))], holes: [
            { at: "a1", p: 0, q: 2.6, low: street, high: street + doorHigh, out: true },
            { at: "a0", p: inner[0], q: inner[1], low: street, high: hall - 0.3 },
          ] },
          { box: [landing, 172, l, r], floor: street, top: up + 2.75, shell: [landing, 167.8, l, r], foot: 9.2, holes: [
            { at: "a1", p: inner[0], q: inner[1], low: street, high: hall - 0.3, outer: 12.1 },
            { at: "a0", p: inner[0], q: inner[1], low: up, high: up + doorHigh },
          ] },
          { box: [137.8, landing, -2.1, 3.9], floor: up, top: up + 2.75, foot: up - 1.2, holes: [
            { at: "a1", p: inner[0], q: inner[1], low: up, high: up + doorHigh },
            { at: "a0", p: -0.6, q: 2.4, low: up, high: up + doorHigh, out: true },
          ] },
        ],
        flights,
        floors: [[landing, head - flat, ...inner, up]], rails: [], lifts: [],
        // The hall beside the escalators, the wall under them and the porch at 8.1 m.
        solids: [[167.5, 172, -5.3, l, 5, hall], [167.5, 172, r, 7.5, 5, hall], [167.5, 167.7, l, r, 5, 9.4], [185.2, 192.6, -0.8, 5.8, 7.9, 8.1]],
        slopes: [[167.8, 172, l, r, 12.1, hall, 9.2]],
        areas: [
          [foot - 0.2, 184.84, -4.94, 7.14, street], [172.3, foot, -4.94, l - 0.1, street], [172.3, foot, r + 0.1, 7.14, street],
          [184.6, 185.2 + approach, 0.3, 2.3, { along: [185.2, 185.2 + approach], low: street, high: street - 0.1 }],
          ...lanes.map(([p, q]) => [head - flat - 0.2, foot + flat + 0.2, p + 0.2, q - 0.2, { along: [foot, head], low: street, high: up }]),
          [landing - 0.4, head + 0.1, l + 0.36, r - 0.36, up], [138.16, landing - 0.3, -1.74, 3.54, up], [136.9, 138.6, -0.3, 2.1, up],
        ],
        // On the right one is taken up, on the left down.
        ways: [-1, 1].map((s) => {
          const [p, q] = lanes[s < 0 ? 0 : 2], w = (p + q) / 2;
          return [[184.5, 1.3 + 0.4 * s, street], [178, w, street], [foot, w, street], [head, w, up], [landing, w, up], [150, 1 + 0.5 * s, up], [139, 0.9 + 0.5 * s, up], [136.4, 0.9 + 0.5 * s, up], [133.5, 1.5 * s, up]];
        }),
      };
    },
    // Photographs of 2013 to 2025: dark steel and glass on all sides under a ceiling of wood.
    look: { frame: [0.085, 0.09, 0.10], skin: [0.27, 0.27, 0.28], ceiling: "wood", band: { w: [-1.2, 3.8], h: 1.62, high: 0.62, out: 7.42, letter: "A" } },
  };
}
// A hall on the street over the tracks, and a shaft between the tracks from there down to
// the end of the platform, both to the east of it. `lanes` are stairs and escalators as
// [w0, w1], which lie in the shaft from `foot` upwards, `length` metres long or at 30
// degrees. `base` is where the walls begin if the hall stands between the tracks. `belts` are
// running escalators as [middle, way], 1 for down, and `glazed` the panes of hall and shaft.
function overTracks(level, { end, wall, far, street, top, hall, shaft: [l, r], shaftTop, lanes = [], belts, glazed = [], foot, length, base, gate = 0.2, door: [p, q] }) {
  const up = level(end), run = length ?? (street - up) / Math.tan(Math.PI / 6), head = foot + run, inner = [l + 0.06, r - 0.06], doorway = (p + q) / 2;
  const slope = (street - up) / Math.tan(Math.PI / 6), flat = (run - slope) / 2, moving = belts && running({ top: head - flat, bottom: foot + flat, high: street, low: up, flat, lanes: belts });
  const flights = [...lanes.map((w) => ({ along: [foot, head], w, low: up, high: street })), ...moving?.flights ?? []], stairs = belts?.length === 1 ? flights.filter((one) => !one.belt) : flights;
  return {
    row: true,
    belt: moving?.belt,
    // Where people of the hall wait, clear of its door.
    corner: [far - 1.6, Math.max(hall[0] + 2.6, Math.min(hall[1] - 2.6, doorway))],
    screen: [far, ...hall, top],
    rooms: [
      { box: [wall, far, ...hall], floor: street, top, foot: base ?? street - 0.5, glazed: glazed[0], holes: [
        { at: "a1", p, q, low: street, high: street + doorHigh, out: true },
        { at: "a0", p: inner[0], q: inner[1], low: street, high: street + 2.9 },
      ] },
      { box: [end, wall, l, r], floor: up, top: shaftTop, foot: base, glazed: glazed[1], holes: [
        { at: "a1", p: inner[0], q: inner[1], low: street, high: street + 2.9 },
        { at: "a0", p: gate - 1.4, q: gate + 1.4, low: up, high: up + doorHigh, out: true },
      ] },
    ],
    flights,
    floors: [[head, wall, ...inner, street]], rails: [], lifts: [],
    areas: [
      [wall + 0.3, far - 0.36, hall[0] + 0.36, hall[1] - 0.36, street],
      [far - 0.6, far + approach, p + 0.3, q - 0.3, { along: [far, far + approach], low: street, high: street - 0.1 }],
      [head - 0.1, wall + 0.5, l + 0.36, r - 0.36, street],
      ...flights.map(({ along, w: [u, v] }) => [foot - 0.2, head + 0.2, u + 0.2, v - 0.2, { along, low: up, high: street }]),
      [end + 0.3, foot + 0.1, l + 0.36, r - 0.36, up], [end - 0.9, end + 0.7, gate - 1.1, gate + 1.1, up],
    ],
    ways: [-1, 1].map((s) => {
      const [u, v] = (s < 0 ? stairs[0] : stairs.at(-1)).w, w = (u + v) / 2, step = Math.min(0.5, (foot - end) / 3);
      return [[far - 0.7, doorway + 0.4 * s, street], [Math.min(wall + 3, far - 1), (w + doorway) / 2, street], [head + Math.min(0.6, (wall - head) / 2), w, street], [head, w, street], [foot, w, up], [foot - step, w, up], [end + step, gate + 0.5 * s, up], [end - 1.4, gate + 0.5 * s, up], [end - 4.4, 1.5 * s, up]];
    }),
  };
}
function myllypuro() {
  return {
    name: "Myllypuro", swedish: "Kvarnbäcken",
    // One island (ways 560067031, 35744550) under a roof that covers both tracks, 28.95 m high.
    origin: [7544.23, -5708.4], along: [7582.25, -5615.91], from: 0, to: 132.9,
    roof: { from: 0, to: 132.7, left: -8.4, right: 8.6, over: 5.25, thick: 0.45 },
    booths: [],
    // Hall A. The map has three escalators from 137.6 to 151.1, twice as long as their
    // height needs: the rest is taken as level, before and after them. Which way each
    // one runs is our estimate. Entrance B is mapped as a building site and is left out.
    build: (level) => overTracks(level, { end: 132.9, wall: 149.9, far: 167.5, street: 27.95, top: 32.1, hall: [-8.1, 7.3], shaft: [-2.1, 2.9], shaftTop: 31.4, belts: [[-1.1, 1], [0.4, -1], [1.9, -1]], foot: 140.4, length: 7.95, door: [4.2, 6.8], glazed: [
      [{ at: "a1", p: -8, q: 7.2, low: 28, high: 31.05, bays: 9, bars: [30.4] }],
      ["w0", "w1"].map((at) => ({ at, p: 133.2, q: 149, low: 28.3, high: 31.1, bays: 5 })),
    ] }),
    // Photographs of 2017 to 2022: a high rim of pale concrete over dark panes, straight here.
    look: { frame: [0.09, 0.12, 0.14], skin: [0.62, 0.62, 0.60], band: { w: [2.6, 7.1], h: 2.5, high: 0.62, letter: "A" } },
  };
}
function kontula() {
  // Nobody has seen from the air what lies under the street, so the low roof ends there.
  const canopy = [-4, 37.5, -2.2, 7, 34.45, 34.8];
  return {
    name: "Kontula", swedish: "Gårdsbacka",
    // One island (ways 480020582, 560059843). The high roof of 42.8 m begins at 75; west of
    // it a low one over the platform and the southern track, a deck of the street across
    // both (tools/station-decks.js) and the house of entrances A and C, all as scanned.
    origin: [7912.87, -6811.62], along: [7999.44, -6861.69], from: 0, to: 140.7,
    roof: { from: 75, to: 144, left: -9, right: 10.2, over: 11.95, thick: 0.4, lamps: 5 },
    posts: 2.7, booths: [],
    // The eastern end: the mapped escalator from 146.5 to 153.6, of which photographs show a
    // pair, up to the hall on the street. Its front lies 3 m behind the edge of the roof. The stairs of entrance D and the escalator to A and C are not built.
    build: (level) => ({
      ...overTracks(level, { end: 140.7, wall: 154.2, far: 168.3, street: 35.75, top: 39.65, hall: [-5.2, 9.9], shaft: [-2.4, 2.8], shaftTop: 39.6, belts: [[-0.45, 1], [1.0, -1]], foot: 145, length: 9, door: [-0.7, 1.9], glazed: [
        [{ at: "a1", p: -3.6, q: 5, low: 35.8, high: 38.9, bays: 5, bars: [38.15] }]] }),
      solids: [[168.3, 171.3, -5.2, 9.9, 38.95, 39.65], ...[-5, -1.7, 2.9, 6.3, 9.7].map((w) => [170.9, 171.28, w - 0.19, w + 0.19, 35.2, 38.95]), canopy, [60, 61.5, ...canopy.slice(2)], [62, 74.9, -8.5, 2.6, 35.3, 39.8], ...[6, 18, 30].map((a) => [a - 0.15, a + 0.15, -0.15, 0.15, level(a), canopy[4]])],
    }),
    // Photographs of 2022 to 2025: pale concrete, doors of glass under a roof on columns.
    look: { frame: [0.42, 0.44, 0.45], skin: [0.56, 0.55, 0.53], band: { w: [-1.6, 2.8], h: 2.5, high: 0.6 } },
  };
}
function mellunmaki() {
  return {
    name: "Mellunmäki", swedish: "Mellungsbacka",
    // One island (ways 35744547, 560036091), 157.7 m long on the map. The stairs begin on it
    // here, so it ends at 153.5. The roof of 29 m covers the last 80 m, the western house
    // has another one, a low one lies between them.
    origin: [9460.81, -7185.49], along: [9546.07, -7237.75], from: 0, to: 153.5,
    roof: { from: 75, to: 164.3, left: -11.5, right: 9.5, over: 9.1, thick: 0.4, lamps: 5 },
    posts: 3.2, booths: [],
    // Entrance B: 24 mapped steps and an escalator, from 157.7 to 161.7. For their height
    // they need 7 m at 30 degrees. The way under the tracks at the western end is not built.
    build: (level) => ({
      ...overTracks(level, { end: 153.5, wall: 161.6, far: 164.3, street: 24.55, top: 28.5, hall: [-8.8, 7.8], shaft: [-2.1, 2.4], shaftTop: 28.5, lanes: [[-1.6, 0]], belts: [[1.05, -1]], foot: 154.1, length: 7.45, door: [-1.5, 1.1], glazed: [
        [{ at: "a1", p: -3.9, q: 3.5, low: 24.6, high: 27.7, bays: 4, bars: [26.95] }]] }),
      solids: [[22.5, 73, -7, 7, 24.65, 25.05], [-5, 21.5, -9, 9, 28.4, 29], [-27, -5, -2.7, 2.7, 18.9, 23.7], ...[6, 18, 30, 42, 54, 66].map((a) => [a - 0.15, a + 0.15, -0.15, 0.15, level(a), a < 22 ? 28.4 : 24.65])],
    }),
    // Photographs of 2019 to 2022: a frame of concrete round dark blue panels with pale lines,
    // whose pattern is plain here, and the glass doors between them.
    look: { frame: [0.30, 0.31, 0.32], skin: [0.05, 0.13, 0.24], seam: [0.42, 0.47, 0.50], rim: 0.85, band: { w: [-2.4, 2], h: 2.5, high: 0.6 } },
  };
}
function rastila() {
  return {
    name: "Rastila", swedish: "Rastböle",
    // One island (ways 35739031, 560502898). Its first 16 m lie below the square in front of
    // the entrances A and B, the rest below a roof of 13.9 m over both tracks.
    origin: [10039.67, -3480.39], along: [10133.88, -3446.86], from: 0, to: 137,
    roof: { from: 16, to: 136, left: -9.5, right: 10.5, over: 6.3, thick: 0.4 },
    booths: [],
    // Entrance C: a house between the tracks, 19.3 m high at its ridge, and 35 mapped steps
    // from 139.6 to 156 for the measured 5.5 m. A and B in the west are not built.
    build: (level) => overTracks(level, { end: 137, wall: 156, far: 164.4, street: 13.8, top: 17.9, hall: [-3.4, 3.4], shaft: [-3.4, 3.4], shaftTop: 17.9, lanes: [[-1, 1.2]], foot: 139.9, length: 15.4, base: 5.4, door: [-1.2, 1.4], glazed: [
      [{ at: "a1", p: -3.3, q: 3.3, low: 13.85, high: 16.4, bays: 4 }, { at: "a1", p: -3.3, q: 3.3, low: 17.05, high: 17.85, bays: 3 },
        ...["w0", "w1"].map((at) => ({ at, p: 156.2, q: 164.3, low: 14.05, high: 17.5, bays: 4, bars: [16.4] }))],
      ["w0", "w1"].map((at) => ({ at, p: 146, q: 155.8, low: 14.05, high: 17.5, bays: 4, bars: [16.4] })),
    ] }),
    // Photographs of 2023 (tasks/open-stations.md): blue steel, an arched roof with a grey edge
    // over panes on all sides, the band across the whole front.
    look: { frame: [0.10, 0.23, 0.40], skin: [0.36, 0.40, 0.45], roof: { arch: true, rise: 1.4, from: 137 }, band: { w: [-3.35, 3.35], h: 2.62, high: 0.62, letter: "C" } },
  };
}
function vuosaari() {
  return {
    name: "Vuosaari", swedish: "Nordsjö",
    // One island whose halves lie apart (ways 45860664, 560499043): the northern one from 0
    // to 130.6, the southern one from 45.8 to 176.6. Before that lie the ways up to entrance
    // C, as a closed house here. The glass roof has its ridge at 18.2 m and its edges at
    // 13.6, drawn as a flat one at 14.8.
    origin: [11171.08, -3647.91], along: [11270.15, -3661.49], from: 0, to: 130.6,
    starts: [0, 45.8], wing: { to: 176.6, w: 0.5 },
    roof: { from: 10, to: 130, left: -10, right: 10, over: 5.6, thick: 0.4 },
    booths: [[0, 45.8, -0.7, 5.7]],
    // The hall of entrance B lies over the tracks, on the street. 26 mapped steps from 133.8
    // to 147.1 and two escalators; which one runs up is our estimate. Its door here is where the corridor
    // ends on the map, on the street in the east.
    build: (level) => ({
      ...overTracks(level, { end: 130.6, wall: 150, far: 180.5, street: 14.3, top: 18.6, hall: [-10, 3], shaft: [-4.8, 0.4], shaftTop: 18.6, lanes: [[-1.1, 0.1]], belts: [[-3.9, 1], [-2.1, -1]], foot: 133.8, length: 13.3, gate: -2.2, door: [-2.4, 0.2], glazed: [
        [{ at: "a1", p: -9.9, q: 2.9, low: 14.4, high: 18.5, bays: 6, bars: [17.0] }, ...["w0", "w1"].map((at) => ({ at, p: 150.2, q: 180.3, low: 14.8, high: 18.3, bays: 6, bars: [17.0] })),
          { at: "a0", p: -9.9, q: -4.9, low: 14.8, high: 18.3, bays: 2, bars: [17.0] }, { at: "a0", p: 0.5, q: 2.9, low: 14.8, high: 18.3, bays: 1, bars: [17.0] }],
        ["w0", "w1"].map((at) => ({ at, p: 134, q: 149.8, low: 14.8, high: 18.3, bays: 5, bars: [17.0] })),
      ] }),
      solids: [[16.6, 45.7, -0.7, 5.5, 8.3, 14.4]],
    }),
    // Photographs of 2022 to 2024: white steel and glass on all sides and above, under a
    // gable, and a lattice canopy before the doors. There it stands on columns.
    look: { frame: [0.80, 0.82, 0.82], skin: [0.72, 0.74, 0.74], ceiling: "glass", roof: { glass: true, rise: 2.5, from: 150 }, canopy: { out: 2.8, w: [-5.4, 3.2], h: 18.0 }, band: { w: [-4.4, 2.2], h: 2.5, high: 0.62 } },
  };
}
// The house in the street over Herttoniemi, in the metres of domain/short-ways.js, which has
// its doors and all that is inside. Its outline is mapped, a little out of square, and the
// walls here stand 0.1 m before it. Photographs of 2022 to 2025: pale green steel on all
// sides, clear panes above and beside the doors, dark mesh before the rest, a flat roof.
export function herttoniemi({ site, street, doors }) {
  const ux = Math.cos(site.yaw), uz = -Math.sin(site.yaw), box = [-2.8, 41.1, -9.95, 8.7], top = 15.95, [a0, a1, w0, w1] = box;
  // Both long walls draw together by 0.35 m towards the east.
  const lean = (a, w) => w + (w > (w0 + w1) / 2 ? 0.4 : 0.3) * ((a - a0) / (a1 - a0) - 0.5);
  const holes = doors.slice(0, 2).map(({ at }) => { const [u, w] = at(0, 0); return { at: w > 0 ? "w1" : "w0", p: u - 1.25, q: u + 1.25, low: street, high: street + doorHigh }; });
  const low = street - 0.5, sill = 14.6, wall = (at, p, q, bays, kind) => ({ at, p, q, low, high: sill, bays, bars: [13.05], kind });
  const glazed = [
    ...["w0", "w1"].flatMap((at) => [wall(at, a0, 11.9, 5, "skin"), wall(at, 11.9, 26.3, 5), wall(at, 26.3, a1, 5, "skin"), { at, p: a0, q: a1, low: sill, high: top, bays: 15 }]),
    ...["a0", "a1"].flatMap((at) => [wall(at, w0, w1, 6, "skin"), { at, p: w0, q: w1, low: sill, high: top, bays: 6 }]),
  ];
  const bands = holes.map(({ at, p, q }) => ({ front: at, w: [p - 0.9, q + 0.9], h: 2.55, high: 0.6 }));
  return {
    station: {
      name: "Herttoniemi", swedish: "Hertonäs", origin: [site.x, site.z], from: 0, to: 1, roof: { from: 1e5, to: -1e5, over: 4 },
      look: { frame: [0.33, 0.44, 0.34], skin: [0.13, 0.145, 0.15], bands, band: bands[0] },
    },
    ux, uz, island: true, level: () => street,
    world: (a, w) => { const v = lean(a, w); return [site.x + a * ux - v * uz, site.z + a * uz + v * ux]; },
    plan: { rooms: [{ box, floor: street, top, holes, glazed }] },
  };
}
export const stations = [kalasatama(), kulosaari(), siilitie(), myllypuro(), kontula(), mellunmaki(), rastila(), vuosaari()];
// The middle of its platform on the map.
export function middleOf({ origin, along, from, to }) {
  const dx = along[0] - origin[0], dz = along[1] - origin[1], t = (from + to) / 2 / Math.hypot(dx, dz);
  return { x: origin[0] + dx * t, z: origin[1] + dz * t };
}

const between = (rows, a, k) => {
  let i = 1;
  while (i < rows.length - 1 && rows[i][0] < a) i++;
  const [p, q] = [rows[i - 1], rows[i]], t = Math.min(1, Math.max(0, (a - p[0]) / (q[0] - p[0])));
  return p[k] + (q[k] - p[k]) * t;
};
// Turns a station into figures for one set of rails. Each half of the platform
// runs from the `edge` at its track to its `back`, `sign` tells which way.
export function survey(station, tracks) {
  const [x0, z0] = station.origin, dx = station.along[0] - x0, dz = station.along[1] - z0, d = Math.hypot(dx, dz), ux = dx / d, uz = dz / d;
  const local = (x, z) => [(x - x0) * ux + (z - z0) * uz, (z - z0) * ux - (x - x0) * uz];
  const world = (a, w) => [x0 + a * ux - w * uz, z0 + a * uz + w * ux];
  const point = [0, 0], reach = 90;
  // Behind Itäkeskus the line has two branches, with two tracks each.
  const stopOf = (track) => track.stations.find(({ name }) => name === station.name);
  const rails = tracks.filter(stopOf).slice(0, 2).map((track) => {
    const stop = stopOf(track), rows = [];
    for (let s = stop.from - reach; s <= stop.to + reach; s += 2) {
      trackPoint(track, s, point);
      rows.push([...local(...point), railHeight(track, s)]);
    }
    if (rows[0][0] > rows.at(-1)[0]) rows.reverse();
    trackPoint(track, stop.s, point);
    return { side: (a) => between(rows, a, 1), height: (a) => between(rows, a, 2), stop: local(...point)[0] };
  }).sort((p, q) => p.side(40) - q.side(40));
  const level = (a) => (rails[0].height(a) + rails[1].height(a)) / 2 + rise, { backs } = station;
  const halves = rails.map((rail, i) => {
    const sign = (i ? -1 : 1) * (backs ? -1 : 1), line = (a) => rail.side(a) + sign * edge;
    return { sign, edge: line, back: backs && ((a) => between(backs[i], a, 1)) };
  });
  const middle = (a) => (halves[0].edge(a) + halves[1].edge(a)) / 2;
  for (const half of halves) half.back ??= middle;
  return { station, local, world, ux, uz, rails, level, halves, middle, island: !backs, plan: station.build(level) };
}

// The height of a flight at `a`, which may lead up either way.
export const flightHeight = ({ along: [p, q], low, high }, a) => low + (high - low) * Math.max(0, Math.min(1, (a - p) / (q - p)));

// A hall over the tracks hides the platform from whoever stands on the street behind it:
// every line of sight to one of the platform's corners goes through its walls.
export function behindHall({ local, plan: { screen }, station: { from, to } }, eye) {
  if (!screen) return false;
  const [far, left, right, top] = screen, [a, w] = local(eye.x, eye.z);
  if (a <= far || eye.y >= top) return false;
  return [from, to].every((end) => [-5, 5].every((side) => {
    const across = w + (side - w) * (a - far) / (a - end);
    return across > left && across < right;
  }));
}

// Where one can walk. Floors lie over each other, so an eye belongs to the one
// that it is as high above as a walker's.
const shoulder = 0.36;
export function walkway(at) {
  const { station: { from, to, booths, wing }, level, halves, island, plan } = at, areas = [];
  const start = plan.slab ?? from;
  // The half that goes on further east, beside the way up.
  const beyond = (a, w) => wing && a > to - 2 && a < wing.to - shoulder && w > wing.w + shoulder && w < halves[1].edge(a) - shoulder;
  const free = (a, w) => beyond(a, w) || a > start + shoulder && a < to - shoulder && !booths.some(([p, q, l, r]) => a > p - shoulder && a < q + shoulder && w > l - shoulder && w < r + shoulder)
    && (island ? w > halves[0].edge(a) + shoulder && w < halves[1].edge(a) - shoulder
      : halves.some((h) => h.sign * (w - h.edge(a)) > shoulder && [-shoulder, 0, shoulder].every((d) => h.sign * (h.back(a + d) - w) > shoulder)));
  for (const [a, b, left, right, floor] of plan.areas) areas.push({ a, b, left, right, floor: typeof floor === "number" ? () => floor : (x) => flightHeight(floor, x) });
  areas.push({ a: start, b: wing?.to ?? to, left: -12, right: 12, floor: level, free });
  const ends = plan.areas.flatMap((area) => area.slice(0, 2)), lo = Math.min(from, ...ends) - 2, hi = Math.max(to, ...ends) + 2;
  const spots = [[lo, -13], [lo, 13], [hi, -13], [hi, 13]].map(([a, w]) => at.world(a, w));
  const box = [0, 1].flatMap((k) => [Math.min(...spots.map((p) => p[k])), Math.max(...spots.map((p) => p[k]))]);
  function floor(x, z, eye) {
    const [a, w] = at.local(x, z);
    let best = -Infinity;
    for (const area of areas) {
      if (a < area.a || a > area.b || w < area.left || w > area.right || area.free && !area.free(a, w)) continue;
      const y = area.floor(a);
      if (y > best && eye - y > 0.9 && eye - y < 2.6) best = y;
    }
    return best;
  }
  function cut(x, z) {
    const [a, w] = at.local(x, z);
    return plan.rooms.some(({ box: [p, q, l, r] }) => a > p - 0.1 && a < q + 0.1 && w > l - 0.1 && w < r + 0.1);
  }
  // Only the platform, for getting on and off.
  function platform(x, z) {
    const [a, w] = at.local(x, z);
    return free(a, w) ? level(a) : -Infinity;
  }
  // Along the slope of an escalator one is taken along.
  const belts = plan.flights.filter((one) => one.belt), pace = belts.length && plan.belt.flight.speed;
  function carry(x, z, eye) {
    const [a, w] = at.local(x, z);
    for (const { along: [p, q], w: [l, r], low, high, belt } of belts) {
      if ((a - p) * (a - q) > 0 || w < l || w > r) continue;
      const over = eye - flightHeight({ along: [p, q], low, high }, a), way = -belt * Math.sign(q - p) * pace;
      if (over > 0.9 && over < 2.6) return [at.ux * way, at.uz * way];
    }
  }
  return { box, areas, floor, cut, platform, ceiling: (x, z, eye) => floor(x, z, eye) + 2.2, ...belts.length && { carry } };
}
