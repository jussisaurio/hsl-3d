// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { normalizeAlerts, translateAlerts } from "../alert-api.js";
import { applicable, boardContexts, legContexts } from "../domain/notices.js";
import { journeyApi, journeyRouter } from "../journey-api.js";
const now = Date.parse("2026-12-18T10:00:00+02:00");
const iso = (s) => new Date(now + s * 1000).toISOString();
const periods = [
  { start: iso(-500), end: iso(-3) },
  { start: iso(-2), end: iso(5) },
  { start: iso(30), end: null },
];
function item(id = "one") {
  return {
    id,
    feed: "HSL",
    alertEffect: "DETOUR",
    alertSeverityLevel: "WARNING",
    en: "Bus diversion",
    fi: "Poikkeusreitti",
    enText: "Route changes",
    activityPeriods: periods,
    entities: [
      {
        __typename: "StopOnRoute",
        route: { gtfsId: "HSL:1", shortName: "101" },
        stop: { gtfsId: "HSL:1234567", code: "H0010" },
      },
    ],
  };
}
const response = (...alerts) => ({ data: { alerts } });
const normalized = () => normalizeAlerts(response(item()), now);
test("activity windows respect exact boundaries, gaps and missing ends", () => {
  const { rows } = normalized();
  assert.equal(rows[0].periods.length, 2);
  assert.equal(applicable(rows, now)[0].upcoming, false);
  assert.equal(applicable(rows, now + 5000)[0].upcoming, true);
  assert.equal(applicable(rows, now + 30000)[0].upcoming, false);
  const a = {
    ...item(),
    activityPeriods: [
      { start: null, end: iso(1) },
      { start: "x", end: null },
    ],
  };
  assert.equal(normalizeAlerts(response(a), now + 1000).rows.length, 0);
  assert.equal(
    normalizeAlerts(response({ ...a, feed: "OTHER" }), now).rows.length,
    0,
  );
  assert.throws(() =>
    normalizeAlerts({ errors: [{}], data: { alerts: [] } }, now),
  );
});
test("language preference, missing translation fallback and entity identity", () => {
  const n = normalized();
  assert.equal(translateAlerts(n, "fi").rows[0].title, "Poikkeusreitti");
  const [en] = translateAlerts(n, "sv").rows;
  assert.equal(en.lang, "en");
  assert.equal(en.body, "Route changes");
  assert.deepEqual(en.lines, ["101"]);
  assert.deepEqual(en.codes, ["H0010"]);
  assert.deepEqual(en.scopes, [{ route: "HSL:1", stop: "HSL:1234567" }]);
  assert(!Object.hasOwn(en, "languages"));
});
test("never combine stop, line or trip selectors across services", () => {
  const { rows } = normalized();
  const first = {
    at: now / 1000 + 2,
    routeId: "HSL:1",
    tripId: "HSL:abc",
    line: "101",
    pattern: "A",
  };
  const options = (id, r = first) => boardContexts(id, [r], now);
  const matches = (ctx) => applicable(rows, now, ctx).length;
  assert.equal(matches(options(1234567)), 1);
  assert.equal(matches(options(1234567, { ...first, at: now / 1000 + 9 })), 0);
  assert.equal(
    matches([
      ...options(1234568),
      ...options(1234567, { ...first, routeId: "HSL:other" }),
    ]),
    0,
  );
  rows[0].scopes = [{ trip: "HSL:abc", stop: "HSL:1234567" }];
  assert.equal(matches(options(1234567)), 1);
  assert.equal(
    matches(options(1234567, { ...first, tripId: "HSL:different" })),
    0,
  );
  rows[0].scopes = [];
  assert.equal(matches(options(1234567)), 0);
  assert.equal(applicable(rows, now).length, 1);
});
test("estimated leg times, pattern, agency and disjoint intervals", () => {
  const { rows } = normalized();
  const leg = {
    start: { scheduledTime: iso(0), estimated: { time: iso(8) } },
    end: { scheduledTime: iso(25) },
    from: { stop: { gtfsId: "HSL:1234567" } },
    to: {},
    trip: { gtfsId: "HSL:abc", pattern: { code: "A" } },
    route: { gtfsId: "HSL:1", agency: { gtfsId: "HSL:HSL" } },
  };
  const match = () => applicable(rows, now, legContexts(leg)).length;
  assert.equal(match(), 0);
  leg.end.estimated = { time: iso(31) };
  assert.equal(match(), 0, "boarding pole closed after departure");
  leg.to.stop = { gtfsId: "HSL:1234567" };
  assert.equal(match(), 1, "arrival during second closure");
  for (const selector of [
    { pattern: "A" },
    { trip: "HSL:abc" },
    { agency: "HSL:HSL" },
    { stop: "HSL:1234567" },
  ]) {
    rows[0].scopes = [selector];
    assert.equal(match(), 1);
  }
  rows[0].scopes = [{ pattern: "B" }];
  assert.equal(match(), 0);
});
test("alerts route validates origin, version, input and single-flights language requests", async (t) => {
  let clock = now;
  t.mock.method(Date, "now", () => clock);
  const fetch = t.mock.method(globalThis, "fetch", async (url, options) => {
    assert.equal(url, "https://api.digitransit.fi/routing/v2/hsl/gtfs/v1");
    assert.equal(options.headers["digitransit-subscription-key"], "test-only");
    assert.match(JSON.parse(options.body).query, /query ServiceNotices/);
    return Response.json(response(item()));
  });
  const site = "https://jussisaurio.github.io",
    serve = journeyApi("test-only", site);
  async function post(data, origin = site, api = "1") {
    let status, body;
    await serve(
      Object.assign([JSON.stringify(data)], {
        url: "/api/alerts?api=" + api,
        method: "POST",
        headers: { origin, "content-type": "application/json" },
      }),
      {
        setHeader() {},
        writeHead(s) {
          status = s;
        },
        end(s) {
          body = JSON.parse(s);
        },
      },
    );
    return { status, body };
  }
  assert.equal((await post("fi", "https://other.invalid")).status, 403);
  assert.equal((await post("fi", site, "999")).status, 409);
  assert.equal((await post({ query: "{alerts{id}}" })).status, 400);
  assert.equal((await post("xx")).status, 400);
  assert.equal((await post("a".repeat(300))).status, 413);
  assert.equal(fetch.mock.callCount(), 0);
  const [en, fi] = await Promise.all([post("en"), post("fi")]);
  assert.equal(en.status, 200);
  assert.equal(fi.body.rows[0].lang, "fi");
  clock += 59999;
  assert.equal((await post("sv")).status, 200);
  assert.equal(fetch.mock.callCount(), 1);
  clock++;
  await post("fi");
  assert.equal(fetch.mock.callCount(), 2);
});
test("shared rate limiter reserves journey capacity and backs off after upstream throttling", async (t) => {
  let clock = now;
  t.mock.method(Date, "now", () => clock);
  const f = t.mock.method(
    globalThis,
    "fetch",
    async () => new Response(null, { status: 429 }),
  );
  const router = journeyRouter("x");
  const call = () => router(['"en"'], (s) => s, "alerts");
  assert.equal(await call(), 429);
  clock += 30000;
  assert.equal(await call(), 429);
  assert.equal(f.mock.callCount(), 1);
  clock += 30001;
  assert.equal(await call(), 429);
  assert.equal(f.mock.callCount(), 2);
  const second = journeyRouter("x");
  for (let i = 0; i < 3; i++) await second(["[60,24,60,25]"], (s) => s, "journey");
  assert.equal(await second(['"en"'], (s) => s, "alerts"), 429);
  assert.equal(f.mock.callCount(), 5);
});

test("accessibility notices survive translation, compound identity and exact visit boundary", () => {
  const opening = {
    ...item(),
    alertEffect: "ACCESSIBILITY_ISSUE",
    activityPeriods: [{ start: iso(30), end: iso(90) }],
  };
  const { rows } = translateAlerts(
    normalizeAlerts(response(opening), now),
    "sv",
  );
  assert.equal(rows[0].effect, "ACCESSIBILITY_ISSUE");
  const leg = {
    start: { scheduledTime: iso(0) },
    end: { scheduledTime: iso(95) },
    from: { stop: { gtfsId: "HSL:1234567" } },
    to: { stop: { gtfsId: "HSL:1000000" } },
    route: { gtfsId: "HSL:1" },
  };
  const match = () => applicable(rows, now, legContexts(leg)).length;
  assert.equal(match(), 0);
  leg.start.estimated = { time: iso(30) };
  assert.equal(match(), 1);
  leg.start.estimated.time = iso(90);
  assert.equal(match(), 0);
  rows[0].scopes = [{ route: "HSL:1" }];
  leg.start.estimated.time = iso(0);
  assert.equal(match(), 1);
  assert.equal(applicable(rows, now + 90000, legContexts(leg)).length, 0);
});

test("board and planner preserve selectors without sending them to alerts", async (t) => {
  const journey = {
    route: { gtfsId: "HSL:1", agency: { gtfsId: "HSL:HSL" }, shortName: "101" },
    trip: { gtfsId: "HSL:abc", pattern: { code: "A" } },
    from: { stop: { gtfsId: "HSL:1234567" } },
    to: {},
    start: { scheduledTime: iso(0) },
    end: { scheduledTime: iso(5) },
  };
  let calls = 0;
  t.mock.method(globalThis, "fetch", async (_, options) => {
    const { query, variables } = JSON.parse(options.body);
    calls++;
    if (query.includes("ServiceNotices")) {
      assert.equal(variables, undefined);
      assert(!query.includes("1234567"));
      return Response.json(response(item()));
    }
    assert.match(query, /agency\s*\{\s*gtfsId/);
    assert.match(query, /pattern\s*\{\s*code/);
    if (query.includes("Board"))
      return Response.json({
        data: {
          stop: {
            code: "H0010",
            stoptimesWithoutPatterns: [
              {
                serviceDay: now / 1000,
                scheduledDeparture: 1,
                realtime: true,
                realtimeDeparture: 2,
                trip: { ...journey.trip, route: journey.route },
              },
            ],
          },
        },
      });
    return Response.json({
      data: { planConnection: { edges: [{ node: { legs: [journey] } }] } },
    });
  });
  const router = journeyRouter("test");
  t.mock.method(Date, "now", () => now);
  const post = (body, operation) =>
    router(
      [JSON.stringify(body)],
      (status, data) => {
        assert.equal(status, 200);
        return data;
      },
      operation,
    );
  const b = await post(1234567, "departures"),
    [j] = await post([60, 24, 60, 25], "journey"),
    notices = await post("en", "alerts");
  assert.equal(calls, 3);
  const board = boardContexts(1234567, b.rows, now),
    planner = legContexts(j.legs[0]);
  for (const scope of [
    { agency: "HSL:HSL" },
    { stop: "HSL:1234567", trip: "HSL:abc" },
    { pattern: "A" },
    { route: "HSL:1" },
  ]) {
    notices.rows[0].scopes = [scope];
    for (const contexts of [board, planner])
      assert.equal(applicable(notices.rows, now, contexts).length, 1);
  }
});
