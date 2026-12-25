// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { createJourneySearch } from "../application/journey-search.js";
import { itinerary } from "../domain/journey.js";
import { unproject } from "../domain/grid.js";

const start = { x: 1, z: 2, name: "Helsinki", code: "H0070", platform: "1-8" };
const destination = {
  x: 3,
  z: 4,
  name: "Käpylä",
  code: "H0072",
  platform: "4",
};
const ride = {
  mode: "RAIL",
  from: start,
  to: destination,
  start: { scheduledTime: "2026-03-06T09:00:00Z" },
  end: { scheduledTime: "2026-03-06T09:05:00Z" },
};
const route = { duration: 300, legs: [ride] };
function setup() {
  const jobs = [];
  const planner = createJourneySearch({
    start,
    destination,
    request(coords, signal) {
      const job = Promise.withResolvers();
      jobs.push({ ...job, coords, signal });
      return job.promise;
    },
  });
  return { jobs, planner };
}

test("swapping while searching retires the old request even if it later reports an incompatible app", async () => {
  const { jobs, planner } = setup();
  const old = planner.search();
  assert.equal(await planner.search(), undefined);
  assert.equal(jobs.length, 1);
  planner.swap();
  assert(jobs[0].signal.aborted);
  const next = planner.search();
  assert.deepEqual(jobs[1].coords, [...unproject(3, 4), ...unproject(1, 2)]);
  jobs[0].reject({ minimum: 2 });
  assert.equal(await old, undefined);
  assert(!planner.ready());
  jobs[1].resolve([]);
  assert.deepEqual(await next, { routes: [], target: start });
  assert(planner.ready());
});

test("incomplete fields and closed sessions cannot publish routes", async () => {
  const { jobs, planner } = setup();
  const old = planner.search();
  planner.select("to", null);
  assert(!planner.ready());
  assert.equal(await planner.search(), undefined);
  assert.throws(() => planner.recoveryData());
  const moving = { name: "My location", x: 55, z: 10, privateField: "ignore" };
  planner.select("to", moving);
  moving.x = 56;
  const next = planner.search();
  assert.deepEqual(jobs[1].coords, [...unproject(1, 2), ...unproject(55, 10)]);
  planner.cancel();
  for (const job of jobs) {
    assert(job.signal.aborted);
    job.resolve([route]);
  }
  assert.deepEqual(await Promise.all([old, next]), [undefined, undefined]);
  assert.equal(planner.to.x, 55);
  assert(!("privateField" in planner.to));
});

test("recovery preserves both platforms and rejects incomplete or malformed coordinates", () => {
  const data = JSON.parse(JSON.stringify(setup().planner.recoveryData()));
  const restore = (data) => createJourneySearch({ recovery: { data } });
  assert.deepEqual(restore(data).recoveryData(), [start, destination]);
  assert(restore([{ name: "Map", x: 0, z: 0 }, destination]).ready());
  for (const invalid of [
    [],
    [start],
    [null, destination],
    [start, { ...destination, x: "3" }],
  ])
    assert.throws(() => restore(invalid));
});

test("malformed alternatives cannot partially publish a journey or leave a pending search", async () => {
  const { jobs, planner } = setup();
  const pending = planner.search();
  jobs[0].resolve([route, { ...route, legs: [{ ...ride, start: {} }] }]);
  assert.deepEqual(await pending, { failure: "unavailable" });
  const retry = planner.search();
  jobs[1].resolve([{ duration: 0, legs: [] }, route]);
  const { routes } = await retry;
  assert.equal(routes.length, 1);
  assert.deepEqual(routes[0].lines, ["RAIL"]);
});

test("a walk has no boarding time and a rail leg without a line still has one", () => {
  const walk = { ...ride, mode: "WALK", distance: 60 };
  const only = itinerary({ ...route, legs: [walk] });
  assert.equal(only.firstRide, undefined);
  assert.deepEqual(only.lines, []);
  const mixed = itinerary({ ...route, legs: [walk, ride] });
  assert.equal(mixed.firstRide.leg, ride);
  assert.deepEqual(mixed.lines, ["RAIL"]);
});
