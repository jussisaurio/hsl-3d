import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { eventRow, hfpEvents } from "../hfp-events.js";
import { eventDisplay } from "../event-display.js";
const mqtt = createRequire(import.meta.resolve("mqtt"))("mqtt-packet");
const source = "tram/0040/00631",
  journey = "1004/1/10:03";
const topic = (k) =>
  "/hfp/v2/journey/ongoing/" +
  k +
  "/" +
  source +
  "/1004/1/Munkkiniemi/10:03/1130432/4/60;24/19/73/07/230";
const watch = { id: "7-631", mode: "tram", line: "4", token: 2 };
const now = 1797581699;
const data = {
  oper: 7,
  veh: 631,
  tsi: now,
  desi: "4",
  tst: "2026-12-18T08:14:59.254Z",
  "tlp-requestid": 213,
};
function row(kind, fields = {}, name = topic(kind)) {
  return eventRow(
    name,
    JSON.stringify({ [kind.toUpperCase()]: { ...data, ...fields } }),
    source,
    journey,
    watch,
    now,
  );
}
test("owner, trip, service, freshness and payload must agree; DEP uses stop not next_stop", () => {
  for (const kind of ["ars", "dep", "doo", "doc"]) {
    assert.deepEqual(row(kind, { stop: 2252402 }), {
      kind,
      at: now * 1000 + 254,
      stop: 2252402,
    });
    assert.equal(row(kind, { stop: null }).stop, null);
    for (const change of [
      { oper: 40 },
      { veh: 35 },
      { tsi: now - 31 },
      { tsi: now + 8 },
      { desi: "4B" },
    ])
      assert.equal(row(kind, change), undefined);
    for (const key of ["0040", "1004", "10:03"])
      assert.equal(row(kind, {}, topic(kind).replace(key, "00")), undefined);
  }
  assert.equal(row("tla", { "tlp-decision": "GREEN" }), undefined);
  assert.equal(
    row("tlr", { "tlp-prioritylevel": "normal", "tlp-requestid": 256 }),
    undefined,
  );
});
test("paired ACK before TLR, muted requests and unmatched replies", () => {
  const log = [],
    stamp = now * 1000 + 300;
  const add = (e) => eventDisplay(log, e, stamp);
  const ack = row("tla", { "tlp-decision": "ACK" });
  assert.equal(add(ack)[0].title, "Acknowledged");
  add(ack);
  assert.equal(log.length, 1);
  const req = row("tlr", {
    "tlp-prioritylevel": "normal",
    "signal-groupid": 589,
  });
  const rows = add(req);
  assert.equal(rows.length, 1);
  assert.equal(rows[0].detail, "Group 589 · #213 · ACK");
  assert.doesNotMatch(JSON.stringify(rows), /green/i);
  const muted = row("tlr", {
    "tlp-prioritylevel": "norequest",
    "tlp-reason": "AHEAD",
  });
  const out = add({ ...muted, at: stamp + 100 });
  assert.equal(out[0].title, "No request sent");
  assert.match(out[0].detail, /ahead/);
  assert.equal(
    add({ ...ack, at: stamp + 200, decision: "NAK" })[0].title,
    "Negative reply",
  );
  const late = eventDisplay(
    [req],
    { ...ack, at: stamp + 11000 },
    stamp + 11000,
  );
  assert.equal(late.length, 2);
});
test("dwell requires matching stop and logs expire and cap", () => {
  const log = [];
  const a = row("ars", { stop: "1234567" }),
    d = row("dep", { stop: 1234567 });
  eventDisplay(log, a, a.at);
  const lines = eventDisplay(
    log,
    { ...d, at: d.at + 12000 },
    d.at + 12000,
    new Map([[d.stop, "Kamppi"]]),
  );
  assert.equal(lines[0].detail, "Kamppi · 12 s since arrival");
  assert.equal(
    eventDisplay([a], { ...d, stop: 1234568 }, d.at)[0].detail,
    "Stop 1234568",
  );
  for (let i = 1; i <= 200; i++)
    eventDisplay(log, { ...a, at: a.at + i }, a.at + i);
  assert.equal(log.length, 32);
  assert.deepEqual(eventDisplay(log, null, a.at + 200000), []);
});
test("one socket, one vehicle, six narrow filters, resubscribe, unsubscribe and denied access", () => {
  const packets = [],
    messages = [];
  const socket = {
    readyState: 1,
    send: (packet) => packets.push(Buffer.from(packet)),
  };
  const signals = hfpEvents((m) => messages.push(m));
  const vp = topic("vp").split("/");
  const position = (t = vp) =>
    signals.position(t, { ...data, tsi: Date.now() / 1000 }, watch.id);
  const ack = (id, code = 0) =>
    signals.ack(0x90, Uint8Array.of(0, id, 0, 0, 0, 0, 0, code), 0, 8);
  signals.select(watch);
  signals.connected(socket);
  position(topic("vp").replace("0040", "+").split("/"));
  assert.equal(packets.length, 0);
  position();
  position();
  const topics = ["tlr", "tla", "ars", "dep", "doo", "doc"].map(
    (k) => "/hfp/v2/journey/ongoing/" + k + "/" + source + "/#",
  );
  assert.deepEqual(packets, [
    mqtt.generate({
      cmd: "subscribe",
      messageId: 2,
      subscriptions: topics.map((topic) => ({ topic, qos: 0 })),
    }),
  ]);
  ack(2);
  assert.equal(messages.at(-1).status, "listening");
  signals.disconnected();
  assert.equal(messages.at(-1).status, "offline");
  signals.connected(socket);
  position();
  assert.equal(packets.length, 2);
  ack(3);
  signals.select(null);
  assert.deepEqual(
    packets[2],
    mqtt.generate({
      cmd: "unsubscribe",
      messageId: 4,
      unsubscriptions: topics,
    }),
  );
  position();
  assert.equal(packets.length, 3);
  signals.select(watch);
  position();
  ack(5, 128);
  assert.equal(messages.at(-1).status, "unavailable");
  assert.equal(packets.length, 5);
  position();
  assert.equal(packets.length, 5);
  signals.select(watch);
  position();
  position(topic("vp").replace("10:03", "10:10").split("/"));
  assert.equal(messages.at(-1).status, "ended");
});
