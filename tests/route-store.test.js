// One of the quick checks: npm run test:contracts
import { readFileSync, readdirSync } from "node:fs";
import {
  parseRouteFile,
  routeKey,
  routePath,
  directRoutePaths,
  overviewRoutes,
} from "../domain/route-assets.js";
import { modes } from "../domain/transit-modes.js";
import test from "node:test";
import assert from "node:assert/strict";
import { routeMatcher } from "../domain/route-match.js";
import { createRouteStore } from "../application/route-store.js";
test("distant misses are reused, boundary crossings invalidate matches and destination matters", () => {
  let scans = 0;
  const patterns = [
    {
      to: "A",
      get line() {
        scans++;
        return [
          [0, 0],
          [0, 0],
          [0, 5],
        ];
      },
      stops: [],
    },
  ];
  const vehicle = { id: 1, to: "A", x: 300, z: 3 };
  const matchRoute = routeMatcher("bus1", patterns);
  const at = (x) => matchRoute({ ...vehicle, x });
  assert.equal(at(300), null);
  for (let x = 299; x > 100; x--) assert.equal(at(x), null);
  assert.equal(scans, 1);
  assert.equal(at(100), null);
  assert.equal(scans, 2);
  const match = at(99.99);
  assert.equal(match.id, 1);
  assert.equal(at(98), match);
  assert.equal(scans, 3);
  const other = [
    {
      to: "A",
      line: [
        [1, 0],
        [1, 5],
      ],
    },
    {
      to: "B",
      line: [
        [31, 0],
        [31, 5],
      ],
    },
  ];
  const choose = routeMatcher("bus1", other);
  assert.equal(
    choose({ ...vehicle, id: 2, x: 0, to: "B" }).line,
    other[1].line,
  );
  assert.equal(choose({ ...vehicle, id: 2, x: 0 }).line, other[0].line);

  assert.equal(at(101), null);
});

test("variant changes follow the actual corridor even with identical vehicle and headsign", () => {
  const branch = (x) => ({
    to: "Depot",
    line: [
      [x, 0],
      [x, 500],
    ],
    stops: [
      [x, 0, "Start"],
      [x, 500, "Depot"],
    ],
  });
  const west = branch(0),
    east = branch(80);
  const match = routeMatcher("bus9", [west, east]);
  const pose = { id: "42", mode: "bus", line: "9", to: "Depot", x: 0, z: 100 };
  const first = match(pose);
  assert.equal(first.line, west.line);
  pose.x = 39;
  assert.equal(match(pose), first);
  pose.x = 41;
  assert.equal(match(pose).line, east.line);
  pose.x = 190;
  assert.equal(match(pose), null);
  pose.x = 150;
  assert.equal(match(pose).line, east.line);
  pose.z = 800;
  assert.equal(match(pose), null);
});

test("ineligible exact destination becomes viable as soon as it enters range", () => {
  const a = {
    line: [
      [0, 0],
      [0, 40],
    ],
    to: "Short",
  };
  const b = {
    line: [
      [180, 0],
      [180, 40],
    ],
    to: "Long",
  };
  const choose = routeMatcher("bus10", [a, b]);
  const pose = { id: "b", to: "Long", x: 79, z: 4 };
  assert.equal(choose(pose).line, a.line);
  pose.x = 81;
  assert.equal(choose(pose).line, b.line);
});

test("route loads are shared per line and temporary failures retry on demand", async () => {
  let now = 0;
  const loads = [];
  const route = createRouteStore(
    async (key) => {
      loads.push(key);
      if (loads.length === 1) throw Error("offline");
      if (key === "tram7") return [];
      return [
        {
          to: "End",
          line: [
            [1, 0],
            [1, 30],
          ],
          stops: [],
        },
      ];
    },
    () => now,
    50,
  );
  const tick = () => new Promise((resolve) => setImmediate(resolve));
  const pose = { id: "a", mode: "bus", line: "7", to: "End", x: 1, z: 5 };
  assert.equal(route({ ...pose, line: "../bad" }), undefined);
  assert.equal(route(pose), undefined);
  assert.equal(route({ ...pose, id: "b" }), undefined);
  await tick();
  now = 49;
  assert.equal(route(pose), undefined);
  await tick();
  assert.deepEqual(loads, ["bus7"]);
  now = 50;
  route(pose);
  const tram = { ...pose, mode: "tram" };
  route(tram);
  await tick();
  assert.equal(route(pose).id, "a");
  assert.equal(route({ ...pose, id: "b" }).id, "b");
  now = 800;
  assert.equal(route(tram), null);
  await tick();
  assert.deepEqual(loads, ["bus7", "bus7", "tram7"]);
});

test("unknown modes cannot alias a real route and missing lines never fetch", async () => {
  const keys = [];
  const route = createRouteStore(
    async (key) => {
      keys.push(key);
      return [];
    },
    () => 0,
  );
  route({ mode: "bu", line: "s7" });
  route({ mode: "bus" });
  route({ mode: "bus", line: null });
  route({ mode: "bus", line: "" });
  route({ mode: "constructor", line: "7" });
  await new Promise((resolve) => setImmediate(resolve));
  assert.deepEqual(keys, []);
});

test("every baked route round trips and the startup index retains replay and trunk lines", () => {
  const keys = new Set();
  for (const name of readdirSync("public/routes")) {
    const route = parseRouteFile(name);
    assert(route, name);
    assert.equal(
      routePath(routeKey(route.mode, route.line)),
      "/routes/" + name,
    );
    assert(!keys.has(route.key));
    keys.add(route.key);
  }
  for (const mode of modes)
    for (const other of modes)
      if (mode !== other)
        assert(!mode.startsWith(other), "Ambiguous route prefix " + mode);
  const replay = JSON.parse(readFileSync("public/replay.json"));
  const direct = new Set(["/routes/metroM1.json", "/routes/metroM2.json"]);
  for (const [, mode, , line] of replay)
    direct.add("/routes/" + mode + line + ".json");
  assert.deepEqual(directRoutePaths(replay), direct);
  for (const key of overviewRoutes) assert(keys.has(key));
  for (const name of [
    "tram.json",
    "bus7.json.old",
    "bus../7.json",
    "unknown7.json",
    "metroM1.JSON",
  ])
    assert.equal(parseRouteFile(name), undefined);
});
