import test from "node:test";
import assert from "node:assert/strict";
import { quietFeed } from "../presentation/quiet-feed.js";

const fleet = (n) => Array(n).fill({});
function run() {
  const said = [];
  let closed = 0;
  const sample = quietFeed((text) => {
    said.push(text);
    return () => closed++;
  });
  return { said, sample, closed: () => closed };
}

test("a feed that stays thin is explained once and goes away", () => {
  const { said, sample, closed } = run();
  for (let t = 0; t < 90000; t += 500) sample(t, { online: true, vehicles: fleet(15) }, false);
  assert.deepEqual(said, ["The live feed has 15 vehicles in the area right now."]);
  assert.equal(closed(), 1);
});

test("nothing is said while loading, replaying, busy or with a normal fleet", () => {
  for (const [online, count, busy] of [[false, 15, false], [true, 60, false], [true, 15, true]]) {
    const { said, sample } = run();
    for (let t = 0; t < 60000; t += 500) sample(t, { online, vehicles: fleet(count) }, busy);
    assert.deepEqual(said, []);
  }
});

test("a fleet that is still arriving starts the wait again", () => {
  const { said, sample } = run();
  sample(0, { online: true, vehicles: fleet(5) }, false);
  sample(10000, { online: true, vehicles: fleet(80) }, false);
  sample(16000, { online: true, vehicles: fleet(20) }, false);
  assert.deepEqual(said, []);
  sample(31000, { online: true, vehicles: fleet(1) }, false);
  assert.deepEqual(said, ["The live feed has 1 vehicle in the area right now."]);
});

test("an empty feed says so", () => {
  const { said, sample } = run();
  sample(0, { online: true, vehicles: [] }, false);
  sample(15000, { online: true, vehicles: [] }, false);
  assert.deepEqual(said, ["The live feed has no vehicles in the area right now."]);
});
