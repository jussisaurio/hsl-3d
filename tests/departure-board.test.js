// One of the quick checks: npm run test:contracts
import { createDepartureSigns } from "../application/departure-signs.js";
import test from "node:test";
import assert from "node:assert/strict";
import { createDepartureFeed } from "../application/departure-feed.js";
import {
  boardSelection,
  departureFrame,
  departureSelection,
  laterDeparture,
} from "../domain/departure-board.js";

const stop = { id: 100, code: "A" };
const first = {
  line: "67",
  to: "Town",
  tripId: "a",
  scheduledAt: 400,
  at: 400,
  live: true,
};
const second = { ...first, tripId: "b", scheduledAt: 460, at: 460 };
const board = (rows, time = 100000) => ({ code: stop.code, time, rows });
const format = (ms) => String(ms / 1000);

test("conflicting estimates cannot become a planner match, active sign or later suggestion", () => {
  const cancelled = { ...first, cancelled: true };
  for (const pair of [
    [first, cancelled],
    [cancelled, first],
  ]) {
    const frame = departureFrame(board([...pair, second]), 100000, format);
    assert.deepEqual(frame.led, ["67 6 MIN"]);
    assert.equal(frame.next.tripId, "b");
    for (const planned of [true, false]) {
      assert.deepEqual(boardSelection(frame, first, planned), {
        shown: [],
        conflict: true,
      });
    }
  }
});

test("later suggestions use scheduled visits and keep planned visits separate", () => {
  const selected = departureSelection(first);
  const later = { ...second, tripId: first.tripId };
  const rows = [
    { ...first, cancelled: true },
    { ...second, scheduledAt: 380, at: 455 },
    { ...second, to: "Depot" },
    later,
  ];
  assert.equal(laterDeparture(rows, selected), later);
  const frame = departureFrame(board(rows), 100000, format);
  const watch = boardSelection(frame, selected, false);
  assert(watch.shown[0].cancelled);
  assert.equal(watch.later.scheduledAt, later.scheduledAt);
  assert.equal(boardSelection(frame, selected, true).shown.length, 1);
  assert.equal(
    boardSelection(frame, { ...selected, tripId: "missing" }, true).shown
      .length,
    0,
  );
});

test("the two physical sign slots skip cancellations and expire on timetable boundaries", () => {
  const skipped = { ...first, tripId: "skipped", cancelled: true };
  const record = board([
    skipped,
    skipped,
    { ...skipped, tripId: "lost" },
    first,
    { ...second, live: false },
  ]);
  const frame = departureFrame(record, 100000, format);
  assert.deepEqual(frame.led, ["67 5 MIN", "67 460"]);
  assert.equal(frame.redrawAt, 160000);
  assert.equal(departureFrame(record, 160000, format).next.minutes, 4);
  const arriving = board([first], 410000);
  assert.equal(departureFrame(arriving, 415000, format).redrawAt, 415001);
  assert.deepEqual(departureFrame(arriving, 415001, format).led, []);
});

function fixture() {
  let time = 100000;
  const timers = new Set(),
    requests = [],
    errors = [],
    signs = [];
  const doc = new EventTarget();
  const feed = createDepartureFeed({
    document: doc,
    report: (error) => errors.push(error),
    now: () => time,
    format,
    request(id, signal) {
      const job = Promise.withResolvers();
      requests.push({ ...job, id, signal });
      return job.promise;
    },
    clock: {
      setInterval(fn) {
        timers.add(fn);
        return fn;
      },
      clearInterval(fn) {
        timers.delete(fn);
      },
    },
    display(...args) {
      signs.push(args);
    },
  });
  return {
    ...feed,
    timers,
    requests,
    signs,
    errors,
    doc,
    advance(delta) {
      time += delta;
      for (const tick of timers) tick();
    },
  };
}

test("a stop card and Walk share one request and the last release owns disposal", async () => {
  const f = fixture(),
    seen = [],
    hud = [];
  const close = f.watch(stop, (frame) => seen.push(frame));
  const leave = f.watch(stop, (frame) => hud.push(frame));
  assert.equal(f.requests.length, 1);
  assert.equal(f.timers.size, 1);
  f.requests[0].resolve(board([first]));
  await Promise.resolve();
  assert.equal(seen.at(-1), hud.at(-1));
  assert.equal(f.signs[0][2].tripId, "a");
  close();
  close();
  assert(!f.requests[0].signal.aborted);
  f.advance(40000);
  f.requests[1].resolve(board([{ ...first, tripId: "new" }], 140000));
  await Promise.resolve();
  assert.equal(seen.at(-1).next.tripId, "a");
  assert.equal(hud.at(-1).next.tripId, "new");
  assert.equal(f.signs.at(-1)[2].tripId, "new");
  leave();
  assert.deepEqual(f.signs.at(-1), [stop.code]);
  assert.equal(f.timers.size, 0);
  assert(f.requests[0].signal.aborted);
  f.doc.dispatchEvent(new Event("visibilitychange"));
  assert.equal(f.requests.length, 2);
});

test("a retired request and an older reply cannot overwrite the newest sign", async () => {
  const f = fixture(),
    seen = [];
  f.watch(stop, (frame) => seen.push(frame))();
  const close = f.watch(stop, (frame) => seen.push(frame));
  f.requests[1].resolve(board([second]));
  await Promise.resolve();
  f.requests[0].resolve(board([first]));
  await Promise.resolve();
  f.advance(40000);
  f.requests[2].resolve(board([first], 99000));
  await Promise.resolve();
  assert.equal(seen.at(-1).next.tripId, "b");
  assert.equal(f.signs.length, 1);
  f.advance(50000);
  assert.equal(seen.at(-1).next, undefined);
  assert.deepEqual(f.signs.at(-1), [stop.code]);
  close();
});

test("a new listener never inherits an expired frame after the clock jumps", async () => {
  const f = fixture(),
    seen = [];
  const close = f.watch(stop, () => {});
  f.requests[0].resolve(board([first]));
  await Promise.resolve();
  f.doc.hidden = true;
  f.advance(95000);
  f.doc.hidden = false;
  const leave = f.watch(stop, (frame) => seen.push(frame));
  assert.equal(seen.at(-1).next, undefined);
  assert.equal(f.requests.length, 2);
  leave();
  close();
});

test("the wrong pole, an obsolete client and hidden pages cannot publish or restart requests", async () => {
  const f = fixture(),
    seen = [];
  const close = f.watch(stop, (frame) => seen.push(frame));
  f.requests[0].resolve({ ...board([first]), code: "B" });
  await Promise.resolve();
  assert.equal(f.signs.length, 0);
  f.doc.hidden = true;
  f.advance(40000);
  assert.equal(f.requests.length, 1);
  f.doc.hidden = false;
  f.doc.dispatchEvent(new Event("visibilitychange"));
  f.requests[1].reject({ minimum: 99 });
  await Promise.resolve();
  assert.equal(seen.at(-1).minimum, 99);
  f.advance(95000);
  assert.equal(f.requests.length, 2);
  close();
});

test("independent poles keep their signs when one watch closes", async () => {
  const f = fixture();
  const closeA = f.watch(stop, () => {});
  const closeB = f.watch({ id: 200, code: "B" }, () => {});
  f.requests[1].resolve({ ...board([first]), code: "B" });
  f.requests[0].resolve(board([second]));
  await Promise.resolve();
  closeA();
  closeB();
  assert.deepEqual(
    f.signs.map(([code, , next]) => [code, next?.tripId]),
    [
      ["B", "a"],
      ["A", "b"],
      ["A", undefined],
      ["B", undefined],
    ],
  );
});

test("a failing new subscriber cannot keep the shared departure poll alive", async () => {
  const f = fixture();
  const leave = f.watch(stop, () => {});
  f.requests[0].resolve(board([first]));
  await Promise.resolve();
  assert.throws(
    () =>
      f.watch(stop, () => {
        throw Error("failed view");
      }),
    /failed view/,
  );
  leave();
  assert.equal(f.timers.size, 0);
  assert(f.requests[0].signal.aborted);
});

test("an exception on refresh doesn't starve another view or retain the sign", async () => {
  const f = fixture(),
    frames = [];
  f.watch(stop, (frame) => {
    if (frame.rows.length) throw Error("broken redraw");
  });
  const leave = f.watch(stop, (frame) => frames.push(frame));
  f.requests[0].resolve(board([first]));
  await Promise.resolve();
  assert.equal(f.errors[0].message, "broken redraw");
  assert.equal(frames.at(-1).rows.length, 1);
  leave();
  assert.equal(f.timers.size, 0);
  assert.deepEqual(f.signs.at(-1), [stop.code]);
});

test("watching the H0216 bus cannot replace or clear the Itämerenkatu tram sign", async () => {
  const f = fixture();
  const tram = { id: 1201430, code: "H0216" };
  const bus = { id: 1201133, code: "H0216", ref: "H0216-1201133" };
  const closeTram = f.watch(tram, () => {});
  const closeBus = f.watch(bus, () => {});
  assert.deepEqual(
    f.requests.map((r) => r.id),
    [tram.id, bus.id],
  );
  f.requests[0].resolve({
    ...board([{ ...first, line: "5" }]),
    code: tram.code,
  });
  f.requests[1].resolve({
    ...board([{ ...second, line: "105" }]),
    code: bus.code,
  });
  await Promise.resolve();
  closeBus();
  closeTram();
  assert.deepEqual(
    f.signs.map(([ref, , next]) => [ref, next?.line]),
    [
      [tram.code, "5"],
      [bus.ref, "105"],
      [bus.ref, undefined],
      [tram.code, undefined],
    ],
  );
});

test("a replacement visit with identical LED text updates the HUD without repainting", () => {
  const signs = createDepartureSigns();
  const tram = { code: "H0216" };
  const bus = { code: "H0216", ref: "H0216-1201133" };
  assert.equal(signs.update(tram.code, ["5  2"], first), true);
  assert.equal(signs.update(bus.ref, ["105  2"], second), true);
  assert.equal(signs.update(tram.code, ["5  2"], second), false);
  assert.equal(signs.read(tram).next, second);
  assert.equal(signs.update(bus.ref), true);
  assert.equal(signs.read(bus), undefined);
  assert.deepEqual(signs.read(tram).lines, ["5  2"]);
  assert.equal(signs.update(bus.ref), false);
});
