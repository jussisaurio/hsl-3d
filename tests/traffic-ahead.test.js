import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { ahead } from "../traffic-ahead.js";
import { makeCars, advanceTraffic } from "../simulation/traffic-motion.js";
import { snapshot } from "../infrastructure/traffic-step.js";

const routes = JSON.parse(await readFile("public/traffic.json"));
const reference = makeCars(routes, false);
const cars = makeCars(routes, false);
const checkpoint = (c) => {
  const out = new Float64Array(c.length * 4);
  snapshot(c, out);
  return out;
};
// Exercise the actual worker with real transfer semantics and deterministic
// scheduling. Delay a result to model a blocked browser thread.
let request, response;
const channel = Object.assign(new EventTarget(), {
  postMessage(data, transfer) {
    assert(!request, "At most one prediction in flight");
    request = structuredClone(data, { transfer });
  },
  terminate() {},
});
globalThis.self = {
  postMessage(data, transfer) {
    response = structuredClone(data, { transfer });
  },
};
await import("../traffic-ahead.worker.js");
function deliver() {
  self.onmessage({ data: request });
  request = null;
  channel.onmessage({ data: response });
}
const predict = ahead(routes, cars, channel);
deliver();
const describe = (c) => [
  c.paint,
  c.t,
  c.speed,
  c.alpha,
  c.x,
  c.z,
  c.dx,
  c.dz,
  c.braking,
];
const dt = 1 / 12;
let hits = 0;
for (let i = 1; i <= 360; i++) {
  const now = i * dt;
  const x = i < 100 ? 185 : -200,
    z = 515;
  const period = i % 59 === 0 ? 0 : dt;
  const vehicles = [
    { mode: "bus", x: 130, z: 443, speed: 0, angle: 88 },
    { mode: "tram", x: 295, z: 420, speed: 0, angle: 180 },
  ];
  const expected = advanceTraffic(reference, x, z, 930, dt, vehicles, now);
  const list = predict(x, z, 930, now, period, vehicles, dt);
  const actual = list ?? advanceTraffic(cars, x, z, 930, dt, vehicles, now);
  if (request && !request.reset) hits++;
  assert.deepEqual(actual.map(describe), expected.map(describe), "frame " + i);
  if (request && i % 43 !== 0) deliver();
}
predict();
assert.deepEqual(checkpoint(cars), checkpoint(reference));
assert(hits > 320);
console.log(
  "Prediction hits",
  hits,
  "of 360 frames including resync and late replies",
);
// Match the synchronous solver through two steady diagonals, an
// abrupt reversal, a cut, an interrupted gesture and a late reply.
const step = 1 / 60;
let panHits = 0;
for (let i = 1; i <= 240; i++) {
  const x = i <= 80 ? i * 4 : i <= 160 ? 640 - i * 4 : i * 3 - 1100;
  const z = i < 160 ? 515 - i : 280;
  const now = 30 + i * step;
  const period = i === 115 ? 0 : step;
  const vehicles = [{ mode: "bus", x: 130, z: 443, speed: 0, angle: 88 }];
  const expected = advanceTraffic(reference, x, z, 930, step, vehicles, now);
  const actual =
    predict(x, z, 930, now, period, vehicles, step) ??
    advanceTraffic(cars, x, z, 930, step, vehicles, now);
  if (request && !request.reset) panHits++;
  if (i === 81 || i === 161) assert(request.reset);
  assert.deepEqual(
    actual.map(describe),
    expected.map(describe),
    "pan frame " + i,
  );
  if (request && i !== 45) deliver();
}
predict();
assert.deepEqual(checkpoint(cars), checkpoint(reference));
assert(panHits > 225);
console.log("Steady and interrupted pan hits", panHits, "of 240");
// A fresh HSL fix can arrive on top of a predicted car.
const v = predict(-200, 515, 930, 31, dt, [], dt);
deliver();
const car = v.find((c) => c.alpha > 0.8);
assert(car);
const jump = [{ mode: "tram", x: car.x, z: car.z, angle: 0, speed: 0 }];
const moved = predict(-200, 515, 930, 31 + dt, dt, jump, dt);
assert(!moved.includes(car));
channel.onerror();
assert.equal(predict(-200, 515, 930, 31 + 2 * dt, dt, jump, dt), undefined);
delete globalThis.self;
