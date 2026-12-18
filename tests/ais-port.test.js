import { visits } from "../quay-visit.js";
import { readFileSync } from "node:fs";
import test from "node:test";
import assert from "node:assert/strict";
import {
  boardReader,
  requests,
  parseVisits,
  timeline,
  modelFor,
  freshBoard,
} from "../port-calls.js";
import { aisMetadata } from "../ais-data.js";

const now = Date.parse("2026-12-18T10:00:00Z");
const iso = (time) => new Date(time).toISOString();
const area = {
  eta: iso(now - 3600000),
  ata: iso(now - 3540000),
  etd: iso(now + 1800000),
  berthCode: "EK6",
  portAreaCode: "ES",
  portAreaName: "Eteläsatama",
};
const raw = {
  vesselName: "Example",
  portToVisit: "FIHEL",
  mmsi: 230000001,
  imoLloyds: 9999999,
  prevPort: "EETLL",
  nextPort: "FIMHQ",
  portAreaDetails: [area],
};
const data = { dataUpdatedTime: iso(now - 60000), portCalls: [raw] };
const call = parseVisits(data, 1, now).calls[0];
test("Helsinki arrivals and next ports, confirmed vs unconfirmed", () => {
  assert.equal(call.from, "Tallinn");
  assert.equal(call.to, "Mariehamn");
  const rows = timeline([call, call], now);
  assert.deepEqual(
    rows.map((e) => [e.arrival, e.actual, e.time]),
    [
      [true, true, call.ata],
      [false, false, call.etd],
    ],
  );
  assert.equal(timeline([call], call.etd + 60000).at(-1).actual, false);
  assert.deepEqual(timeline([call], call.etd + 16 * 60000), []);
  assert.deepEqual(
    timeline([{ ...call, ata: null, atd: now }], now).map((e) => [
      e.actual,
      e.arrival,
    ]),
    [[true, false]],
  );
  assert.deepEqual(
    timeline([{ ...call, ata: null, eta: now + 7 * 3600000, etd: null }], now),
    [],
  );
});
test("Ignore stale sources, future confirmations, other ports and missing ETA", () => {
  assert.throws(() =>
    parseVisits({ ...data, dataUpdatedTime: iso(now - 1800001) }, 1, now),
  );
  assert.throws(() => parseVisits({ portCalls: [] }, 1, now));
  assert.throws(() => parseVisits({}, 2, now));
  for (const edit of [
    { portToVisit: "FIMHQ" },
    { portAreaDetails: [{ ...area, ata: iso(now + 200000) }] },
    { portAreaDetails: [{ ...area, eta: null }] },
  ])
    assert.equal(
      parseVisits({ ...data, portCalls: [{ ...raw, ...edit }] }, 1, now).calls
        .length,
      0,
    );
  assert.equal(
    freshBoard({ checked: now, sourceTime: now }, now + 300000),
    false,
  );
  assert.equal(
    freshBoard({ checked: now, sourceTime: now - 1800000 }, now + 1),
    false,
  );
});
test("No linking by name. Match a fresh visible ship with compatible exact identifiers", () => {
  const meta = aisMetadata({ mmsi: call.mmsi, timestamp: now, imo: call.imo });
  const track = {
    visible: true,
    fix: { mmsi: call.mmsi, time: now / 1000, speed: 5 },
    meta,
  };
  assert.equal(meta.imo, call.imo);
  assert.equal(modelFor(call, [track], now), track);
  assert.equal(modelFor(call, [track], now + 121000), undefined);
  assert.equal(modelFor(call, [{ ...track, visible: false }], now), undefined);
  assert.equal(modelFor({ ...call, imo: 1234567 }, [track], now), undefined);
  assert.equal(modelFor({ ...call, mmsi: null }, [track], now), undefined);
  assert.equal(modelFor({ ...call, mmsi: 230000002 }, [track], now), undefined);
});
test("Nemo transition and cancelled calls", () => {
  const midnight = Date.parse("2026-12-31T22:00:00Z");
  assert.deepEqual(
    requests(now).map((r) => r.version),
    [1],
  );
  assert.deepEqual(
    requests(midnight - 3600000).map((r) => r.version),
    [1, 2],
  );
  assert.deepEqual(
    requests(midnight).map((r) => r.version),
    [2],
  );
  const visit = {
    eta: iso(midnight + 3600000),
    status: "Expected to Arrive",
    portOfCall: "FIHEL",
    vesselName: "Test",
    mmsi: "230000001",
    vesselId: "9999999",
    nextPortName: "Tallinn",
    berthCode: "FIHEL-ES-EK7",
  };
  const rows = parseVisits(
    [visit, { ...visit, status: "Cancelled" }],
    2,
    midnight,
  ).calls;
  assert.equal(rows.length, 1);
  assert.equal(rows[0].to, "Tallinn");
  assert.equal(rows[0].mmsi, call.mmsi);
  assert.equal(rows[0].berth, "EK7");
  assert.equal(rows[0].imo, call.imo);
});
test("On-demand, bounded requests, cooldown and rate limits", async () => {
  let time = now,
    n = 0;
  const read = boardReader(
    async (url, opts) => {
      assert.equal(new URL(url).searchParams.get("locode"), "FIHEL");
      assert.equal(opts.credentials, "omit");
      n++;
      return n === 2
        ? new Response(null, { status: 429, headers: { "retry-after": "600" } })
        : Response.json(data);
    },
    () => time,
  );
  const signal = new AbortController().signal;
  assert.equal(n, 0);
  const b = await read(signal);
  assert.equal(await read(signal), b);
  time += 120000;
  await assert.rejects(read(signal));
  time += 180000;
  assert.equal(freshBoard(await read(signal), time), false);
  assert.equal(n, 2);
});
test("Harbour watch board stays dormant while collapsed and stops on close", async (t) => {
  const prior = globalThis.document;
  t.after(() => {
    if (prior) globalThis.document = prior;
    else delete globalThis.document;
  });
  t.mock.timers.enable({ apis: ["Date"], now });
  let loads = 0,
    selected,
    spot;
  t.mock.method(globalThis, "fetch", async () => {
    loads++;
    return Response.json(data);
  });
  class Element {
    constructor() {
      this.children = [];
      this.hidden = false;
    }
    append(...items) {
      this.children.push(...items);
    }
    replaceChildren() {
      this.children = [];
    }
    setAttribute() {}
  }
  globalThis.document = { hidden: false, createElement: () => new Element() };
  const section = new Element(),
    list = new Element(),
    status = new Element();
  section.querySelector = (q) => (q === ".port-list" ? list : status);
  const { portPanel } = await import("../port-panel.js");
  const track = {
    fix: { mmsi: raw.mmsi, time: now / 1000, speed: 0 },
    visible: true,
  };
  const panel = portPanel(
    section,
    () => [track],
    (t) => {
      selected = t;
    },
    (q) => {
      spot = q;
    },
  );
  panel.update();
  assert.equal(loads, 0);
  section.open = true;
  section.ontoggle();
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(list.children.length, 2);
  assert.match(list.children[0].children[1].textContent, /Arrived/);
  assert.match(list.children[1].children[1].textContent, /Est. departure/);
  const button = list.children[0].children[3];
  assert.equal(button.hidden, false);
  track.visible = false;
  panel.update();
  assert.equal(button.hidden, true);
  button.onclick();
  assert.equal(selected, undefined);
  const berthButton = list.children[0].children[4];
  assert.equal(berthButton.textContent, "View berth");
  berthButton.onclick();
  assert.equal(spot.code, "EK6");
  assert.equal(selected, undefined);
  assert.equal(section.open, false);
  section.ontoggle();
  section.open = true;
  section.ontoggle();
  spot = undefined;
  berthButton.onclick();
  assert.equal(spot, undefined);
  track.visible = true;
  panel.update();
  list.children[0].children[3].onclick();
  assert.equal(selected, track);
  assert.equal(section.open, false);
  section.ontoggle();
  panel.update();
  section.open = true;
  section.ontoggle();
  const expired = list.children[0].children[4];
  t.mock.timers.tick(5 * 60000);
  expired.onclick();
  assert.equal(spot, undefined);
  assert.equal(list.children.length, 0);
  assert.equal(loads, 1);
  panel.dispose();
  assert.equal(section.ontoggle, null);
});

test("Quay lookups require matching FIHEL area and berth in each feed", () => {
  function locate(portAreaCode, berthCode) {
    const row = {
      ...raw,
      portAreaDetails: [{ ...area, portAreaCode, berthCode }],
    };
    return parseVisits({ ...data, portCalls: [row] }, 1, now).calls[0].quay;
  }
  function nemo(portAreaCode, berthCode) {
    const visit = {
      portOfCall: "FIHEL",
      vesselName: "Example",
      status: "Expected to Arrive",
      eta: "2027-01-03T08:00:00Z",
      portAreaCode,
      berthCode,
    };
    return parseVisits([visit], 2, now).calls[0].quay;
  }
  for (const [a, b] of [
    ["LS", "EK6"],
    ["ES", "EK7"],
    [null, "EO2"],
    ["LS", null],
    ["ES", "OTHER-ES-EK6"],
  ])
    assert.equal(locate(a, b), undefined);
  for (const b of ["FIHEL-LS-EK6", "OTHER-ES-EK6", "EK6", "FIHEL-ES-EK6-X"])
    assert.equal(nemo("FIHEL-ES", b), undefined);

  const walls = new Map(
    JSON.parse(readFileSync(new URL("../public/harbor.json", import.meta.url)))
      .walls,
  );
  // Start at the ramp, follow the quay towards open water. For EK6
  // the OSM line continues well beyond the 190 m ferry berth.
  for (const [a, b, id, i, j, span] of [
    ["ES", "EK6", 123367030, 3, 2, 190],
    ["ES", "EO2", 499729192, 9, 0],
    ["LS", "LJ7", 1136150350, 6, 3],
    ["LS", "LJ8", 653692302, 19, 21],
  ]) {
    const q = locate(a, b);
    assert.equal(q.code, b);
    assert.deepEqual(nemo("FIHEL-" + a, "FIHEL-" + a + "-" + b), q);
    const wall = walls.get(id),
      [x, z] = wall[i],
      [endX, endZ] = wall[j];
    const dx = endX - x,
      dz = endZ - z,
      len = Math.hypot(dx, dz),
      t = (span ?? len) / (2 * len);
    assert.ok(Math.hypot(q.x - x - dx * t, q.z - z - dz * t) < 1, b);
    assert.ok(
      Math.abs((Math.sin(q.yaw) * dx + Math.cos(q.yaw) * dz) / len) < 0.02,
      b,
    );
  }
});

test("repeat ferry visits retain paired times, never linking by berth or name", () => {
  const track = {
    visible: true,
    fix: { mmsi: raw.mmsi, time: now / 1000, speed: 5 },
    meta: { imo: raw.imoLloyds },
  };
  const previous = {
    ...call,
    eta: now - 7200000,
    ata: now - 7100000,
    atd: now - 4000000,
  };
  const upcoming = {
    ...call,
    eta: now + 3600000,
    ata: null,
    etd: now + 5000000,
  };
  const calls = [upcoming, previous, call, call];
  const noHull = { ...track, visible: false };
  assert.equal(visits(calls, now, null, noHull)[0].call, call);
  assert.equal(modelFor(call, [noHull], now), undefined);
  assert.deepEqual(
    visits(calls, now, null, track).map((v) => v.call),
    [call, previous, upcoming],
  );
  assert.deepEqual(
    visits(calls, now, call.quay).map((v) => v.call),
    [call, upcoming, previous],
  );
  assert.deepEqual(
    visits(calls, now, null, { ...track, meta: { imo: 1234567 } }),
    [],
  );
  assert.deepEqual(visits(calls, now + 121000, null, track), []);
  assert.deepEqual(visits([{ ...call, mmsi: null }], now, null, track), []);
  assert.equal(visits([call], now, call.quay)[0].departure, call.etd);
  assert.equal(
    visits([{ ...call, etd: call.ata - 30 }], now, call.quay)[0].departure,
    null,
  );
});
test("no future confirmation or expired call on chart", () => {
  for (const patch of [
    { ata: now + 30000 },
    { atd: now + 50000 },
    { ata: null, eta: now + 7 * 3600000 },
    { etd: now - 16 * 60000 },
    { status: "Departed" },
    { ata: now - 120 * 60000, atd: now - 100 * 60000 },
  ])
    assert.deepEqual(visits([{ ...call, ...patch }], now, call.quay), []);
});
