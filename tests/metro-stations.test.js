import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import baked from "../domain/metro-stations/routes.json" with { type: "json" };
import { platformRoom } from "../domain/metro-hall.js";
import { entries, entryWays } from "../domain/metro-stations.js";
import { stationHalls, stationPlan } from "../domain/station-halls.js";
import { waysUp } from "../domain/ways-up.js";
import { routesOf } from "../domain/way-routes.js";
import { wayFolk } from "../simulation/way-folk.js";
import { checkWay } from "./deep-way-checks.js";

// One of these routes as a line for the feet, from the street before the door or back to it.
function lineOf({ door, legs }, way, sense) {
  const own = way.doors.find(({ name }) => name === door), street = own.at(0, -3.5);
  const line = legs.flatMap(({ walk }) => walk ?? []).map(([u, w]) => [u, w]);
  return sense > 0 ? [street, ...line] : [...line, street];
}
// Every station that is an entry walks through the same checks, on the routes that its own
// floors give. Nothing has to be written here for a new one.
for (const [name, { sources, level }] of Object.entries(entries)) {
  const way = entryWays[name], plan = stationPlan(name), found = routesOf(way, plan, platformRoom(plan)), routes = {}, starts = {}, ends = {};
  for (const [list, sense] of [[found.down, 1], [found.up, -1]]) for (const [i, one] of list.entries()) {
    const id = `${sense > 0 ? "down" : "up"} ${one.door} ${one.mouth} ${i}`, { ground } = way.doors.find((door) => door.name === one.door);
    routes[id] = lineOf(one, way, sense); starts[id] = sense > 0 ? ground : level; ends[id] = sense > 0 ? level : ground;
  }
  test(`${name}: every door leads to the platform and back`, () => {
    for (const { name: door } of way.doors) for (const list of [found.down, found.up]) assert(list.some((one) => one.door === door), door);
    assert(found.spots.length > 7, String(found.spots.length));
    assert.deepEqual(baked[name], JSON.parse(JSON.stringify(found)), `run node tools/station.js ${name}`);
  });
  test(`${name}: it is written down what is mapped, estimated and left out`, () => {
    for (const part of ["mapped", "estimated", "pictures", "left"]) assert(sources[part]?.length > 20, part);
  });
  checkWay({ name, way, routes, starts, ends, ...wayFolk(name), steps: way.flights.flat().reduce((sum, { lanes }) => sum + lanes.filter((lane) => lane.way).length, 0) });
}
// The older stations of the same kit have routes of their own for their people. Here too
// somebody finds the way alone, by every door. Those with a `plan` of their own lead from
// one hall to another and have tests/ways-between-halls.test.js.
for (const [name, { deep: way, plan: own }] of Object.entries(waysUp)) if (way && !own && !entries[name]) test(`${name}: every door leads to the platform and back`, () => {
  const plan = stationPlan(name), { down, up } = routesOf(way, plan, platformRoom(plan), true);
  for (const { name: door } of way.doors) for (const [sense, list] of [["down", down], ["up", up]]) assert(list.some((one) => one.door === door), `${sense} by ${door}`);
});
test("the light of every hall and way lies where the app asks for it", () => {
  for (const [name, { file }] of Object.entries(waysUp)) for (const part of [`hall-${file}-way-light`, ...(stationHalls[name] ? [`hall-${stationHalls[name].file}-light`] : [])]) assert(existsSync(`public/${part}.webp`), part);
});
test("the opening script knows the circles round all doors", () => assert.equal(JSON.parse(readFileSync("domain/metro-stations/circles.json")).length, Object.keys(entries).length));
