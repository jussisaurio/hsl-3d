import { test } from "node:test";
import assert from "node:assert/strict";
import { sharedRadio, priorityDisplay } from "../cab-radio.js";
import { cabDisplay } from "../cab-display.js";
import { eventRow } from "../hfp-events.js";

const tram = { id: "7-631", mode: "tram", line: "4", speed: 6 };
function setup() {
  const page = new EventTarget();
  const feeds = [];
  const watch = sharedRadio((v, line, send) => {
    const state = { send, done: false };
    feeds.push(state);
    return () => {
      state.done = true;
    };
  });
  const read = priorityDisplay(watch, page);
  return { watch, page, read, feeds };
}
const request = { kind: "tlr", at: 100000, id: 0, level: "normal", group: 589 };
const reply = { kind: "tla", at: 100000, id: 0, decision: "ACK" };
const packet = (event) => ({ status: "listening", event });

test("cab and recorder share one selected subscription and stop independently", async () => {
  const { watch, read, feeds } = setup();
  read(tram, 98);
  feeds[0].send(packet(request));
  const recorder = [];
  const stop = watch(tram, "4", (p) => recorder.push(p));
  await Promise.resolve();
  assert.equal(feeds.length, 1);
  assert.deepEqual(recorder, [{ status: "listening" }]);
  feeds[0].send(packet(reply));
  assert.equal(recorder.length, 2);
  stop();
  assert.equal(feeds[0].done, false);
  assert.equal(read(tram, 100).label, "TLP G589 ACK");
  read(null, 100);
  assert.equal(feeds[0].done, true);
});

test("same-stamp HFP replies arriving first, delayed matching request and expiry", () => {
  const { read, feeds } = setup();
  read(tram, 97);
  const row = (kind, extra) =>
    eventRow(
      "/hfp/v2/journey/ongoing/" +
        kind +
        "/tram/0040/00631/1004/1/test/10:03/1130432/",
      JSON.stringify({
        [kind.toUpperCase()]: {
          oper: 7,
          veh: 631,
          desi: "4",
          tsi: 100,
          "tlp-requestid": 0,
          ...extra,
        },
      }),
      "tram/0040/00631",
      "1004/1/10:03",
      tram,
      100,
    );
  feeds[0].send(packet(row("tla", { "tlp-decision": "ACK" })));
  assert.equal(read(tram, 99.999), undefined);
  assert.equal(read(tram, 100).label, "TLP ACK");
  feeds[0].send(
    packet(
      row("tlr", { "tlp-prioritylevel": "normal", "signal-groupid": 589 }),
    ),
  );
  const display = read(tram, 100);
  assert.equal(display.label, "TLP G589 ACK");
  assert.doesNotMatch(display.text, /green|grant/i);
  assert.equal(read(tram, 109.99), display);
  assert.equal(read(tram, 110), undefined);
});

test("requests, suppressed requests, negative replies and request id reuse", () => {
  const { read, feeds } = setup();
  read(tram, 99);
  for (const e of [
    request,
    { ...reply, at: 101000, decision: "NAK" },
    { ...request, at: 102000, level: "norequest" },
    { ...reply, at: 103000 },
    { ...request, at: 105000, level: "high" },
    { ...reply, at: 116000 },
  ])
    feeds[0].send(packet(e));
  assert.equal(read(tram, 100.9).label, "TLP G589 REQ");
  assert.equal(read(tram, 101.1).label, "TLP G589 NAK");
  assert.equal(read(tram, 102).label, "TLP G589 SKIP");
  assert.equal(read(tram, 103).label, "TLP ACK");
  assert.equal(read(tram, 105).label, "TLP G589 HIGH");
  assert.equal(read(tram, 116).label, "TLP ACK");
});

test("hide, service change, stale callbacks, loss of feed and non-road modes", () => {
  const { read, page, feeds } = setup();
  read(tram, 99);
  feeds[0].send(packet(request));
  page.hidden = true;
  page.dispatchEvent(new Event("visibilitychange"));
  assert.ok(feeds[0].done);
  assert.equal(read(tram, 101), undefined);
  assert.equal(feeds.length, 1);
  page.hidden = false;
  read(tram, 101);
  feeds[0].send(packet(request));
  assert.equal(read(tram, 101), undefined);
  feeds[1].send(packet(request));
  feeds[1].send({ status: "offline" });
  assert.equal(read(tram, 101), undefined);
  feeds[1].send(packet(request));
  const bus = { ...tram, line: "67", mode: "bus" };
  assert.equal(read(bus, 102), undefined);
  assert.ok(feeds[1].done);
  feeds[2].send(packet(request));
  feeds[2].send({ status: "ended" });
  assert.equal(read(bus, 103), undefined);
  assert.equal(read({ ...bus, mode: "train" }, 104), undefined);
  assert.equal(feeds.length, 3);
  assert.ok(feeds[2].done);
});

test("cab sheet redraws both readouts only on change and clears stale labels", () => {
  const text = [];
  globalThis.document = {
    createElement: () => ({
      getContext: () => ({
        fillRect() {},
        fillText(s) {
          text.push(s);
        },
      }),
    }),
  };
  try {
    for (const mode of ["bus", "tram"]) {
      const display = cabDisplay(),
        v = { ...tram, mode };
      display.update(v, null, 1);
      text.length = 0;
      display.update(v, null, 1.25, "TLP G589 ACK");
      assert.equal(text.filter((t) => t === "TLP G589 ACK").length, 2);
      text.length = 0;
      display.update(v, null, 1.5, "TLP G589 ACK");
      assert.equal(text.length, 0);
      display.update(v, null, 1.75);
      assert.ok(text.includes("LINJA"));
      assert.ok(!text.includes("TLP G589 ACK"));
    }
  } finally {
    delete globalThis.document;
  }
});
