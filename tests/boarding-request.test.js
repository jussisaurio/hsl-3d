// One of the quick checks: npm run test:contracts
import { createBoarding } from "../application/boarding.js";
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  requestBoarding,
  resolveBoarding,
} from "../domain/boarding-request.js";

const pole = { station: "pole:H2041" };
const pose = {
  id: "6-1082",
  line: "67",
  mode: "bus",
  to: "Torpparinmäki",
  x: 1,
};

test("a recycled pose cannot redirect a pending board, even on timeout", () => {
  for (const origin of ["direct", "hop", "walk", "transfer"]) {
    for (const change of [
      { id: "other" },
      { line: "68" },
      { mode: "tram" },
      { to: "Rautatientori" },
    ]) {
      const current = { ...pose };
      const request = requestBoarding(current, true, origin, 100, pole.station);
      Object.assign(current, change);
      assert.equal(
        resolveBoarding(
          request,
          { online: true, vehicles: [current] },
          5200,
          assert.fail,
        ).state,
        "cancel",
      );
    }
  }
});

test("cancel on missing report or changed source", () => {
  const request = requestBoarding(pose, false, "direct", 0);
  for (const sample of [
    { online: false, vehicles: [] },
    { online: true, vehicles: [pose] },
  ])
    assert.equal(
      resolveBoarding(request, sample, 100, assert.fail).state,
      "cancel",
    );
});

test("commit the current sample once ready or the detail wait expires", () => {
  const request = requestBoarding(pose, false, "walk", 500, pole.station);
  const vehicle = { ...pose, x: 5 };
  const sample = { online: false, vehicles: [vehicle] };
  assert.equal(
    resolveBoarding(
      request,
      sample,
      5499,
      () => false,
      () => pole,
    ).state,
    "waiting",
  );
  for (const result of [
    resolveBoarding(
      request,
      sample,
      1000,
      (v) => v.x === 5,
      () => pole,
    ),
    resolveBoarding(request, sample, 5500, assert.fail, () => pole),
  ]) {
    assert.equal(result.state, "commit");
    assert.equal(result.vehicle, vehicle);
    assert(result.onFoot);
    assert(!result.pass);
  }
});

function fixture() {
  const events = [];
  let warm = false;
  const boarding = createBoarding({
    ready: () => warm,
    reachable: (v, feed) => v.speed === 0 && v.x === feed.playerX && pole,
    prepare(v) {
      events.push("prepare " + v.id);
      return () => events.push("release " + v.id);
    },
    enter(v, result) {
      assert(!boarding.pending);
      events.push({
        id: v.id,
        pass: result.pass,
        onFoot: result.onFoot,
        x: v.x,
      });
    },
  });
  return {
    boarding,
    events,
    warm() {
      warm = true;
    },
  };
}
const live = (v, changes = {}) => ({
  online: true,
  connected: true,
  time: 101,
  vehicles: [{ ...pose, time: 100, speed: 0, ...v }],
  playerX: 1,
  ...changes,
});

test("deferred Walk boarding requires access on every sample, even after timeout", () => {
  for (const origin of ["walk", "transfer"]) {
    for (const sample of [
      live({ speed: 1 }),
      live({}, { playerX: 30 }),
      live({}, { connected: false }),
      live({ time: 10 }),
    ]) {
      const { boarding, events } = fixture();
      boarding.begin(pose, live(), origin, 0, pole.station);
      assert.equal(boarding.online, true);
      boarding.sample(live(), 1);
      assert(boarding.pending);
      boarding.sample(sample, 3000);
      assert(!boarding.pending);
      assert.equal(boarding.online, undefined);
      assert.deepEqual(events, ["prepare 6-1082", "release 6-1082"]);
    }
  }
});

test("warm and cold commands use the same current observation and enter at most once", () => {
  for (const warm of [true, false]) {
    for (const origin of ["direct", "hop", "walk", "transfer"]) {
      const f = fixture();
      if (warm) f.warm();
      f.boarding.begin(pose, live(), origin, 0, pole.station);
      assert(f.boarding.pending);
      const onFoot = origin === "walk" || origin === "transfer";
      const sample = live({ speed: onFoot ? 0 : 8, x: 3 }, { playerX: 3 });
      f.boarding.sample(sample, 1);
      f.warm();
      f.boarding.sample(sample, 2);
      f.boarding.sample(sample, 3);
      assert.deepEqual(f.events, [
        ...(warm ? [] : ["prepare 6-1082", "release 6-1082"]),
        {
          id: pose.id,
          x: 3,
          onFoot,
          pass: origin === "transfer" || origin === "hop",
        },
      ]);
    }
  }
});

test("replacing or cancelling an intent releases only its own preparation", () => {
  const { boarding, events } = fixture();
  boarding.begin(pose, live(), "direct", 0);
  boarding.begin({ ...pose, id: "other" }, live({ id: "other" }, { online: false }), "hop", 1);
  assert.equal(boarding.online, false);
  boarding.cancel();
  boarding.cancel();
  boarding.sample(live(), 10000);
  assert.deepEqual(events, [
    "prepare 6-1082",
    "release 6-1082",
    "prepare other",
    "release other",
  ]);
});

test("only the requested intro creates a recorded platform on commit", () => {
  for (const origin of ["intro", "hop", "direct"]) {
    const request = requestBoarding(pose, false, origin, 0);
    const result = resolveBoarding(request, { online: false, vehicles: [pose] }, 1, () => true);
    assert.equal(result.state, "commit");
    assert.equal(result.visit, origin === "intro");
    assert.equal(result.pass, origin !== "direct");
  }
});

test("a future live report cannot commit a queued ride", () => {
  const request = requestBoarding(pose, true, "direct", 0);
  const sample = { online: true, connected: true, time: 20, vehicles: [{ ...pose, time: 21 }] };
  assert.equal(resolveBoarding(request, sample, 2200, () => true).state, "cancel");
});

test("a reachable vehicle at a different pole cannot take over a pending street ride", () => {
  for (const origin of ["walk", "transfer"]) {
    const request = requestBoarding(pose, true, origin, 0, "pole:H2041");
    const access = () => ({ station: "pole:H2042" });
    for (const time of [1, 6000]) {
      assert.equal(resolveBoarding(request, live(), time, () => true, access).state, "cancel");
    }
  }
});

test("failed replacement commands preserve the pending ride and foreground work", () => {
  const { boarding, events } = fixture();
  const feed = live({ x: 1 });
  boarding.begin(pose, feed, "walk", 0, pole.station);
  for (const invalid of [
    live({}, { connected: false }),
    live({ time: 70 }),
    live({ to: "other" }),
    live({ x: 4 }),
  ]) {
    assert.equal(boarding.begin(pose, invalid, "walk", 1, pole.station), false);
    assert.equal(boarding.pending, true);
    assert.deepEqual(events, ["prepare 6-1082"]);
  }
  assert.equal(boarding.surprise(feed, null, 2), false);
  assert.equal(boarding.surprise(live({ speed: 10, z: 1 }, { connected: false }), null, 3), false);
  assert.deepEqual(events, ["prepare 6-1082"]);
  boarding.sample(feed, 5001);
  assert.equal(events.at(-1).onFoot, true);
});

test("Surprise Ride supersedes foreground work only for a valid city service", () => {
  const events = [];
  const boarding = createBoarding({
    supersede: () => events.push("supersede"),
    ready: () => true,
    prepare: assert.fail,
    enter: (v) => events.push(v.x),
  });
  const city = live({ x: 4200, z: 0, speed: 10 }, { draw: [], actors: [] });
  assert.equal(boarding.surprise(city, pose, 0), false);
  assert.deepEqual(events, []);
  assert.equal(boarding.surprise(city, null, 1), true);
  assert.deepEqual(events, ["supersede"]);
  assert.equal(boarding.surprise(city, pose, 2), false);
  boarding.sample(live({ x: 4201, z: 0, speed: 10 }), 3);
  assert.deepEqual(events, ["supersede", 4201]);
});
