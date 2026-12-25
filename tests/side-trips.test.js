// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { createNavigation } from "../application/navigation.js";
import { createSideTrips } from "../application/side-trips.js";
import { serviceOffer } from "../domain/service.js";

function fixture() {
  const navigation = createNavigation();
  const bus = {
    id: "bus",
    mode: "bus",
    line: "67",
    to: "Centre",
    speed: 12,
    delay: 5,
  };
  const feed = { vehicles: [bus], online: false, time: 123 };
  const requests = [],
    failures = [],
    loads = [],
    rides = [],
    plans = [];
  const finder = Promise.withResolvers();
  let api,
    cancelled = 0;
  const panel = {
    active: false,
    open(request) {
      this.active = true;
      requests.push(request);
    },
    close() {
      this.active = false;
    },
  };
  const trips = createSideTrips({
    navigation,
    boarding: {
      cancel() {
        cancelled++;
      },
    },
    search: { hide() {}, load: () => finder.promise },
    session: { observed: bus },
    transit: { current: feed, serviceState: () => feed },
    adapters: () => ({}),
    dismissForeground() {},
    load() {
      const job = Promise.withResolvers();
      loads.push(job);
      return job.promise;
    },
    board(vehicle) {
      rides.push(vehicle);
      return false;
    },
    follow: assert.fail,
    failed: (error) => failures.push(error),
  });
  return {
    navigation,
    bus,
    feed,
    requests,
    loads,
    failures,
    trips,
    rides,
    plans,
    get api() {
      return api;
    },
    get cancelled() {
      return cancelled;
    },
    ready() {
      loads.at(-1).resolve({
        excursions(bindings) {
          api = bindings;
          return panel;
        },
      });
    },
    resolveFinder() {
      finder.resolve({
        checkJourney(query) {
          plans.push(query);
        },
      });
    },
  };
}

test("closing the menu cancels only its own import, including during retry", async () => {
  const f = fixture();
  const abandoned = f.trips.open();
  f.trips.close();
  assert(!f.navigation.pending);
  f.ready();
  await abandoned;
  assert.equal(f.api, undefined);
  const retry = f.trips.open();
  f.loads.at(-1).reject(Error("offline"));
  await retry;
  assert.equal(f.failures.length, 1);
  const joining = f.trips.open();
  const other = f.navigation.open(
    () => new Promise(() => {}),
    assert.fail,
    assert.fail,
  );
  f.trips.close();
  assert(f.navigation.pending);
  f.ready();
  await joining;
  assert(!f.trips.active);
  f.navigation.cancel();
  await other;
});

test("cached opens supersede navigation and boarding just like first load", async () => {
  const f = fixture();
  const first = f.trips.open();
  f.ready();
  await first;
  f.trips.close();
  const station = f.navigation.open(
    () => new Promise(() => {}),
    assert.fail,
    assert.fail,
  );
  f.trips.open({ kind: "ships" });
  assert(!f.navigation.pending);
  await station;
  assert.deepEqual(f.requests, [{ kind: "menu" }, { kind: "ships" }]);
  assert.equal(f.loads.length, 1);
  assert.equal(f.cancelled, 2);
  assert(f.trips.active);
  f.trips.open();
  assert(!f.trips.active);
});

test("ticket snapshots survive mutable poses, dispatch requires a current and accepted offer", async () => {
  const f = fixture();
  const original = { ...f.bus };
  const offer = serviceOffer(f.bus, false);
  const opening = f.trips.open({ kind: "ticket" });
  f.bus.to = "Depot";
  f.feed.time++;
  f.ready();
  await opening;
  assert.deepEqual(f.requests[0].ticket, {
    vehicle: original,
    online: false,
    time: 123,
  });
  assert.equal(f.api.ride(offer), false);
  assert.equal(f.rides.length, 0);
  f.bus.to = original.to;
  assert.equal(f.api.ride(offer), false);
  assert.equal(f.rides[0], f.bus);
});

test("a delayed planner checks both the originating trip and navigation", async () => {
  for (const stale of ["navigation", "trip", "neither"]) {
    const f = fixture();
    const opening = f.trips.open();
    f.ready();
    await opening;
    let active = true;
    const pending = f.api.checkJourney({ current: () => active });
    if (stale === "navigation") f.navigation.cancel();
    if (stale === "trip") active = false;
    f.resolveFinder();
    await pending;
    assert.equal(f.plans.length, stale === "neither" ? 1 : 0);
    if (f.plans.length) {
      f.plans[0].onInspect();
      assert(!f.trips.active);
    }
  }
});
