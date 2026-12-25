// One of the quick checks: npm run test:contracts
import { requestBoarding, resolveBoarding } from "../domain/boarding-request.js";
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { project } from "../domain/grid.js";
import {
  railLeg,
  throughCall,
  railDeparture,
  atCentralPlatform,
  ringRail,
} from "../domain/rail-network.js";
import { continuesService, sameService } from "../domain/service.js";
import { nearestStop } from "../domain/route-stops.js";
import { progressTracker } from "../simulation/route-progress.js";
import { Session } from "../application/session.js";
import { sample } from "../timeline.js";
import { reminderStatus } from "../application/stop-reminder.js";

const read = (file) => JSON.parse(readFileSync(file));
const loops = ["I", "P"];
test("the configured transfer zone covers each real airport platform and both HSL route patterns", () => {
  const platforms = read("platform-stops.json");
  const names = read("rail-names.json");
  for (const stop of [ringRail.via, ringRail.terminal])
    assert.equal(stop.name, names[stop.code]);
  for (const line of loops) {
    const platform = platforms.find(
      ([, , , name, mode, , lines]) =>
        name === "Lentoasema" && mode === "train" && lines === line,
    );
    const [x, z] = project(platform[0], platform[1]);
    const v = { line, x, z, time: 2, to: "Lentoasema" };
    assert(throughCall(v, { ...v, time: 3, to: "Helsinki" }));
    const [route] = read("public/routes/train" + line + ".json");
    const { stops } = route;
    const outbound = railLeg(stops, "Lentoasema"),
      inbound = railLeg(stops, "Helsinki");
    assert.equal(outbound.last, inbound.first);
    assert.equal(stops[outbound.last][2], "Lentoasema");
    assert.equal(
      stops
        .slice(outbound.first, outbound.last)
        .filter((s) => s[2] === "Pasila").length,
      1,
    );
    assert.equal(
      stops.slice(inbound.first).filter((s) => s[2] === "Pasila").length,
      1,
    );
  }
});

test("cab, progress and station board resolve an asymmetric loop with unrelated names and lengths", () => {
  const loop = {
    terminal: { name: "Harbour", code: "H" },
    via: { name: "University", code: "U" },
    branches: ["B"],
    lines: ["S"],
  };
  const stops = [
    [0, 0, "Harbour"],
    [30, 0, "Park"],
    [100, 0, "University"],
    [100, 5, "Beach"],
    [70, 5, "Mill"],
    [30, 5, "Park"],
    [0, 5, "Harbour"],
  ];
  const path = {
    id: "test",
    line: [
      [0, 0],
      [100, 0],
      [100, 5],
      [0, 5],
    ],
    stops,
  };
  const pose = {
    id: "test",
    line: "S",
    mode: "train",
    x: 30,
    z: 2,
    time: 1,
    speed: 0,
    to: "University",
  };
  const current = progressTracker(loop);
  assert.equal(nearestStop(pose, path, loop), 1);
  assert.equal(current(pose, 1, path).next, 2);
  pose.to = "Harbour";
  assert.equal(nearestStop(pose, path, loop), 5);
  assert.equal(current(pose, 2, path).next, 6);
  assert.deepEqual(railDeparture(["B", "U", "H"], loop), {
    via: "B",
    destination: "University",
  });
  assert.equal(railLeg(stops.slice(1), pose.to, loop), undefined);
  assert.equal(railLeg(stops.with(3, stops[2]), pose.to, loop), undefined);
  assert.equal(railDeparture(["B", "U", "U", "H"], loop), undefined);
  assert.equal(railLeg(stops, "Depot", loop), undefined);
});

test("a fresh through call preserves the ride but never satisfies a pending exact boarding request", () => {
  for (const line of loops) {
    const [x, z] = project(60.3158, 24.9687);
    const first = {
      id: "90-1",
      mode: "train",
      x,
      z,
      time: 10,
      speed: 4,
      angle: 90,
      line,
      to: "Lentoasema",
    };
    const next = { ...first, x: x + 8, time: 12, to: "Helsinki" };
    assert(!sameService(first, next));
    const request = requestBoarding(first, true, "direct", 0);
    const feed = { online: true, vehicles: [next] };
    assert.equal(resolveBoarding(request, feed, 1, () => true).state, "cancel");
    const stream = { id: first.id, mode: "train", points: [first, next] };
    assert.equal(sample(stream, 11, true).x, x + 4);
    const session = new Session();
    const pose = { ...first };
    session.select(pose, true);
    assert(session.track("passenger"));
    const observe = (report) =>
      session.sample(
        {
          time: report.time,
          online: true,
          connected: true,
          vehicles: [Object.assign(pose, report)],
        },
        report.time * 1000,
      );
    assert.equal(observe(next), pose);
    assert.equal(observe({ ...next, time: 30, x: x + 350 }), pose);
    assert(session.seated);
    assert.equal(observe({ ...first, time: 31 }), undefined);
    assert.equal(session.loss, "reassigned");
    for (const bad of [
      { x: x + 500 },
      { time: 25 },
      { time: 9 },
      { line: "K" },
      { to: "Depot" },
    ])
      assert(!continuesService("train", first, { ...next, ...bad }));
    assert(
      !continuesService(
        "train",
        { ...first, line: "K" },
        { ...next, line: "K" },
      ),
    );
    assert(!continuesService("bus", first, next));
  }
});

test("a replaced wrapper keeps dwell state and an off-route gap clears it", () => {
  const path = {
    id: "a",
    line: [
      [0, 0],
      [100, 0],
    ],
    stops: [
      [0, 0, "One"],
      [50, 0, "Two"],
      [100, 0, "Three"],
    ],
  };
  const v = { mode: "bus", line: "1", id: "a", x: 40, z: 0, time: 0, speed: 0 };
  const track = progressTracker();
  assert.equal(track(v, 0, path, { stop: "Two" }).next, 2);
  assert.equal(track(v, 1, { ...path }).next, 2);
  assert.equal(track({ ...v, z: 150 }, 2, path), undefined);
  assert.equal(track(v, 3, path).next, 1);
  assert(atCentralPlatform({ mode: "train", x: 110, z: 270 }));
  assert(!atCentralPlatform({ mode: "train", x: 110, z: 400 }));
  assert(!atCentralPlatform({ mode: "bus", x: 110, z: 270 }));
  const stops = [[0, 0, "Helsinki"]];
  assert.equal(
    reminderStatus(
      { stops, index: 0 },
      { stops, next: 1, distance: 0, marks: [0] },
      { stop: "Helsinki Central" },
    ),
    "Here",
  );
});

test("the train board shortcut covers all and only Central's registered platforms", () => {
  const expected = [], actual = [];
  for (const [lat, lon, code, name, mode] of read("platform-stops.json")) {
    const [x, z] = project(lat, lon);
    if (mode === "train" && name === ringRail.terminal.name) expected.push(code);
    if (atCentralPlatform({ mode, x, z })) actual.push(code);
  }
  assert(expected.length > 0);
  assert.deepEqual(actual, expected);
});
