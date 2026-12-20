// node tools/bake-quay.js /tmp/quay > public/crossing.json
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { aisLocation } from "../ais-data.js";

const load = (ext) =>
  readFileSync(process.argv[2] + "." + ext, "utf8")
    .trim()
    .split("\n")
    .map((line) => JSON.parse(line));
const hfp = load("hfp").sort((a, b) => a[0] - b[0]);
const fixes = load("ais")
  .map((p) => aisLocation(p, 230985490))
  .filter((p) => p && p.heading != null && p.speed != null);
const distance = (lat, lon, a, b) =>
  Math.hypot((lat - a) * 111000, (lon - b) * 55400);
const sailing = hfp.filter(
  (r) => r[1] === "ferry" && r[3] === "19" && r[4] === "Kauppatori",
);
const byTime = new Map(fixes.map((p) => [p.time, p]));
// Require many simultaneous matching observations. Do not assign this
// hull to route 19 merely because the published sailing times line up.
const matched = sailing.filter(([t, , , , , lat, lon]) => {
  const p = byTime.get(t);
  return p && distance(lat, lon, p.lat, p.lon) < 3;
});
assert(
  matched.length > 20 && new Set(matched.map((r) => r[2])).size === 1,
  "Check the HFP / AIS vessel match",
);
const id = matched[0][2];
const departure = fixes.find(
  (p) => p.lat < 60.15 && p.speed > 0.5 && p.time >= matched[0][0],
);
assert(departure, "No island departure");
const approach = fixes.find(
  (p) => p.time > departure.time && p.lat >= 60.16427,
);
assert(approach, "No harbour approach");
const arrival = fixes.find(
  (p) =>
    p.time > approach.time &&
    distance(p.lat, p.lon, 60.16725, 24.95579) < 30 &&
    p.speed <= 0.35,
);
assert(arrival, "No stationary terminal report");
const tram = hfp.find(
  ([t, k, , , to, lat, lon, , s]) =>
    t > arrival.time + 180 &&
    k === "tram" &&
    to === "Messukeskus" &&
    s != null &&
    s <= 0.35 &&
    distance(lat, lon, 60.167664, 24.95225) < 13,
);
assert(tram && tram[3] === "2", "No onward tram");
const tramRows = hfp.filter(
  (r) => r[2] === tram[2] && r[0] >= tram[0] - 200 && r[0] <= tram[0] + 210,
);
assert(
  tramRows.at(-1)[0] >= tram[0] + 200,
  "Still waiting for the onward ride",
);
const rows = [];
let previous, reverse;
for (const p of byTime.values()) {
  if (p.time < departure.time - 18 || p.time > tramRows.at(-1)[0]) continue;
  if (previous && p.time <= previous.time) continue;
  // The AIS reference end changes while moored. Keep the deck and
  // passengers attached to the same physical end on the way back.
  if (
    previous &&
    !reverse &&
    Math.cos(((p.heading - previous.heading) * Math.PI) / 180) < 0
  ) {
    assert(p.time > arrival.time && p.speed < 0.5);
    reverse = p.time;
  }
  const heading = reverse ? (p.heading + 180) % 360 : p.heading;
  rows.push([
    p.time,
    "ferry",
    id,
    "19",
    reverse ? "Suomenlinna, päälait" : "Kauppatori",
    p.lat,
    p.lon,
    heading,
    +p.speed.toFixed(3),
    null,
  ]);
  previous = p;
}
assert(
  rows.every((r, i) => !i || r[0] - rows[i - 1][0] <= 21),
  "Missing AIS positions",
);
assert(reverse && previous.time >= tram[0], "Incomplete departure");
rows.push(...tramRows);
rows.sort((a, b) => a[0] - b[0]);
console.error({
  matches: matched.length,
  id,
  departure: departure.time,
  approach: approach.time,
  arrival: arrival.time,
  reverse,
  tram,
});
console.log(
  JSON.stringify({
    approach: approach.time,
    arrival: arrival.time,
    reverse,
    rows,
  }),
);
