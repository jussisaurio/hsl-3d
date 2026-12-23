import test from "node:test";
import assert from "node:assert/strict";
import { createOpening, firstShot } from "../application/opening-shot.js";
import { homeView } from "../domain/home-view.js";

const pose = ({ distance, elevation, yaw }) => ({ distance, elevation, yaw });
function classes(...names) {
  const set = new Set(names);
  return { contains: (n) => set.has(n), add: (n) => set.add(n), remove: (n) => set.delete(n) };
}

test("the opening waits for the station and settles exactly on the home view", () => {
  const page = classes("first");
  const opening = createOpening(page);
  assert.deepEqual(opening.sample(100, false), firstShot);
  assert.equal(page.contains("open"), false);
  opening.sample(900, true);
  assert.equal(page.contains("open"), true);
  let last;
  for (let now = 916; opening.playing; now += 16) last = opening.sample(now, true) ?? last;
  for (const key in last) assert(Math.abs(last[key] - pose(homeView)[key]) < 1e-9);
  assert.equal(page.contains("first"), false);
  assert.equal(opening.sample(20000, true), undefined);
});

test("a slow load opens the title on its first late frame", () => {
  const page = classes("first");
  const opening = createOpening(page);
  opening.sample(5000, false);
  assert.equal(page.contains("open"), true);
  // Later still, the wait was the opening. The map comes up at home.
  const late = classes("first");
  assert.equal(createOpening(late).sample(9000, true), undefined);
  assert.equal(late.contains("first"), false);
});

test("any input leaves the camera where the last frame put it", () => {
  const page = classes("first");
  const opening = createOpening(page);
  opening.sample(500, true);
  opening.sample(4000, true);
  page.remove("first");
  // The press that ended it must not also pick something under the title.
  assert.equal(opening.playing, true);
  assert.equal(opening.sample(4016, true), undefined);
  assert.equal(opening.playing, false);
});

test("a returning visitor has no opening", () => {
  const opening = createOpening(classes());
  assert.equal(opening.playing, false);
  assert.equal(opening.sample(16, true), undefined);
});
