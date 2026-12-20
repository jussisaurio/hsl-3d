import { decodeStop } from "../street-stop-codec.js";
import test from "node:test";
import assert from "node:assert/strict";
import { watchDeparture } from "../walk-departure.js";
const row = decodeStop([0, 0, 0, 0, "H2041", "Rautatientori", "78"]);
const stopped = {
  id: "a",
  mode: "bus",
  line: "78",
  to: "Latokartano",
  x: 2,
  z: 5,
  time: 11,
  speed: 0,
};
const moving = { ...stopped, z: 14, time: 13, speed: 6 };
function start() {
  const watch = watchDeparture();
  watch.remember(stopped, row);
  return watch;
}
test("a fresh movement keeps the boarding pole and never follows the moving bus", () => {
  const w = start();
  assert.equal(w.read([stopped], 11, 0, 0), undefined);
  assert.equal(w.read([{ ...moving, z: 8, time: 12 }], 12, 0, 0), undefined);
  assert.deepEqual(w.read([moving], 13, 0, 0), {
    row,
    x: 0,
    z: 0,
    mode: "bus",
    departedLine: "78",
  });
  assert.equal(w.read([], 28, 0, 0).row, row);
  assert.equal(w.read([], 32, 0, 0), undefined);
});
test("no departure for missing reports, a changed service, GPS jump or stale data", () => {
  for (const patch of [
    { id: "b" },
    { line: "77N" },
    { to: "Depot" },
    { mode: "tram" },
    { time: 14 },
    { z: 500 },
    { z: NaN },
    { speed: null },
    { speed: 0.9 },
  ]) {
    assert.equal(start().read([{ ...moving, ...patch }], 13, 0, 0), undefined);
  }
  assert.equal(start().read([], 13, 0, 0), undefined);
  assert.equal(start().read([moving], 17, 0, 0), undefined);
  assert.equal(start().read([moving], 13, 101, 0), undefined);
  assert.equal(start().read([moving], 13, 0, 0, "tram"), undefined);
  assert.equal(start().read([moving], 13, 0, 0, "", "a"), undefined);
  const w = start();
  w.clear();
  assert.equal(w.read([moving], 13, 0, 0), undefined);
});
