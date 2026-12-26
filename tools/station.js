#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { platformRoom } from "../domain/metro-hall.js";
import { layTracks } from "../domain/metro-line.js";
import { entries, entryWays } from "../domain/metro-stations.js";
import { stationPlan } from "../domain/station-halls.js";
import { routesOf } from "../domain/way-routes.js";

// Bakes a station of domain/metro-stations.js: node tools/station.js <name> [--rails] [--dark]
//   --rails  the height of its platform is new, so the line is laid again first
//   --dark   without the light, to look at the routes and the test
// Then comes what follows from the entry: the circles round its doors, the routes of its
// people, the light of its hall and of its way. At the end it is tested.
const [name] = process.argv.slice(2).filter((one) => !one.startsWith("--")), has = (one) => process.argv.includes("--" + one);
if (!entries[name]) { console.error("Known: " + Object.keys(entries).join(", ")); process.exit(1); }
const node = (...list) => execFileSync(process.execPath, list, { stdio: "inherit" });
if (has("rails")) node("bake-metro.js");
layTracks(new Uint8Array(readFileSync("public/metro.bin")).buffer);

const { x, z, yaw } = stationPlan(name).site, { site, file } = entries[name];
if (Math.hypot(x - site.x, z - site.z) > 0.02 || Math.abs(yaw - site.yaw) > 1e-4) { console.error(`The hall lies at site: { x: ${x.toFixed(5)}, z: ${z.toFixed(5)}, yaw: ${yaw.toFixed(7)} }`); process.exit(1); }

const circles = Object.keys(entries).map((one) => {
  const plan = stationPlan(one), at = entryWays[one].doors.map((door) => [...plan.toWorld(...door.at(0, 0)), door.street]), middle = [0, 1, 2].map((i) => (Math.min(...at.map((p) => p[i])) + Math.max(...at.map((p) => p[i]))) / 2);
  const wide = Math.max(...at.map(([a, b]) => Math.hypot(a - middle[0], b - middle[1])));
  return [middle[0], middle[2] + 1, middle[1], 200 + wide].map(Math.round);
});
writeFileSync("domain/metro-stations/circles.json", JSON.stringify(circles) + "\n");

const plan = stationPlan(name), routes = routesOf(entryWays[name], plan, platformRoom(plan)), all = JSON.parse(readFileSync("domain/metro-stations/routes.json"));
for (const [way, list] of [["down", routes.down], ["up", routes.up]]) console.log(way, list.map(({ door, mouth, legs }) => `${door} ${mouth} (${legs.length} legs)`).join(", ") || "NOTHING");
console.log(routes.spots.length, "places to wait");
writeFileSync("domain/metro-stations/routes.json", JSON.stringify(Object.fromEntries(Object.keys(entries).flatMap((one) => (one === name ? [[one, routes]] : all[one] ? [[one, all[one]]] : [])))) + "\n");

if (!has("dark")) for (const part of [file, file + "-way"]) node("bake-metro-way.js", part);
node("--test", "--test-name-pattern", name, "tests/metro-stations.test.js", "tests/station-halls.test.js");
