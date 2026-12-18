import { together, suggestions } from "./meeting.mjs";
import { decodeShore } from "./shore.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { reachEngine, decode, serviceStart } from "./reach-engine.mjs";

const bytes = readFileSync(new URL("./network.pack", import.meta.url));
const shoreBytes = readFileSync(new URL("./shore.pack", import.meta.url));
const data = await decode(bytes),
  shore = await decodeShore(shoreBytes, data),
  engine = reachEngine(data, shore);
function synthetic() {
  const stops = [0, 1, 2, 3, 4, 5].map((i) => [
    i,
    "",
    "",
    60 + i * 0.02,
    25,
    3,
  ]);
  const patterns = [
    { line: "A", parts: [0, 0, 0, 1, 1, 100, 100, 1, 2, 200, 200, 2] },
    { line: "B", parts: [2, 0, 0, 1, 3, 100, 100, 2] },
    { line: "C", parts: [3, 0, 0, 1, 4, 50, 50, 2] },
    { line: "D", parts: [0, 0, 0, 0, 5, 50, 50, 2] },
  ];
  return reachEngine({
    format: 2,
    stops,
    patterns,
    calendar: [0, 1, 2],
    start: "2026-12-17",
    end: "2026-12-19",
    masks: [[0], [1], []],
    minima: [[2, 2, 180]],
    maxTime: 86800,
    groups: [
      [86410, 0],
      [389, 1, 390, 1, 549, 2, 550, 2, 10, 3],
    ],
  });
}
const start = serviceStart("2026-12-18");
test("GTFS noon relative time on DST transitions", () => {
  assert.equal(serviceStart("2026-03-29"), Date.parse("2026-03-28T21:00Z"));
  assert.equal(serviceStart("2026-10-25"), Date.parse("2026-10-24T22:00Z"));
});
test("overlapping service days, calendar exceptions, boarding and alighting permissions and transfer minima", () => {
  const e = synthetic(),
    q = { at: start, lat: 60, lon: 25, minutes: 10 };
  const result = e.compute(q);
  assert.deepEqual([...result.arrivals], [0, -1, 210, 490, 600, -1]);
  assert.deepEqual(result.route(0), []);
  assert.equal(result.route(1), null);
  assert.deepEqual(
    result.route(4).map((l) => l.line),
    ["A", "B", "C"],
  );
  assert.deepEqual(
    [...e.compute({ ...q, at: start + 86400000 }).arrivals],
    [0, -1, -1, -1, -1, -1],
  );
  assert.deepEqual(
    [...e.compute({ ...q, at: start + 10001 }).arrivals],
    [0, -1, -1, -1, -1, -1],
  );
  for (const bad of [
    { at: e.last },
    { at: e.first - 1 },
    { lat: NaN },
    { minutes: 90 },
  ])
    assert.throws(() => e.compute({ ...q, ...bad }));
});
test("for every node, shorter searches match slicing the longest horizon", () => {
  const at = engine.first + 86400000;
  const q = { lat: 60.171, lon: 24.943, at };
  const { arrivals, route } = engine.compute(q);
  for (const minutes of [10, 20, 30])
    assert.deepEqual(
      engine.compute({ ...q, minutes }).arrivals,
      arrivals.map((s) => (s > minutes * 60 ? -1 : s)),
    );
  for (let i = 0; i < arrivals.length; i++) {
    const legs = route(i);
    if (arrivals[i] < 0) assert.equal(legs, null);
    else if (legs.length) {
      assert.equal(legs.at(-1).to, i);
      assert.equal(legs.at(-1).arrival, at + arrivals[i] * 1000);
      let t = at;
      for (const leg of legs) {
        assert.ok(leg.departure >= t && leg.arrival >= leg.departure);
        t = leg.arrival;
      }
    }
  }
});
test(
  "December 18 snapshot regression including weekend night and Christmas Eve",
  { skip: data.version !== "2026-12-18 05:28:15" },
  () => {
    const ix = (id) => data.stops.findIndex((s) => s[0] === id);
    function at(id, t) {
      const s = data.stops[ix(id)];
      return engine.compute({
        lat: s[3],
        lon: s[4],
        at: Date.parse(t + ":00+02:00"),
      });
    }
    const c = at(1020503, "2026-12-18T08:00");
    assert.deepEqual(
      [10, 20, 30, 60].map(
        (m) => c.arrivals.filter((v) => v >= 0 && v <= m * 60).length,
      ),
      [83, 456, 1446, 4882],
    );
    for (const [id, duration, lines] of [
      [1250501, 480, ["K"]],
      [4530551, 1980, ["I"]],
      [1520702, 2100, ["4", "19"]],
    ]) {
      assert.equal(c.arrivals[ix(id)], duration);
      assert.deepEqual(
        c.route(ix(id)).map((l) => l.line),
        lines,
      );
    }
    assert.equal(at(1030701, "2026-12-18T12:00").arrivals[ix(1520702)], 900);
    assert.equal(at(1020503, "2026-12-19T00:12").arrivals[ix(1250501)], 960);
    assert.deepEqual(
      at(1020503, "2026-12-24T11:00")
        .route(ix(1520702))
        .map((l) => l.line),
      ["5T", "19"],
    );
  },
);
test("worker answers itinerary after transferring arrival data, rejects stale selection", async (t) => {
  let response;
  t.mock.method(
    globalThis,
    "fetch",
    async (url) => new Response(url === "shore" ? shoreBytes : bytes),
  );
  globalThis.self = {
    postMessage(data, transfer) {
      response = structuredClone(data, { transfer });
    },
  };
  t.after(() => delete globalThis.self);
  await import("./reach.worker.mjs");
  const send = async (data) => {
    await self.onmessage({ data });
    return response;
  };
  const init = await send({
    action: "init",
    id: 0,
    url: "local",
    shore: "shore",
  });
  assert.equal(init.stops.length, data.stops.length);
  const search = await send({
    action: "search",
    id: 1,
    lat: 60.171,
    lon: 24.943,
    at: engine.first + 86400000,
  });
  const index = search.arrivals.findIndex((t) => t > 1000);
  assert.ok(index >= 0);
  const itinerary = await send({ action: "route", id: 2, index, revision: 1 });
  assert.ok(itinerary.legs.length);
  assert.equal(itinerary.friend, null);
  assert.equal(itinerary.times[0], null);
  for (const slot of [1, 2]) {
    const expected = engine.compute({
      lat: 60.171,
      lon: 24.943,
      at: engine.first + 86400000 + slot * 1800000,
    });
    assert.equal(itinerary.times[slot], expected.arrivals[index]);
  }
  assert.match(
    (await send({ action: "route", id: 3, index, revision: 0 })).error,
    /New search/,
  );
  const at = serviceStart(data.start) + 86400000 + 8.5 * 3600000;
  const from = (code) => {
    const stop = data.stops.find((s) => s[1] === code);
    return { lat: stop[3], lon: stop[4] };
  };
  const a = from("H0093"),
    b = from("H0035");
  const pair = await send({ action: "search", id: 4, ...a, friend: b, at });
  const first = engine.compute({ ...a, at, meetup: true });
  const second = engine.compute({ ...b, at, meetup: true });
  assert.deepEqual(pair.pair[0], first.arrivals);
  assert.deepEqual(pair.pair[1], second.arrivals);
  let stop = -1;
  for (let i = 0; i < data.stops.length; i++) {
    const u = first.arrivals[i],
      v = second.arrivals[i];
    assert.equal(pair.arrivals[i], u < 0 || v < 0 ? -1 : Math.max(u, v));
    if (u > 0 && v > 0 && (stop < 0 || pair.arrivals[i] < pair.arrivals[stop]))
      stop = i;
  }
  assert(stop >= 0);
  const routes = await send({
    action: "route",
    id: 5,
    revision: 4,
    index: stop,
  });
  assert.deepEqual(routes.legs, first.route(stop));
  assert.deepEqual(routes.friend.legs, second.route(stop));
  for (const slot of [1, 2]) {
    const later = at + slot * 1800000;
    const [u, v] = [a, b].map(
      (origin) =>
        engine.compute({ ...origin, at: later, meetup: true }).arrivals[stop],
    );
    assert.equal(routes.times[slot], u < 0 || v < 0 ? -1 : Math.max(u, v));
  }
  const solo = await send({ action: "search", id: 6, ...a, at });
  assert.equal(solo.pair, null);
  assert.equal(
    (await send({ action: "route", id: 7, index: stop, revision: 6 })).friend,
    null,
  );
});
test("a faster direct walk cannot erase a usable transit transfer, or chain walks", () => {
  const net = {
    format: 2,
    stops: [0, 810, 1050, 1310, 3000].map((m, i) => [
      i,
      "",
      "",
      60 + m / 111320,
      25,
      3,
    ]),
    calendar: [0, 0],
    start: "2026-12-17",
    end: "2026-12-18",
    masks: [[0]],
    minima: [],
    maxTime: 1210,
    patterns: [
      { line: "A", parts: [0, 0, 0, 1, 1, 780, 780, 2] },
      { line: "B", parts: [2, 0, 0, 1, 4, 100, 100, 2] },
      { line: "C", parts: [3, 0, 0, 1, 4, 20, 20, 2] },
    ],
    groups: [[0, 0, 1062, 1, 1070, 1, 1100, 2]],
  };
  const q = { at: start, lat: 60, lon: 25, minutes: 20 };
  const result = reachEngine(net).compute(q);
  assert.deepEqual(result.route(1), []);
  assert.equal(result.arrivals[2], -1);
  const meeting = reachEngine(net).compute({ ...q, meetup: true });
  assert.equal(meeting.arrivals[2], 1063);
  assert.equal(meeting.arrivals[3], -1);
  const finish = meeting.route(2).at(-1);
  assert.equal(finish.finish, true);
  assert.equal(finish.walkSeconds, 283);
  assert.equal(finish.arrival, start + 1063000);
  assert.equal(
    reachEngine({ ...net, minima: [[1, 2, 350]] }).compute({
      ...q,
      meetup: true,
    }).arrivals[2],
    1130,
  );
  assert.equal(result.arrivals[4], 1170);
  assert.deepEqual(
    result.route(4).map((l) => [l.line, l.walkSeconds]),
    [
      ["A", 0],
      ["B", 223],
    ],
  );
  // Missing the feeder by a millisecond precludes both connections.
  assert.equal(
    reachEngine(net)
      .compute({ ...q, at: start + 1 })
      .route(4),
    null,
  );
  // An explicit inter-platform minimum supersedes the default walk buffer.
  assert.equal(
    reachEngine({ ...net, minima: [[1, 2, 300]] })
      .compute(q)
      .route(4),
    null,
  );
});
test(
  "line labels preserve rail, ferry and tram services including both H modes",
  { skip: data.version !== "2026-12-18 05:28:15" },
  () => {
    const labels = new Set(
      data.patterns.map(
        ({ line, parts }) => data.stops[parts[0]][5] + "/" + line,
      ),
    );
    for (const id of [
      "0/13",
      "0/15",
      "0/5T",
      "0/H",
      "109/H",
      "109/I",
      "109/P",
      "109/Z",
      "1/M1",
      "1/M2",
      "4/19",
      "3/600",
    ])
      assert.ok(labels.has(id), id);
  },
);
test("the first searchable date covers previous-day journeys on a DST change", () => {
  const net = reachEngine({
    format: 2,
    start: "2026-03-29",
    end: "2026-03-30",
    calendar: [0, 0],
    masks: [[]],
    minima: [],
    groups: [],
    patterns: [],
    stops: [],
    maxTime: 26 * 3600,
  });
  assert.equal(net.first, serviceStart("2026-03-28") + 26 * 3600000);
});

import { crossing, transferCosts } from "./bake-shore.mjs";
import { navigatorFor, layers, bytes as shoreSize, cell } from "./shore.mjs";
import { gunzipSync } from "node:zlib";

test("reject a shoreline cache computed on a different schedule", async () => {
  await assert.rejects(
    decodeShore(shoreBytes, { ...data, sha256: "different" }),
    /do not match/,
  );
});

test("mapped walking crossings exclude restricted, rail and highway bridges", () => {
  const bridge = { class: "path", subclass: "footway", brunnel: "bridge" };
  assert.ok(crossing(bridge));
  assert.ok(crossing({ class: "pier" }));
  for (const change of [
    { class: "rail" },
    { class: "motorway" },
    { class: "trunk" },
    { class: "ferry" },
    { class: "path_construction" },
    { foot: "no" },
    { access: "private" },
    { subclass: "cycleway" },
  ]) {
    assert.equal(crossing({ ...bridge, ...change }), false);
  }
});

test("a bridge detour counts against the transfer limit and blocked corners do not connect", () => {
  const mask = new Uint8Array(shoreSize),
    l = layers[0];
  const x = l.x + 250,
    y = l.y + 250;
  function water(x, y) {
    const k = (y - l.y) * l.stride + x - l.x;
    mask[k >> 3] |= 1 << (k & 7);
  }
  for (let i = -185; i <= 185; i++) if (i !== 10) water(x, y + i);
  const nav = navigatorFor(mask, []),
    a = [x - 10, y, 0],
    b = [x + 10, y, 0],
    path = [];
  assert.equal(nav.walk(a, b, 95, 115), Infinity);
  const meters = nav.walk(a, b, 95, 350, path);
  assert.ok(meters > 115 && meters < 150);
  assert.ok(path.some(([lat, lon]) => cell(lat, lon)[1] === y + 10));
  assert.equal(nav.walk(b, a, 95, 350), meters);
  water(x - 1, y + 10);
  assert.equal(nav.walk(a, b, 95, 850), Infinity);
});

test("the baked transfer costs reproduce from bundled mask and stop positions", () => {
  const full = gunzipSync(shoreBytes);
  const { costs } = JSON.parse(full.subarray(shoreSize));
  assert.deepEqual(
    transferCosts(full.subarray(0, shoreSize), data.stops),
    costs,
  );
});

test(
  "Suomenlinna needs a ferry from nearby unconnected islands, with both docks retained",
  { skip: data.version !== "2026-12-18 05:28:15" },
  () => {
    const at = Date.parse("2026-12-18T08:00:00+02:00");
    const index = (code) => data.stops.findIndex((s) => s[1] === code);
    const old = reachEngine(data);
    const main = index("H0098"),
      service = index("H0096");
    for (const [lat, lon] of [
      [60.154, 24.99],
      [60.153, 24.977],
    ]) {
      const q = { lat, lon, at };
      assert.deepEqual(old.compute(q).route(main), []);
      const result = engine.compute(q);
      assert.equal(result.offshore, false);
      assert.equal(result.route(main), null);
    }
    const sea = engine.compute({ lat: 60.151, lon: 24.987, at });
    assert.equal(sea.offshore, true);
    assert.equal(sea.route(main), null);
    const land = engine.compute({ lat: 60.15, lon: 24.981, at });
    for (const i of [main, service]) {
      assert.deepEqual(land.route(i), []);
      const s = data.stops[i];
      assert.equal(engine.compute({ lat: s[3], lon: s[4], at }).arrivals[i], 0);
    }
  },
);

test(
  "South Harbour detour reaches the ferry on foot but exceeds a transfer walk",
  { skip: data.version !== "2026-12-18 05:28:15" },
  () => {
    const at = Date.parse("2026-12-18T08:00:00+02:00");
    const a = data.stops.findIndex((s) => s[1] === "H0433"),
      b = data.stops.findIndex((s) => s[1] === "H0099");
    const q = { lat: data.stops[a][3], lon: data.stops[a][4], at };
    const result = engine.compute(q);
    assert.deepEqual(result.route(b), []);
    assert.ok(result.approach(b).length > 2);
    assert.equal(result.arrivals[b], 397);
    assert.equal(shore.transfer(a, b, 284), Infinity);
    assert.equal(shore.transfer(b, a, 284), Infinity);
  },
);

import { destinationSearch, boardingGap, interval } from "./destination.mjs";
test("Stop lookup preserves distinct platforms, accents and exact codes", () => {
  const lookup = destinationSearch([
    [1, "H0102", "Töölö"],
    [2, "H0103", "Töölö"],
    [3, "H0104", "Töölön tori"],
    [4, "H2333", "Töölö"],
  ]);
  const arrivals = [80, 20, 10, -1];
  assert.deepEqual(lookup("toolo", arrivals), [1, 0, 2, 3]);
  assert.deepEqual(lookup(" H2333 ", arrivals), [3]);
  assert.deepEqual(lookup("0103", arrivals), [1]);
  assert.deepEqual(lookup("T", arrivals), []);
  assert.deepEqual(lookup("torI", arrivals), [2]);
});
test("Walk, boarding gaps and riding time reproduce actual stop arrivals", () => {
  const at = serviceStart(data.start) + 86400000 + 8 * 3600000;
  const r = engine.compute({ lat: 60.17, lon: 24.94, at });
  let changes = 0;
  r.arrivals.forEach((value, i) => {
    if (value < 0) return;
    const legs = r.route(i);
    if (!legs.length) return;
    let seconds = 0;
    for (const leg of legs) {
      seconds +=
        boardingGap(at + seconds * 1000, leg) +
        leg.walkSeconds +
        (leg.arrival - leg.departure) / 1000;
    }
    assert.equal(seconds, value);
    changes += legs.length - 1;
  });
  assert.ok(changes > 0);
  assert.equal(interval(0), "0 s");
  assert.equal(interval(125), "2 min 5 s");
});
test("meeting choices use the slower arrival, cap the trade-off at five minutes and respect the window", () => {
  const a = [0, 400, -1, 700, 400, 701],
    b = [-1, 200, 30, 699, 280, 701];
  const times = together(a, b);
  assert.deepEqual([...times], [-1, 400, -1, 700, 400, 701]);
  assert.deepEqual(suggestions(times, a, b, 800), { earliest: 4, balanced: 3 });
  assert.deepEqual(suggestions(times, a, b, 699), { earliest: 4, balanced: 4 });
  assert.deepEqual(suggestions(times, a, b, 300), {
    earliest: -1,
    balanced: -1,
  });
});

import { deadline } from "./deadline.mjs";
test("Helsinki arrival deadlines handle rollover, skipped and repeated wall times", () => {
  assert.equal(deadline("00:00", start + 85500000), start + 86400000);
  assert.equal(
    deadline("03:30", Date.parse("2026-03-28T22:30Z")),
    Date.parse("2026-03-30T00:30Z"),
  );
  assert.equal(
    deadline("03:30", Date.parse("2026-10-24T23:30Z")),
    Date.parse("2026-10-25T00:30Z"),
  );
  assert.equal(
    deadline("03:30", Date.parse("2026-10-25T00:45Z")),
    Date.parse("2026-10-25T01:30Z"),
  );
  assert.equal(deadline("24:15", start), undefined);
});
test("Reverse trips recover the last feasible ride across midnight with waits, restrictions and transfers", () => {
  const e = synthetic();
  const q = { lat: 60.08, lon: 25, at: start + 600000, reverse: true };
  const r = e.compute(q);
  assert.deepEqual([...r.arrivals], [590, 490, 210, 50, 0, -1]);
  assert.deepEqual(
    r
      .route(0)
      .map((l) => [
        l.line,
        l.from,
        l.to,
        l.departure - start,
        l.arrival - start,
      ]),
    [
      ["A", 0, 2, 10000, 210000],
      ["B", 2, 3, 390000, 490000],
      ["C", 3, 4, 550000, 600000],
    ],
  );
  assert.equal(e.compute({ ...q, at: q.at - 1 }).arrivals[0], -1);
  assert.equal(e.compute({ ...q, lat: 60.1 }).arrivals[0], -1);
  assert.equal(
    e.compute({ ...q, lat: 60, at: start, reverse: false }).arrivals[4],
    600,
  );
  assert.throws(() => e.compute({ ...q, at: e.first + 3599999 }));
  assert.throws(() => e.compute({ ...q, meetup: true }));
});
test("Reverse links keep directional change minima and walk to destination in forward order", () => {
  const stops = [60, 60.02, 60.021, 60.04].map((lat, i) => [
    i,
    "",
    "",
    lat,
    25,
    3,
  ]);
  const run = (minima) =>
    reachEngine({
      format: 2,
      stops,
      patterns: [
        { line: "A", parts: [0, 0, 0, 1, 1, 100, 100, 2] },
        { line: "B", parts: [2, 0, 0, 1, 3, 100, 100, 2] },
      ],
      calendar: [0],
      start: "2026-12-18",
      end: "2026-12-18",
      masks: [[0]],
      minima,
      maxTime: 6400,
      groups: [[6000, 0, 6300, 1]],
    }).compute({ lat: 60.041, lon: 25, at: start + 6520000, reverse: true });
  assert.equal(run([[1, 2, 201]]).arrivals[0], -1);
  const result = run([[2, 1, 201]]);
  assert.equal(result.arrivals[0], 520);
  const [a, b, end] = result.route(0);
  assert.equal(a.walkSeconds, 0);
  assert.equal(b.walkSeconds, 104);
  assert.equal(end.finish, true);
  assert.equal(end.arrival, start + 6504000);
});
test("Full network reverse searches reproduce routes in chronological order through the final walk", () => {
  const query = {
    lat: 60.171,
    lon: 24.943,
    at: start + 86400000,
    reverse: true,
  };
  const r = engine.compute(query);
  let transit = 0,
    transfers = 0;
  for (let i = 0; i < r.arrivals.length; i++) {
    const path = r.route(i);
    if (!path?.length) continue;
    transit++;
    assert.equal(path[0].from, i);
    assert.equal(path[0].departure, query.at - r.arrivals[i] * 1000);
    assert.ok(path.at(-1).arrival <= query.at);
    for (let j = 1; j < path.length; j++) {
      const l = path[j];
      if (l.finish) continue;
      transfers++;
      assert.ok(
        l.departure >= path[j - 1].arrival + (60 + l.walkSeconds) * 1000,
      );
    }
  }
  assert.ok(transit > 100 && transfers > 50);
});
