// One of the quick checks: npm run test:contracts
import { createWalkTimetable } from "../application/walk-timetable.js";
import test from "node:test";
import assert from "node:assert/strict";
import { walkDepartures } from "../application/walk-departures.js";

const rows = [
  { x: 2, z: 0, code: "near", id: 1, shelter: { display: true } },
  { x: 1, z: 0, code: "plain", id: 2 },
  { x: 10, z: 0, code: "far", id: 3, shelter: { display: true } },
];
function fixture(loadStops = async () => rows) {
  const timers = new Set(),
    starts = [],
    ends = [];
  const reader = walkDepartures({
    clock: {
      setInterval(fn) {
        timers.add(fn);
        return fn;
      },
      clearInterval(fn) {
        timers.delete(fn);
      },
    },
    nearby: () => rows,
    loadStops,
    watch(stop, draw) {
      starts.push({ stop, draw });
      return () => ends.push(stop.code);
    },
  });
  return {
    reader,
    starts,
    ends,
    timers,
    tick() {
      for (const fn of timers) fn();
    },
  };
}
const origin = () => ({ x: 0, z: 0 });

test("pinning the automatic sign reuses its reader and frame, and switching poles rejects old replies", async () => {
  const { reader, starts, ends, timers } = fixture();
  const close = reader.start(origin);
  await Promise.resolve();
  assert.equal(starts[0].stop.code, "near");
  starts[0].draw([1]);
  const seen = [];
  const unpin = reader.select("near", (rows) => seen.push(...rows));
  assert.deepEqual(seen, [1]);
  assert.equal(starts.length, 1);
  const clear = reader.select("plain", (rows) => seen.push(...rows));
  unpin();
  await Promise.resolve();
  assert.equal(starts[1].stop.code, "plain");
  starts[0].draw([2]);
  starts[1].draw([3]);
  assert.deepEqual(seen, [1, 3]);
  clear();
  await Promise.resolve();
  assert.equal(starts[2].stop.code, "near");
  close();
  close();
  assert.equal(timers.size, 0);
  assert.deepEqual(ends, ["near", "plain", "near"]);
});

test("an index reply after leaving Walk cannot restart polling, even on re-entry at the same pole", async () => {
  const gate = Promise.withResolvers();
  const { reader, starts, ends, timers } = fixture(() => gate.promise);
  const seen = [];
  const first = reader.start(origin);
  const stale = [...timers][0];
  const release = reader.select("near", (rows) => seen.push(...rows));
  first();
  const close = reader.start(origin);
  stale();
  first();
  gate.resolve(rows);
  await gate.promise;
  assert.equal(starts.length, 1);
  assert.equal(timers.size, 1);
  starts[0].draw([1]);
  close();
  starts[0].draw([2]);
  assert.deepEqual(seen, [1]);
  assert.deepEqual(ends, ["near"]);
  release();
});

test("source changes, stop watch, distance, and a failed lookup release or retry the correct reader", async () => {
  let location = origin(),
    attempt = 0;
  const { reader, starts, ends, tick } = fixture(async () => {
    if (!attempt++) throw Error("offline");
    return rows;
  });
  const errors = [];
  const unpin = reader.select("near", (_, message) => errors.push(message));
  const close = reader.start(() => location);
  await Promise.resolve();
  assert.deepEqual(errors, ["Departures unavailable"]);
  tick();
  await Promise.resolve();
  assert.equal(starts.length, 1);
  location = false;
  tick();
  assert.deepEqual(ends, ["near"]);
  unpin();
  location = { x: 100, z: 0 };
  tick();
  await Promise.resolve();
  assert.equal(starts.length, 1);
  location = { x: 9, z: 0 };
  tick();
  await Promise.resolve();
  assert.equal(starts[1].stop.code, "far");
  close();
});

test("a failed pin on a warm sign gives control back to proximity", async () => {
  let here = origin();
  const f = fixture();
  const close = f.reader.start(() => here);
  await Promise.resolve();
  f.starts[0].draw([1]);
  assert.throws(
    () =>
      f.reader.select("near", () => {
        throw Error("failed display");
      }),
    /failed display/,
  );
  here = { x: 10, z: 0 };
  f.tick();
  await Promise.resolve();
  assert.equal(f.starts.at(-1).stop.code, "far");
  close();
});

test("position failure during reader setup releases its timer", () => {
  const f = fixture();
  assert.throws(
    () =>
      f.reader.start(() => {
        throw Error("position");
      }),
    /position/,
  );
  assert.equal(f.timers.size, 0);
});

const target = { row: rows[0], mode: "TRAM", to: "Pasila" };
function panelFixture(overrides = {}) {
  const events = [],
    views = [];
  const ports = {
    mount(pick, choose) {
      const view = {
        choose,
        render: () => events.push("draw"),
        close: () => events.push("unmount"),
      };
      views.push(view);
      return view;
    },
    watch(code, publish) {
      views.at(-1).publish = publish;
      return () => events.push("release");
    },
    ...overrides,
  };
  const panel = createWalkTimetable({
    load: async () => ports,
    state: (phase) => events.push(phase),
    choose: (choice) => events.push(choice),
    report: (error) => events.push(error.message),
  });
  return { panel, events, views };
}

test("a superseded import never mounts, even at the same pole", async () => {
  const { panel, views } = panelFixture();
  const first = panel.open(target, "6");
  const second = panel.open(target, "9");
  await Promise.all([first, second]);
  assert.equal(views.length, 1);
  assert.equal(panel.pinned.wanted, "9");
  const third = panel.open(target);
  panel.close();
  await third;
  assert.equal(views.length, 1);
  assert.equal(panel.pinned, undefined);
});

test("old timetable frames and choices cannot reach the replacement", async () => {
  const { panel, events, views } = panelFixture();
  await panel.open(target);
  await panel.open(target, "9");
  views[0].publish([], "", rows[1]);
  views[0].choose({ wanted: "6" });
  assert.equal(panel.pinned.stop, undefined);
  assert.deepEqual(events, ["loading", "release", "unmount", "loading"]);
  views[1].publish([], "", rows[0]);
  assert.equal(panel.pinned.stop, rows[0]);
  views[1].choose({ wanted: "9", to: "Pasila" });
  assert.deepEqual(events.at(-1), {
    ...target,
    line: "9",
    online: true,
    arrived: true,
  });
  panel.close();
});

test("subscription setup failure unmounts the view", async () => {
  const { panel, events } = panelFixture({
    watch() {
      throw Error("watch");
    },
  });
  await panel.open(target);
  assert.deepEqual(events, ["loading", "unmount", "failed", "watch"]);
  panel.close();
});

test("a redraw failure retires both handles and waits for explicit retry", async () => {
  const { panel, events, views } = panelFixture();
  await panel.open(target);
  views[0].render = () => {
    throw Error("draw failed");
  };
  views[0].publish([], "", rows[0]);
  views[0].publish([], "", rows[0]);
  assert.equal(panel.pinned.stop, undefined);
  assert.deepEqual(events, [
    "loading",
    "release",
    "unmount",
    "failed",
    "draw failed",
  ]);
  await panel.open(target);
  views[1].publish([], "", rows[0]);
  assert.equal(events.at(-1), "draw");
  panel.close();
});

test("closing from a cached first frame releases the incoming subscription once", async () => {
  const { panel, events } = panelFixture({
    mount: () => ({
      render: () => panel.close(),
      close: () => events.push("unmount"),
    }),
    watch(code, publish) {
      publish([], "", rows[0]);
      return () => events.push("release");
    },
  });
  await panel.open(target);
  assert.deepEqual(events, ["loading", "unmount", "closed", "release"]);
});

test("the Walk reader resolves a street pole even when a qualified namesake sorts first", async () => {
  const alternate = { ...rows[0], ref: "near-1234567", id: 1234567 };
  const { reader, starts } = fixture(async () => [alternate, ...rows]);
  const close = reader.start(origin);
  await Promise.resolve();
  assert.equal(starts[0].stop, rows[0]);
  const unpin = reader.select(alternate.ref, () => {});
  await Promise.resolve();
  assert.equal(starts[1].stop, alternate);
  unpin();
  await Promise.resolve();
  assert.equal(starts[2].stop, rows[0]);
  close();
});
