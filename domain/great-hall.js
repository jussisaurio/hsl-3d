// The great hall of the central station and the way through it to the trains.
// Local metres in the frame of station-portal.js: u runs east along the front,
// w points out into the square, heights are those of the city.
//
// Measured: the outer walls, the roof over the vault and the level of the doors
// (municipal model), the 36 x 18 m of the hall, the wind porches with their
// sliding doors, the pavilions at the platforms and the escalators (OSM).
// Read off drawings and photographs, and therefore illustrative: how deep the
// side arms are, where the vault starts, the openings to the concourse, the
// height of ledges and doors. See "The great hall" in ARCHITECTURE.md.
const origin = { x: 140.5, z: 395.5 }, c = 0.998542, s = 0.053974;
export const yaw = 0.054;
export const toWorld = (u, w) => [origin.x + c * u + s * w, origin.z - s * u + c * w];
export const toLocal = (x, z) => [c * (x - origin.x) - s * (z - origin.z), s * (x - origin.x) + c * (z - origin.z)];
export const site = { ...origin, yaw };

// The axis of the front is the axis of the hall.
export const axis = -0.24;
// Two centimetres over the paving, which goes on below it.
export const floor = 4.22;
export const nave = {
  west: axis - 9, east: axis + 9, south: -1.3, north: -30, spring: 14.2, radius: 9,
};
export const crown = nave.spring + nave.radius;
export const arms = { west: axis - 17.6, east: axis + 17.6, south: -12.5, north: -26.5, ceiling: 13.7 };
// Under the blind arch at the north end the hall goes on, lower and narrower.
export const recess = { west: axis - 8, east: axis + 8, south: -30, north: -35.8, ceiling: 12.6 };
export const concourse = { west: -34.1, east: 33.7, south: -36.9, north: -52.5, ceiling: 13.5, level: 4.02 };
export const vestibule = { west: axis - 6, east: axis + 6, south: 0.95, north: nave.south, ceiling: 7.3 };
// The clock of the front hangs before the window, see station-portal.js.
export const clock = { height: 10.37, half: 1.02 };
export const lunette = { centre: 13.45, radius: 5.5, reveal: 7, sill: 8.9 };

// Double doors of the front, counted from the middle as in station-portal.js.
// Two entrances are mapped, so two pairs of leaves stand open at each side.
export const frontDoors = { pitch: 2.14, open: [-2, -1, 1, 2] };
export const innerDoors = { pitch: 2.4, count: 5, open: [-1, 1], head: 7 };
// Openings from the hall to the concourse: middle, clear width and head.
export const archways = { centres: [axis - 4.9, axis, axis + 4.9], width: 3.4, head: 8.9 };
// OSM ways 1531862658, 1531862660 and 1531862661 with their door nodes.
export const porches = [
  { west: -20.25, east: -12.5, doors: [-18.2, -16.55, -14.7] },
  { west: -4.4, east: 3.35, doors: [-2.3, 0.8] },
  { west: 11.9, east: 19.6, doors: [14, 15.6, 17.1] },
].map((porch) => ({ ...porch, south: -48.2, north: -55.4, head: 6.7, ceiling: 7.1, clear: 1.5 }));
// OSM ways 860686092 to 860686095, beside the porches.
export const pavilions = [[-34.6, -20.3], [-12.5, -4.4], [3.35, 11.9], [19.6, 34.1]];

// Lamps. Three crowns of eleven double shades hang in the hall, pairs of long
// lamps between the beams of the concourse, small ones on the walls.
export const crowns = { places: [-7.5, -15.5, -23.5], height: 13.1, ring: 1.05, shades: 11, reach: 1.4 };
export const tubes = { rows: [-49.4, -40], height: 12.35, half: 0.75, pitch: 4.64, count: 15 };
export const tubePlace = (i) => (concourse.west + concourse.east) / 2 + (i - (tubes.count - 1) / 2) * tubes.pitch;
export const sconces = {
  height: 7.9,
  // u, w and the way each looks.
  places: [
    ...[-1, 1].flatMap((side) => [[axis + side * 9, -4.2, -side, 0], [axis + side * 9, -9.8, -side, 0], [axis + side * 17.6, -14.5, -side, 0], [axis + side * 17.6, -24.5, -side, 0]]),
    ...[-7.6, 7.6].map((u) => [axis + u, -1.3, 0, -1]), ...[-13.5, 13.5].flatMap((u) => [[axis + u, -12.5, 0, -1], [axis + u, -26.5, 0, 1]]),
    ...[-7.1, -2.45, 2.45, 7.1].map((u) => [axis + u, -35.8, 0, 1]),
  ],
};
// Flat ones light the way between the two rows of doors.
export const lobbyLamps = [-4.8, -2.4, 0, 2.4, 4.8].map((u) => [axis + u, 0.05]);
// Round lamps follow the arch over the window.
export const beads = { radius: 7.95, count: 11, from: 0.26 };
export const beadPlace = (i) => { const a = beads.from + (Math.PI - 2 * beads.from) * i / (beads.count - 1); return [axis + beads.radius * Math.cos(a), lunette.centre + beads.radius * Math.sin(a)]; };
// The light of the sun comes through the big window. These directions are
// baked: degrees from the axis of the hall, and above the horizon.
export const sunTurns = [-64, -32, 0, 32, 64], sunHeights = [6, 18, 33, 50];

// The escalators down to the tunnel, OSM way 18379252. Not open yet: a
// parapet runs round the well.
export const well = { west: -2.1, east: 4.1, south: -3.5, north: -9.2, parapet: 1.05 };
const benches = [
  [well.west - 0.62, well.west, well.north + 1.2, well.south - 0.2],
  [well.east, well.east + 0.62, well.north + 1.2, well.south - 0.2],
];
export const seats = benches;

// The fixed glass between and beside the sliding doors of a porch.
export function panes({ west, east, doors, clear }) {
  const edges = [west, ...doors.flatMap((middle) => [middle - clear / 2, middle + clear / 2]), east];
  return edges.flatMap((edge, i) => (i % 2 ? [] : [[edge, edges[i + 1]]]));
}

// Where a walker's middle may be. The rectangles leave room for the shoulders
// and overlap at every opening, so no seam can stop anybody.
const room = 0.4;
const inside = ({ west, east, south, north }) => [west + room, east - room, north + room, south - room];
const doorway = (middle, width, north, south) => [middle - width / 2 + room, middle + width / 2 - room, north - room - 0.1, south + room + 0.1];
const vault = (u) => nave.spring + Math.sqrt(Math.max(0, nave.radius ** 2 - (u - axis) ** 2));
const rooms = [
  { area: inside({ ...nave, north: recess.south - 0.1 }), ceiling: vault },
  { area: inside(arms), ceiling: () => arms.ceiling },
  { area: inside({ ...recess, south: recess.south + 1.5 }), ceiling: () => recess.ceiling },
  ...archways.centres.map((middle) => ({ area: doorway(middle, archways.width, concourse.south, recess.north), ceiling: () => archways.head })),
  { area: inside(concourse), ceiling: () => concourse.ceiling - 0.9 },
  { area: inside(vestibule), ceiling: () => vestibule.ceiling },
  ...innerDoors.open.map((k) => ({ area: doorway(axis + k * innerDoors.pitch, innerDoors.pitch - 0.1, nave.south, nave.south + 0.2), ceiling: () => innerDoors.head })),
  // Two neighbouring pairs of the front make one wide opening.
  ...[-1.5, 1.5].map((k) => ({ area: doorway(axis + k * frontDoors.pitch, frontDoors.pitch * 2, 0.1, 2.2), ceiling: () => 7.4 })),
  ...porches.flatMap((porch) => [
    { area: inside(porch), ceiling: () => porch.ceiling },
    ...porch.doors.flatMap((middle) => [porch.south, porch.north].map((w) => ({ area: doorway(middle, porch.clear, w, w), ceiling: () => porch.head }))),
    // Between the pavilions, out to the open platform end.
    { area: [porch.west + room, porch.east - room, -62.5, porch.north - room], ceiling: () => Infinity },
  ]),
  // The roof map is coarser than the walls. Clear its cells just outside.
  { area: [-10, 9.5, 1.95, 6.5], ceiling: () => Infinity },
  { area: [-34, 33.7, -65, -61], ceiling: () => Infinity },
];
const solids = [
  [well.west, well.east, well.north, well.south], ...benches,
  // The porches stand in the concourse: side walls, and glass between the doors.
  ...porches.flatMap(({ west, east, south, doors, clear }) => [
    [west, west, concourse.north, south], [east, east, concourse.north, south],
    ...panes({ west, east, doors, clear }).map(([a, b]) => [a, b, south, south]),
  ]),
].map(([west, east, north, south]) => [west - 0.34, east + 0.34, north - 0.34, south + 0.34]);
const holds = ([west, east, north, south], u, w) => u >= west && u <= east && w >= north && w <= south;

// Both doors stay shut until the hall behind them is there.
let open = false, waiting;
export const openHall = (ready) => {
  open = ready;
  if (ready) waiting?.();
  waiting = undefined;
};
export const hallOpen = () => open;
// For the one visitor who wants in and still stands before the doors.
export const onceOpen = (enter) => { if (open) enter(); else waiting = enter; };
export const doorstep = { x: 143.4, z: 403.2, yaw: 0.054, elevation: 0.12 };

// The highest eye that is free at a place, or nothing where a wall stands.
export function hallCeiling(x, z) {
  if (!open || Math.abs(x - 139) > 40 || z < 325 || z > 405) return -Infinity;
  const [u, w] = toLocal(x, z);
  let height = -Infinity;
  for (const { area, ceiling } of rooms) if (holds(area, u, w)) height = Math.max(height, ceiling(u) - 0.35);
  if (height > -Infinity && solids.some((solid) => holds(solid, u, w))) return -Infinity;
  return height;
}

// The floor under the roof. It falls a little towards the platforms.
export function hallFloor(x, z) {
  if (!open || Math.abs(x - 139) > 40 || z < 325 || z > 405) return -Infinity;
  const [u, w] = toLocal(x, z);
  return within(u, w) ? floorAt(w) : -Infinity;
}
export function floorAt(w) {
  const t = Math.max(0, Math.min(1, (concourse.south - w) / (concourse.south - concourse.north)));
  return floor + (concourse.level - floor) * t;
}
const plans = [nave, arms, { ...recess, north: concourse.south }, concourse, vestibule, ...porches];
export const within = (u, w) => plans.some(({ west, east, south, north }) => u >= west && u <= east && w >= north && w <= south);
