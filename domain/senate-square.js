// What the orthophotos of 2022 and 2025 show on the Senate square (see ORTHO.md), in the
// metres of the station tile. The paving is in presentation/senate-paving.js.
// Half the angle of each flight of steps up to the terrace of the monument, its outer
// radius and the depth of a step, from the south counted against the clock.
const flights = [[27, 9.2, 0.36], [21, 8.4, 0.26], [17, 8.2, 0.24], [19, 8.3, 0.25]].map(([half, radius, tread]) => ({ half: half * Math.PI / 180, radius, tread }));
export const terrace = Object.freeze({ bed: 5.85, wall: 8, flights, radius: Math.max(...flights.map(({ radius }) => radius)) });
// Four benches with their backs to its wall. Degrees from the south, towards the east.
// The middle of the monument, and the same place in the metres of the model of the
// cathedral, 0.45 m from the axis of its stairs.
export const emperor = Object.freeze([0.15, 96.58]);
const middle = [736.2, 533.5], from = (degrees, radius) => { const a = degrees * Math.PI / 180; return [middle[0] + radius * Math.sin(a), middle[1] + radius * Math.cos(a), Math.sin(a), Math.cos(a)]; };
export const benches = Object.freeze([149, 122, 61, -31].map((degrees) => from(degrees, terrace.wall + 0.5)));
export const onTerrace = (x, z, room = 0) => Math.hypot(x - middle[0], z - middle[1]) < terrace.radius + room;
// The feet of the masts along three edges. That they have the form of our other tall masts
// is an estimate. Nothing else gives light on the paving but the four pillars of the terrace.
const edges = [
  [678.7, 511.0], [679.3, 527.4], [680.0, 544.6], [680.7, 561.0],
  [793.3, 505.8], [793.8, 522.2], [794.3, 538.7], [795.0, 555.5],
  [681.8, 578.0], [705.2, 577.0], [728.3, 575.6], [750.5, 574.5], [770.0, 573.7], [790.5, 572.5],
];
const pillars = [45, 135, 225, 315].map((degrees) => from(degrees + 3.02, terrace.wall - 0.3));
export const lamps = Object.freeze({ edges, pillars, covers: (x, z) => x > 664 && x < 808 && z > 493 && z < 592 });
