import assert from "node:assert/strict";
import { synthesize, durations, sampleRate } from "../ambience-synth.js";
import { soundField } from "../ambience.js";
import { loadTerrain } from "../terrain.js";
import { readFile } from "node:fs/promises";

for (const name in durations) {
  const pcm = synthesize(name);
  assert.equal(pcm.length, Math.round(durations[name] * sampleRate));
  assert.ok(pcm.every((s) => Math.abs(s) < 0.85));
  const rms = Math.sqrt(pcm.reduce((s, n) => s + n * n, 0) / pcm.length);
  assert.ok(rms > 0.1 && rms < 0.12);
}

const oldFetch = globalThis.fetch;
globalThis.fetch = async (path) =>
  new Response(await readFile("./public" + path));
try {
  await loadTerrain();
} finally {
  globalThis.fetch = oldFetch;
}
const camera = (x, y, z, side = 1) => ({
  position: { x, y, z },
  matrixWorld: { elements: [side, 0, 0] },
});
const square = camera(141, 10, 405),
  sea = camera(1610, 10, 2150);
const daytime = soundField(square, [], [], 1);
const offshore = soundField(sea, [], [], 1);
const flight = soundField(camera(141, 700, 405), [], [], 1);
assert.ok(
  daytime.city[0] > 0.4 && daytime.crowd[0] > 0.3 && daytime.surf[0] === 0,
);
assert.ok(offshore.surf[0] > 0.36 && offshore.city[0] < 0.1);
assert.ok(
  flight.wind[0] > 0.35 && flight.city[0] < 0.03 && flight.crowd[0] < 0.02,
);
assert.ok(soundField(square, [], [], 0.1).crowd[0] < 0.05);
const car = { x: 154, z: 405, speed: 14, alpha: 1 };
const right = soundField(square, [], [car], 1);
const left = soundField(camera(141, 10, 405, -1), [], [car], 1);
assert.ok(right.wheels[1] > 0.5 && left.wheels[1] < -0.5);
assert.ok(right.wheels[0] > 0 && right.motor[0] > 0);
assert.equal(soundField(square, [], [{ ...car, speed: 0 }], 1).wheels[0], 0);
assert.ok(soundField(square, [{ ...car, mode: "tram" }], [], 1).rail[0] > 0);
assert.equal(soundField(square, [{ ...car, mode: "metro" }], [], 1).rail[0], 0);
console.log(
  "8 sound beds, Helsinki terrain, traffic, camera panning, altitude and activity verified",
);
