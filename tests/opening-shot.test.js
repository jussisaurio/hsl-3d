import test from "node:test";
import assert from "node:assert/strict";
import { createOpening, firstShot } from "../application/opening-shot.js";
import { homeView } from "../domain/home-view.js";

const pose = ({ distance, elevation, yaw }) => ({ distance, elevation, yaw });

test("the opening waits for the station and settles exactly on the home view", () => {
  let opens = 0;
  const opening = createOpening(true, () => opens++);
  assert.deepEqual(opening.sample(100, false), firstShot);
  assert.equal(opens, 0);
  opening.sample(900, true);
  let last;
  for (let now = 916; opening.playing; now += 16) last = opening.sample(now, true);
  for (const key in last) assert(Math.abs(last[key] - pose(homeView)[key]) < 1e-9);
  assert.equal(opens, 1);
  assert.equal(opening.sample(20000, true), undefined);
});

test("a slow connection and the first input both reveal the map once", () => {
  let opens = 0;
  const slow = createOpening(false, () => opens++);
  assert.equal(slow.sample(0, false), undefined);
  slow.sample(3000, false);
  assert.equal(opens, 0);
  slow.sample(3700, false);
  assert.equal(opens, 1);
  const touched = createOpening(true, () => opens++);
  touched.sample(0, false);
  touched.stop();
  touched.stop();
  assert.equal(touched.playing, false);
  assert.equal(touched.sample(50, true), undefined);
  assert.equal(opens, 2);
});
