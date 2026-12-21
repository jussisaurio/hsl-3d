import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { mock } from "node:test";
import { expandedOrigin } from "../replay-stream.js";
import { onSuspension } from "../suspension.js";

const event = (target, type) => target.dispatchEvent(new Event(type));
const doc = Object.assign(new EventTarget(), { hidden: true });
const win = new EventTarget();
const calls = [];
onSuspension(
  () => calls.push("pause"),
  () => calls.push("resume"),
  doc,
  win,
);
event(doc, "freeze");
event(win, "pagehide");
doc.hidden = false;
event(doc, "visibilitychange");
event(win, "pageshow");
assert.deepEqual(calls, ["pause"]);
event(doc, "resume");
event(win, "pageshow");
assert.deepEqual(calls, ["pause", "resume"]);
event(doc, "freeze");
event(doc, "resume");
assert.equal(calls.join(" "), "pause resume pause resume");

// The Pages opening loops after seven seconds. With 11s watched and the
// tail arriving at 40s while hidden, the expanded replay should resume at
// second four. A launch while hidden should start at zero on first show.
assert.equal(expandedOrigin(1000, 7000, 12000), 8000);
assert.equal(expandedOrigin(1000, 7000, 100), 1000);

let slept = 0,
  now = 1000,
  source;
mock.method(performance, "now", () => now);
mock.method(Date, "now", () => 1800000000000 + now + slept);
global.document = Object.assign(new EventTarget(), {
  hidden: false,
  createElementNS: () => new EventTarget(),
});
global.window = new EventTarget();
global.Worker = class extends EventTarget {
  constructor(url) {
    super();
    if (!String(url).includes("hfp.worker")) throw Error("No clock worker");
    source = this;
  }
  terminate() {
    this.stopped = true;
  }
  postMessage() {}
};
global.fetch = async (path) => {
  assert.equal(path, "/replay.json");
  return { json: () => JSON.parse(readFileSync("public/replay.json")) };
};
const { connect, read } = await import("../feed.js");
await connect();
const sample = (rideSource) => read(now, { x: 0, z: 0, rideSource });
const report = (worker) =>
  worker.onmessage({
    data: [1, 2, 3].map((id) => [
      Date.now() / 1000 - 4,
      "bus",
      "fixture" + id,
      "42",
      "Kamppi",
      60.17,
      24.931 + id * 0.001,
      10,
      0,
      0,
    ]),
  });
now += 3500;
const replay = sample().time;
report(source);
assert(sample().online);
assert.equal(sample(false).time, replay);
const old = source;
const queued = old.onmessage;
event(window, "pagehide");
assert(old.stopped);
now += 71000;
event(window, "pageshow");
assert.notEqual(source, old);
assert.equal(old.onmessage, null);
report({ onmessage: queued });
assert(!sample().connected, "terminated worker revived stale live history");
assert.equal(sample().time, replay, "background time leaked through pageshow");
assert(sample(true).online, "pinned rider jumped to replay");
report(source);
assert(sample().connected);
assert.equal(sample(false).time, replay);
document.hidden = true;
event(document, "visibilitychange");
event(document, "freeze");
now += 32000;
event(document, "resume");
now += 1200;
document.hidden = false;
event(document, "visibilitychange");
assert.equal(sample().time, replay);
now += 1000;
assert.equal(sample().time, replay + 1);
const retained = source;
report(source);
document.hidden = true;
event(document, "visibilitychange");
now += 1300;
document.hidden = false;
event(document, "visibilitychange");
assert.equal(source, retained);
assert(sample().connected);

// Device sleep can stop browser timers and the monotonic clock together.
// The queued stop callback has not run yet when the page becomes visible.
report(source);
assert(sample().connected);
const sleeping = source;
document.hidden = true;
event(document, "visibilitychange");
slept += 180000;
document.hidden = false;
event(document, "visibilitychange");
const afterSleep = sample();
assert(!afterSleep.connected);
assert(!afterSleep.online);
assert(afterSleep.vehicles.length > 10);
assert(sleeping.stopped && source !== sleeping);
assert(sample(true).online);
report(source);
assert(sample().connected);
mock.restoreAll();
console.log(
  "Suspension, worker handoff, replay clock and live/replay pinning passed",
);
