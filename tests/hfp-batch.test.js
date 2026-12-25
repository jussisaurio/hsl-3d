// One of the quick checks: npm run test:contracts
import assert from "node:assert/strict";
import { mock } from "node:test";
import { batchReports } from "../hfp-batch.js";
mock.timers.enable({ apis: ["setTimeout"] });
const batches = [];
const send = batchReports((rows) => batches.push(structuredClone(rows)));
const topic = "/hfp/v2/journey/ongoing/vp/bus/1/27/route/2/Harbour";
const row = (tsi) =>
  JSON.stringify({
    VP: {
      tsi,
      oper: 1,
      veh: 27,
      desi: "70",
      lat: 60.17,
      long: 24.92,
      hdg: 80,
      spd: 5,
      dl: -29,
    },
  });
for (const bad of ["{", "null", "{}", row(null)]) send(topic, bad);
mock.timers.tick(100);
assert.equal(batches.length, 0);
for (let i = 0; i < 1600; i++) {
  send(topic, row(i));
  if (i % 8 === 7) mock.timers.tick(5);
}
mock.timers.tick(60);
assert.equal(batches.length, 17);
assert.deepEqual(
  batches.flat().map((r) => r[0]),
  Array.from({ length: 1600 }, (_, i) => i),
);
assert.deepEqual(batches[0][0], [
  0,
  "bus",
  "1-27",
  "70",
  "Harbour",
  60.17,
  24.92,
  80,
  5,
  -29,
  0,
  null,
  null,
  "route",
]);
for (let i = 0; i < 384; i++) send(topic, row(i));
assert.deepEqual(
  batches.slice(17).map((b) => b.length),
  [192, 192],
);
mock.timers.tick(100);
assert.equal(batches.length, 19);
for (const id of ["1020444", "EOL", ""])
  send(topic + "/10:40/" + id + "/2/", row(2000));
mock.timers.tick(60);
assert.deepEqual(
  batches.at(-1).map((row) => row[10]),
  [1020444, 0, 0],
);
for (const [drst, acc] of [
  [1, 0],
  [0, -1.23],
  ["1", "0"],
  [2, null],
]) {
  const { VP } = JSON.parse(row(2000));
  send(topic, JSON.stringify({ VP: { ...VP, drst, acc } }));
}
mock.timers.tick(60);
assert.deepEqual(
  batches.at(-1).map((r) => r.slice(11, 13)),
  [
    [1, 0],
    [0, -1.23],
    [null, null],
    [null, null],
  ],
);
mock.timers.reset();
