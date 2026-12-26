import test from "node:test";
import assert from "node:assert/strict";
import { createOpening, firstShots } from "../application/opening-shot.js";
import { homeView } from "../domain/home-view.js";

const home = ({ distance, elevation, yaw }) => ({ distance, elevation, yaw });
function open(...names) {
  const set = new Set(names), drawn = [];
  const page = { contains: (n) => set.has(n), add: (n) => set.add(n), remove: (n) => set.delete(n) };
  const log = { ends: 0 };
  const opening = createOpening(page, { draw: (p) => drawn.push(p), end: () => log.ends++, painted: 100, stall: 8000 });
  return { page, opening, drawn, log };
}
const ready = { done: 9, total: 9, ready: true };

test("the title waits for the station and the shaders, then settles on the home view", () => {
  const { page, opening, drawn, log } = open("first");
  opening.report({ done: 0, total: 9, ready: false });
  assert.deepEqual(opening.sample(200, false), firstShots.wide);
  opening.sample(2000, true);
  opening.report({ done: 9, total: 9, ready: false });
  opening.sample(2100, true);
  assert.equal(page.contains("open"), false);
  assert.equal(opening.moving, false);
  assert.equal(opening.since(2100), Infinity);
  opening.report(ready);
  opening.sample(2200, true);
  // The last lines arrive while the city opens under them.
  assert.equal(drawn.at(-1), 1);
  assert.equal(page.contains("open"), true);
  assert.equal(opening.moving, true);
  assert.equal(opening.since(2500), 300);
  let last;
  for (let now = 2216; opening.playing; now += 16) last = opening.sample(now, true) ?? last;
  for (const key in last) assert(Math.abs(last[key] - home(homeView)[key]) < 1e-9);
  assert.equal(page.contains("first"), false);
  assert.equal(opening.since(20000), Infinity);
  assert.equal(log.ends, 1);
});

test("the title stays long enough to be read", () => {
  const { page, opening } = open("first");
  opening.report(ready);
  opening.sample(1300, true);
  assert.equal(page.contains("open"), false);
  opening.sample(1320, true);
  assert.equal(page.contains("open"), true);
});

test("progress never takes a step back when more work turns up", () => {
  const { opening, drawn } = open("first");
  for (const [done, total] of [[0, 4], [3, 4], [3, 12], [8, 12], [12, 12]]) {
    opening.report({ done, total, ready: false });
    opening.sample(500, done > 2);
  }
  opening.report(ready);
  opening.sample(1400, true);
  assert.deepEqual(drawn, [...drawn].sort((a, b) => a - b));
  assert.equal(drawn.at(-1), 1);
});

test("an upright screen starts from its own view", () => {
  const { opening } = open("first", "tall");
  assert.deepEqual(opening.sample(200, false), firstShots.tall);
});

test("nothing holds the title past its limit, or when the work stands still", () => {
  for (const names of [["first"], ["first", "again"]]) for (const moves of [true, false]) {
    const { page, opening } = open(...names), end = moves ? 85100 : 8100;
    for (let now = 100; now <= end; now += 100) {
      opening.report({ done: moves ? now : 1, total: 1e6, ready: false });
      opening.sample(now, true);
      assert.equal(page.contains("open"), false, String(now));
    }
    opening.sample(end + 100, true);
    assert.equal(page.contains("open"), true);
  }
});

test("code that comes late still opens behind the title, and missing blocks hold it", () => {
  const { page, opening } = open("first");
  opening.report({ done: 3, total: 9, ready: false });
  assert.deepEqual(opening.sample(9000, false), firstShots.wide);
  for (let now = 9100; now <= 40000; now += 100) opening.sample(now, false);
  assert.equal(page.contains("open"), false);
  opening.sample(40100, true);
  assert.equal(page.contains("open"), false, "its pipelines may still follow");
  opening.report(ready);
  opening.sample(40200, true);
  assert.equal(page.contains("open"), true);
});

test("one long frame at the limit does not cost the visitor the way down", () => {
  const { opening, page } = open("first");
  opening.report({ done: 1, total: 9, ready: false });
  opening.sample(7700, false);
  assert(opening.sample(15850, true), "the camera still starts above the city");
  assert(page.contains("open") && page.contains("first"));
});

test("any input leaves the camera where the last frame put it", () => {
  const { page, opening, log } = open("first");
  opening.report(ready);
  opening.sample(1500, true);
  opening.sample(4000, true);
  page.remove("first");
  // The press that ended it must not also pick something under the title.
  assert.equal(opening.playing, true);
  assert.equal(opening.sample(4016, true), undefined);
  assert.equal(opening.playing, false);
  assert.equal(log.ends, 1);
});

test("less motion and a shared view give a title without the camera move", () => {
  for (const kind of ["still", "linked"]) {
    const { page, opening, log } = open("first", kind);
    opening.report(ready);
    assert.equal(opening.sample(500, true), undefined);
    assert.equal(opening.playing, true);
    opening.sample(1500, true);
    assert.equal(opening.playing, false);
    assert.equal(page.contains("first"), false);
    assert.equal(log.ends, 1);
  }
});

test("a returning visitor has no title, only the status until the station is there", () => {
  const { opening, log } = open();
  assert.equal(opening.sample(16, false), undefined);
  assert.equal(log.ends, 0);
  opening.sample(32, true);
  opening.sample(48, true);
  assert.equal(log.ends, 1);
});

test("the camera holds still until the shaders for the way down are there", () => {
  const { page, opening } = open("first");
  opening.report({ done: 9, total: 9, ready: true, complete: false });
  opening.sample(1400, true);
  assert.equal(page.contains("open"), true);
  assert.deepEqual(opening.sample(4000, true), firstShots.wide);
  opening.report({ done: 9, total: 9, ready: true, complete: true });
  for (let now = 4016; now < 6000; now += 16) opening.sample(now, true);
  assert.notDeepEqual(opening.sample(6000, true), firstShots.wide);
  // It does not wait forever.
  const slow = open("first").opening;
  slow.report({ done: 9, total: 9, ready: true, complete: false });
  slow.sample(1400, true);
  slow.sample(8500, true);
  assert.notDeepEqual(slow.sample(10500, true), firstShots.wide);
});

test("the camera holds still while pictures come late, but not for ever", () => {
  const moves = (gap, from, to, opening, start = 1400) => {
    for (let now = start; now < to; now += now >= from ? 16 : gap) if (opening.sample(now, true).distance !== firstShots.wide.distance) return now;
  };
  const begin = () => { const { opening } = open("first"); opening.report(ready); return opening; };
  const even = moves(16, 0, 9000, begin()), rough = moves(80, 3400, 9000, begin()), never = moves(80, Infinity, 9000, begin());
  assert(even > 2300 && even < 2500, "an even start at " + even);
  assert(rough >= 3900 && rough < 4300, "half a second after the last late picture, " + rough);
  assert(never > 5400 && never < 6000, "a slow phone goes on, " + never);
});
