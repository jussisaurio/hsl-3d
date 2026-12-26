// node tools/station-decks.js writes the street bridges over the open metro stations into
// public/decks.json. Their tiles are not bundled, so bake-decks.py cannot read them: it
// keeps what this file has written.
//
// Outline: man_made=bridge or the carriageway in OpenStreetMap (ODbL 1.0). Heights: the
// City of Helsinki's laser scan of 2021, CC BY 4.0, the lower third of the points without
// vegetation in squares of 3 m along the axis. Estimated: the depth of the girder. The
// deck runs on behind the abutments, at the measured height of the street there, because
// the 16 m grid of the terrain blurs the banks of the cutting.
import { readFileSync, writeFileSync } from "node:fs";
import { stations } from "../domain/surface-stations.js";

// `across`: metres from the axis of the platform, from the first reading on, every 4 m.
// `span` ends a little before the mapped bridge does: a street that the map no longer calls
// a bridge is not drawn on a deck far above the land.
// `door`: no railing on the western side there, because a hall stands against it.
// `at` and `half`: where the axis of the street lies along the platform and half its width.
const bridges = [
  { name: "Kontula, Kontulantie", station: "Kontula", at: 48.9, half: 11, depth: 0.9, first: -40, span: [-20, 20], below: [-10, 10],
    heights: [36.28, 36.17, 36.04, 35.95, 35.89, 35.87, 35.80, 35.74, 35.68, 35.63, 35.57, 35.52, 35.44, 35.38, 35.33, 35.30, 35.26, 35.25, 35.21, 35.25] },
  { name: "Myllypuro, street over the metro", station: "Myllypuro", at: 6, half: 3.6, depth: 0.8, first: -60, span: [-16, 20], below: [-10, 10],
    heights: [29.35, 29.56, 29.77, 29.95, 30.07, 30.12, 30.15, 30.18, 30.20, 30.23, 30.27, 30.32, 30.37, 30.40, 30.41, 30.44, 30.46, 30.45, 30.44, 30.41, 30.39, 30.33, 30.29, 30.33] },
  // The square with the entrances A and B, from 40 m west of the platform to 16 m along it.
  { name: "Rastila, square over the metro", station: "Rastila", at: -12, half: 28, depth: 0.8, first: -36, span: [-12, 16], below: [-10, 10],
    heights: [12.45, 12.45, 12.5, 12.5, 12.55, 12.6, 12.6, 12.65, 12.65, 12.65, 12.65, 12.65, 12.62, 12.6, 12.6, 12.55, 12.5, 12.5] },
  { name: "Rastila, street over the metro", station: "Rastila", at: 168.8, half: 4.3, depth: 0.8, first: -36, span: [-20, 20], below: [-10, 10], door: [-4, 4],
    heights: [13.6, 13.57, 13.5, 13.45, 13.5, 13.55, 13.6, 13.7, 13.75, 13.8, 13.8, 13.85, 13.9, 13.92, 14.0, 14.0, 14.0, 14.0] },
  // The first metres of the street in front of the hall. Its other side lies on the land.
  { name: "Vuosaari, street before the hall", station: "Vuosaari", at: 187.3, half: 6.7, depth: 0.8, first: -24, span: [-16, 12], below: [-10, 10], door: [-10, 4], flush: true,
    heights: [14.0, 14.05, 14.1, 14.15, 14.2, 14.2, 14.2, 14.2, 14.2, 14.15, 14.1, 14.05] },
];
const file = new URL("../public/decks.json", import.meta.url), names = new Set(bridges.map(({ name }) => name));
const decks = JSON.parse(readFileSync(file, "utf8")).filter(({ name }) => !names.has(name));
for (const { name, station, at, half, depth, first, span, below, door, flush, heights } of bridges) {
  const { origin, along } = stations.find((s) => s.name === station), d = Math.hypot(along[0] - origin[0], along[1] - origin[1]);
  const ux = (along[0] - origin[0]) / d, uz = (along[1] - origin[1]) / d, places = heights.map((_, i) => first + 4 * i);
  const start = places.indexOf(span[0]), end = places.indexOf(span[1]);
  decks.push({
    name, finish: "concrete", structure: "beam", depth, piers: [], fill: [start, places.length - 1 - end],
    // Segments of the deck itself with the platform and the tracks below.
    under: places.slice(start, end).flatMap((w, i) => w + 4 > below[0] && w < below[1] ? [i] : []),
    turn: 0.8,
    // The side towards the west is the second one of a segment.
    ...door && { open: places.flatMap((w, i) => [...flush ? [2 * i] : [], ...w >= door[0] && w < door[1] ? [2 * i + 1] : []]) },
    line: places.flatMap((w, i) => [origin[0] + at * ux - w * uz, origin[1] + at * uz + w * ux, heights[i], -half, half].map((v) => Math.round(100 * v))),
    land: "road", station,
  });
}
writeFileSync(file, JSON.stringify(decks) + "\n");
console.log(decks.length, "decks");
