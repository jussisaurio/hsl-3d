import { onSuspension } from "../suspension.js";
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  catalog,
  choose,
  heat,
  raceStick,
  reportsCover,
} from "./beat-engine.mjs";
const index = catalog([[0, 0, 1, 0, 40, 7, ["4"], "Keskusta"]]);
function state(time = 0, speed = 6) {
  const tram = {
    id: "40-001",
    line: "4",
    to: "A",
    mode: "tram",
    x: -66 + time * speed,
    z: 7,
    angle: 90,
    speed,
    time,
  };
  return { time, online: true, vehicles: [tram] };
}
const origin = { x: 0, z: 0 };
const c = choose(index, state(), origin);
function point(t, pace = 5) {
  return { x: c.x + Math.max(0, t - 3) * pace, z: 0 };
}
test("only a nearby tram on the mapped route with credible time and heading qualifies", () => {
  assert.ok(c && c.length >= 23 && c.length <= 40);
  assert.equal(choose(index, state(), { x: 5000, z: 0 }), undefined);
  for (const patch of [
    { angle: 270 },
    { mode: "train" },
    { speed: 0 },
    { time: -10 },
    { line: "1" },
    { x: -2 },
    { z: 40 },
  ]) {
    const s = state();
    Object.assign(s.vehicles[0], patch);
    assert.equal(choose(index, s, origin), undefined);
  }
  const replay = state();
  replay.online = false;
  assert.equal(
    choose(index, replay, origin, 2600, () => ({
      points: [{ time: 0 }, { time: 5 }],
    })),
    undefined,
  );
});
test("3 s start locks the player, never freezes the tram, and scores both through one finish plane", () => {
  for (const [pace, expected] of [
    [5, "runner"],
    [1.7, "tram"],
    [4.1, "tie"],
  ]) {
    const game = heat(c);
    assert.ok(game.locked);
    for (let i = 0; i < 260 && !game.result; i++) {
      const t = i / 20;
      game.update(state(t), point(t, pace));
      if (i === 40) assert.ok(game.locked && game.tram < 66);
      if (i === 60) assert.ok(!game.locked);
    }
    assert.equal(game.result, expected);
    if (expected === "tram") assert.equal(game.tramAt, 11);
    assert.equal(game.update(state(0), origin), expected);
  }
});
test("no manufactured wins on missing signals, impossible movement, tab or source changes", () => {
  const cases = [
    [{ ...state(), vehicles: [] }, point(0), "signal"],
    [{ ...state(), online: false }, point(0), "clock"],
    [state(-1), point(0), "clock"],
    [state(2), point(0), "clock"],
    [state(), { x: c.x, z: 3 }, "lane"],
    [state(0.25), origin, "lane"],
  ];
  for (const [snapshot, p, reason] of cases)
    assert.equal(heat(c).update(snapshot, p), reason);
  const switched = state();
  switched.vehicles[0].to = "B";
  assert.equal(heat(c).update(switched, point(0)), "signal");
  const wrong = state();
  wrong.vehicles[0].z = -15;
  assert.equal(heat(c).update(wrong, point(0)), "diverted");
  const badSignal = heat(c),
    loading = heat(c),
    fast = heat(c);
  for (let i = 0; i < 240; i++) {
    const t = i / 20;
    badSignal.update(state(t), point(t), false);
    loading.update(state(t), point(t), true, false);
    fast.update(state(t, 10), point(t));
  }
  assert.equal(badSignal.result, "signal");
  assert.equal(loading.result, "loading");
  assert.equal(fast.result, "early");
});
test("late or missing reports cannot confirm a result", () => {
  const stream = { points: [{ time: 1 }, { time: 4 }, { time: 12 }] };
  assert.ok(reportsCover(stream, 3));
  assert.ok(!reportsCover(stream, 6));
  assert.ok(!reportsCover(stream, 13));
  assert.ok(!reportsCover(null, 0));
});
test("slight thumb drift is straightened with no increase in running speed", () => {
  const aim = (a, b) => {
    let x, z;
    raceStick(a, b, (u, v) => {
      x = u;
      z = v;
    });
    return [x, z];
  };
  assert.deepEqual(aim(0.1, -1), [0, -Math.hypot(0.1, 1)]);
  assert.deepEqual(aim(0.7, -0.7), [0.7, -0.7]);
});
test("published course geometry is bounded", () => {
  const rows = JSON.parse(
    readFileSync(new URL("./beat-courses.json", import.meta.url)),
  );
  assert.ok(rows.length > 1000 && rows.length < 4000);
  for (const [x, z, dx, dz, max, side, lines, name] of rows) {
    assert.ok(Math.abs(Math.hypot(dx, dz) - 1) < 1e-5);
    assert.ok(
      Number.isFinite(x + z) &&
        max >= 25 &&
        max <= 48 &&
        Math.abs(side) >= 3 &&
        Math.abs(side) <= 25,
    );
    assert.ok(lines.length && name.length);
  }
});

test("an interrupted heat cannot resume or overturn an earlier result", () => {
  for (const [stop, start] of [
    ["pagehide", "pageshow"],
    ["freeze", "resume"],
    ["visibilitychange", "visibilitychange"],
  ]) {
    const doc = Object.assign(new EventTarget(), { hidden: false });
    const win = new EventTarget();
    const target = stop === "pagehide" ? win : doc;
    const game = heat(c);
    onSuspension(game.suspend, undefined, doc, win);
    game.update(state(), point(0));
    doc.hidden = stop === "visibilitychange";
    target.dispatchEvent(new Event(stop));
    doc.hidden = false;
    target.dispatchEvent(new Event(start));
    assert.equal(game.update(state(0.1), point(0.1)), "hidden");
  }
  const done = heat(c);
  assert.equal(done.update(state(2), origin), "clock");
  assert.equal(done.suspend(), "clock");
});
