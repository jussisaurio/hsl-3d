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
    selected;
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
  track.visible = true;
  panel.update();
  button.onclick();
  assert.equal(selected, track);
  assert.equal(section.open, false);
  section.ontoggle();
  panel.update();
  assert.equal(loads, 1);
  panel.dispose();
  assert.equal(section.ontoggle, null);
});
