import { test } from "node:test";
import assert from "node:assert/strict";
import {
  compareArrivals,
  departures,
  clock,
  formation,
  platformView,
} from "../rail-data.js";
import { createRailFeed, refreshMs } from "../rail-feed.js";
const date = "2026-12-18",
  scheduledTime = date + "T08:35:00.000Z";
const now = Date.parse(scheduledTime) - 300000;
const origin = {
  stationShortCode: "HKI",
  commercialStop: true,
  type: "DEPARTURE",
  scheduledTime,
  commercialTrack: "8",
};
const stop = (code) => ({
  stationShortCode: code,
  type: "ARRIVAL",
  commercialStop: true,
});
const train = {
  departureDate: date,
  trainNumber: 949,
  trainCategory: "Long-distance",
  trainType: "S",
  timeTableRows: [origin, stop("PSL"), stop("TKU")],
};
const current = departures([train], now)[0];
const withOrigin = (props) => ({
  ...train,
  timeTableRows: [{ ...origin, ...props }, stop("TKU")],
});
const part = {
  beginTimeTableRow: origin,
  totalLength: 160,
  maximumSpeed: 160,
  locomotives: [{ locomotiveType: "Sm3" }],
  wagons: [
    { wagonType: "Sm3", location: 2, salesNumber: 5, disabled: true },
    { wagonType: "Sm3", location: 1, salesNumber: 6, catering: true },
  ],
};
const data = { trainNumber: 949, departureDate: date, journeySections: [part] };
test("Commercial HKI only, no duplicate, actual, expired or freight departures", () => {
  const rows = departures(
    [
      train,
      train,
      null,
      { ...train, trainNumber: 600, trainCategory: "Cargo" },
      withOrigin({ actualTime: scheduledTime }),
      withOrigin({ commercialStop: false }),
      withOrigin({ stationShortCode: "PSL" }),
      withOrigin({ scheduledTime: null }),
      withOrigin({ scheduledTime: date + "T08:24:00Z" }),
    ],
    now,
  );
  assert.deepEqual(rows, [current]);
  assert.equal(current.label, "S 949");
  assert.equal(current.track, "8");
  assert.equal(current.estimate, null);
  assert.equal(current.delay, null);
  assert.equal(current.destination, "Turku");
  assert.throws(() => departures({}, now));
});
test("Time uses Europe/Helsinki in winter, summer and across midnight", () => {
  assert.equal(clock(current.at, now), "10:35");
  assert.equal(clock(Date.parse(date + "T22:04:00Z"), now), "19.12 00:04");
  const june = Date.parse("2026-06-18T08:35:00Z");
  assert.equal(clock(june, june), "11:35");
});
test("Forecast changes order and delay, stale schedule alone would expire", () => {
  const delayed = withOrigin({
    scheduledTime: date + "T08:20:00Z",
    liveEstimateTime: date + "T08:38:00Z",
  });
  const upcoming = { ...train, trainNumber: 950 };
  const rows = departures([delayed, upcoming], now);
  assert.equal(rows[1].delay, 18);
  assert.equal(rows[1].at, Date.parse(date + "T08:38:00Z"));
  assert.equal(rows[0].number, 950);
});
test("Either whole train or HKI cancellation hides track and estimate. Downstream cancellation changes calls only.", () => {
  for (const t of [
    { ...train, cancelled: true },
    withOrigin({ cancelled: true, liveEstimateTime: scheduledTime }),
  ]) {
    const [row] = departures([t], now);
    assert.equal(row.cancelled, true);
    assert.equal(row.track, "");
    assert.equal(row.estimate, null);
  }
  const [short] = departures(
    [
      {
        ...train,
        timeTableRows: [
          origin,
          stop("PSL"),
          { ...stop("TKU"), cancelled: true },
        ],
      },
    ],
    now,
  );
  assert.equal(short.destination, "Pasila");
  assert.deepEqual(short.skipped, ["Turku"]);
  assert.equal(short.cancelled, false);
});
test("Ring trains lead with airport and the correct outbound branch", () => {
  for (const [line, branch, other, name] of [
    ["I", "TKL", "MYR", "Tikkurila"],
    ["P", "MYR", "TKL", "Myyrmäki"],
  ]) {
    const [row] = departures(
      [
        {
          ...train,
          trainCategory: "Commuter",
          commuterLineID: line,
          timeTableRows: [
            origin,
            ...["PSL", branch, "LEN", other, "HKI"].map(stop),
          ],
        },
      ],
      now,
    );
    assert.equal(row.label, line);
    assert.equal(row.via, name);
    assert.match(row.destination, /Airport/);
    assert.equal(row.calls.at(-1), "Helsinki");
  }
});
test("Only real surveyed Central tracks can be visited", () => {
  for (let i = 1; i <= 19; i++) {
    const pose = platformView(String(i));
    assert.equal(pose.length, 6);
    assert.ok(pose.every(Number.isFinite));
  }
  for (const v of ["", "20", "constructor", "1-3"])
    assert.equal(platformView(v), undefined);
});
test("Composition matches date, train, origin and time and orders wagons without counting a power car twice", () => {
  const result = formation(data, current);
  assert.deepEqual(result.types, ["Sm3"]);
  assert.equal(result.length, 160);
  assert.deepEqual(
    result.stock.map((x) => x.number),
    [6, 5],
  );
  assert.deepEqual(result.stock[0].services, ["Café"]);
  for (const r of [
    { ...current, date: "2026-12-19" },
    { ...current, number: 950 },
    { ...current, scheduled: now },
  ])
    assert.equal(formation(data, r), undefined);
  assert.equal(
    formation(
      {
        ...data,
        journeySections: [
          {
            ...part,
            beginTimeTableRow: { ...origin, stationShortCode: "PSL" },
          },
        ],
      },
      current,
    ),
    undefined,
  );
});
test("Fixed, public, identified HKI query and opt-in per-departure stock, independent caching and pacing", async () => {
  let time = now;
  const calls = [];
  const feed = createRailFeed(
    async (url, init) => {
      assert.equal(init.credentials, "omit");
      assert.equal(init.referrerPolicy, "no-referrer");
      assert.equal(init.redirect, "error");
      assert.equal(init.headers["Digitraffic-User"], "jussisaurio/hsl-3d");
      calls.push(url);
      return Response.json(url.includes("compositions") ? data : [train]);
    },
    () => time,
  );
  const board = await feed.board();
  assert.equal(board, await feed.board());
  assert.equal(calls.length, 1);
  assert.match(calls[0], /station\/HKI\?.*departing_trains=16/);
  assert.equal((await feed.composition(current)).length, 160);
  assert.equal(
    calls[1],
    "https://rata.digitraffic.fi/api/v1/compositions/2026-12-18/949",
  );
  assert.equal((await feed.composition(current)).length, 160);
  for (const bad of [
    { ...current, cancelled: true },
    { ...current, date: "../" },
    { ...current, number: "?" },
  ])
    assert.equal(await feed.composition(bad), undefined);
  await assert.rejects(
    feed.composition({ ...current, number: 950 }),
    (e) => e.retry === 3000,
  );
  time += refreshMs;
  await feed.board();
  await feed.composition(current);
  assert.equal(calls.length, 3);
  time += 180000;
  await feed.composition(current);
  assert.equal(calls.length, 4);
});
test("429 slows both endpoints and 404 composition is absent", async () => {
  let calls = 0,
    time = now;
  const feed = createRailFeed(
    async () =>
      ++calls === 1
        ? new Response(null, { status: 429, headers: { "retry-after": "85" } })
        : new Response(null, { status: 404 }),
    () => time,
  );
  await assert.rejects(feed.board(), (e) => e.retry === 85000);
  await assert.rejects(feed.composition(current), (e) => e.retry === 85000);
  assert.equal(calls, 1);
  time += 85000;
  assert.equal(await feed.composition(current), undefined);
  assert.equal(calls, 2);
});
test("Panel close aborts the active request", async () => {
  const ctrl = new AbortController();
  const feed = createRailFeed(
    (_, { signal }) =>
      new Promise((resolve, reject) =>
        signal.addEventListener("abort", () => reject(signal.reason)),
      ),
    () => now,
  );
  const request = feed.board(ctrl.signal);
  ctrl.abort();
  await assert.rejects(request, { name: "AbortError" });
});

test("Departure order can reverse on arrival, allowing time to reach the track", () => {
  const direct = (n, depart, arrive, extra = {}) => ({
    ...train,
    trainNumber: n,
    timeTableRows: [
      {
        ...origin,
        scheduledTime: new Date(now + depart * 60000).toISOString(),
      },
      {
        ...stop("TKL"),
        scheduledTime: new Date(now + arrive * 60000).toISOString(),
        commercialTrack: "5",
        ...extra,
      },
    ],
  });
  const rows = departures(
    [
      direct(10, 1, 25),
      direct(11, 3, 26, {
        liveEstimateTime: new Date(now + 19 * 60000).toISOString(),
      }),
      direct(12, 5, 14, { cancelled: true }),
      direct(13, 5, 4),
      direct(14, 6, 12, { trainStopping: false }),
      direct(15, 8, 17, { commercialStop: false }),
      { ...direct(16, 6, 14), cancelled: true },
      direct(17, 7, 10, { actualTime: scheduledTime }),
    ],
    now,
  );
  const options = compareArrivals(rows, "TKL", now);
  assert.deepEqual(
    options.map((x) => x.row.number),
    [11, 10, 13, 12, 16],
  );
  assert.equal(options[0].call.at, now + 19 * 60000);
  assert.equal(options[0].call.estimated, true);
  assert.equal(options[0].call.track, "5");
  assert.equal(options[1].call.estimated, false);
  assert.equal(options[2].call.at, null);
  assert.equal(options[3].call.track, "");
  assert.deepEqual(
    compareArrivals(rows, "TKL", now + 2 * 60000).map((x) => x.row.number),
    [11, 13, 12, 16],
  );
  assert.deepEqual(compareArrivals(rows, "XXX", now), []);
});
test("Ring trains offer one usable call per departure and exclude Central as a destination", () => {
  const rows = departures(
    [
      {
        ...train,
        timeTableRows: [
          origin,
          { ...stop("PSL"), cancelled: true },
          stop("LEN"),
          { ...stop("PSL"), scheduledTime: date + "T09:37:00Z" },
          stop("HKI"),
        ],
      },
    ],
    now,
  );
  const matches = compareArrivals(rows, "PSL", now);
  assert.equal(matches.length, 1);
  assert.equal(matches[0].call.at, Date.parse(date + "T09:37:00Z"));
  assert.deepEqual(compareArrivals(rows, "HKI", now), []);
});
test("Track changes persist per visit only across fresh, unambiguous assignments", async () => {
  let time = now;
  const visit = (minute, track) => ({
    ...stop("PSL"),
    scheduledTime: new Date(now + minute * 60000).toISOString(),
    commercialTrack: track,
  });
  let rows = [origin, visit(10, "11"), visit(64, "1")];
  const feed = createRailFeed(
    async () =>
      new Response(JSON.stringify([{ ...train, timeTableRows: rows }])),
    () => time,
  );
  const poll = async (ms = refreshMs) => {
    time += ms;
    return (await feed.board()).rows[0];
  };
  const initial = await poll(0);
  rows = [{ ...origin, commercialTrack: "9" }, visit(10, "12"), visit(64, "1")];
  for (let i = 0; i < 2; i++) {
    const current = await poll();
    assert.equal(current.was, "8");
    assert.equal(current.arrivals[0].was, "11");
    assert.equal(current.arrivals[1].was, undefined);
    assert.equal(initial.was, undefined);
  }
  rows = [origin, { ...visit(10, "12"), cancelled: true }, visit(65, "2")];
  const cancelled = await poll();
  assert.equal(cancelled.was, "9");
  assert.equal(cancelled.arrivals[0].track, "");
  assert.equal(cancelled.arrivals[0].was, undefined);
  assert.equal(cancelled.arrivals[1].was, undefined);
  rows = [{ ...origin, commercialTrack: "3" }, visit(10, "3"), visit(65, "1")];
  const stale = await poll(91000);
  assert.equal(stale.was, undefined);
  assert.equal(stale.arrivals[1].was, undefined);
});
