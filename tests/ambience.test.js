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
  daytime.city[0] > 0.08 &&
    daytime.city[0] < 0.12 &&
    daytime.wind[0] < 0.01 &&
    daytime.crowd[0] > 0.3 &&
    daytime.surf[0] === 0,
);
assert.ok(offshore.surf[0] > 0.36 && offshore.city[0] < 0.1);
assert.ok(
  flight.wind[0] > 0.08 &&
    flight.wind[0] < 0.11 &&
    flight.city[0] < 0.03 &&
    flight.crowd[0] < 0.02,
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
import { announcements, streetSound } from "../street-sound.js";
const alley = soundField(camera(0, 2, 0), [], [], 0, () => 2, [
  { px: 4, pz: 1 },
]);
assert.ok(alley.crowd[0] > 0.08 && alley.crowd[1] > 0.3);
const messages = [];
const host = {
  SpeechSynthesisUtterance: class {
    constructor(text) {
      this.text = text;
    }
  },
  speechSynthesis: {
    getVoices: () => [
      { lang: "fi-FI", localService: false },
      { lang: "fi-FI", localService: true },
    ],
    speak: (line) => messages.push(line),
    cancel: () => messages.push(null),
  },
};
const say = announcements(host),
  bus = { id: "A", mode: "bus" };
say(0, bus, "A");
say(1, bus, "B");
say(2, bus, "B");
assert.equal(messages.length, 0);
say(3, bus, "B");
assert.equal(messages[0].text, "Seuraava pysäkki, B.");
assert.equal(messages[0].voice.localService, true);
messages[0].onend();
say(16, bus, "B");
say(17, bus, "C");
say(19, bus, "C");
say(20);
assert.equal(messages.length, 3);
assert.equal(messages[2], null);
host.speechSynthesis.getVoices = () => [{ lang: "fi", localService: false }];
say(21, bus, "B");
say(25, bus, "B");
assert.equal(messages.length, 3);
globalThis.window = {};
let starts = 0;
const param = {
  setTargetAtTime() {},
  setValueAtTime() {},
  linearRampToValueAtTime() {},
  exponentialRampToValueAtTime() {},
};
const node = () => ({
  gain: param,
  pan: param,
  frequency: param,
  Q: {},
  connect: (n) => n,
  setPeriodicWave() {},
  start() {
    starts++;
  },
  stop() {},
});
const ctx = {
  sampleRate: 24000,
  currentTime: 1,
  createBuffer: () => ({ getChannelData: () => new Float32Array(2) }),
  createPeriodicWave() {},
  createOscillator: node,
  createGain: node,
  createStereoPanner: node,
  createBufferSource: node,
  createBiquadFilter: node,
};
const street = streetSound(ctx, node());
const modes = [
  { ...car, ...bus },
  { ...car, id: "T", mode: "tram", speed: 0 },
];
street.update(square, modes, [], []);
assert.equal(starts, 4);
ctx.currentTime += 0.2;
modes[0].speed = 0;
modes[1].speed = 4;
street.update(square, modes, [], []);
assert.equal(starts, 12);
street.update(square, modes, [], []);
assert.equal(starts, 12);
const taxi = { ...car, braking: false };
street.update(square, [], [taxi], []);
taxi.speed = 0;
taxi.braking = true;
street.update(square, [], [taxi], []);
assert.equal(starts, 14);
street.update(square, [], [taxi], []);
assert.equal(starts, 14);
ctx.currentTime += 0.5;
const pair = [
  { px: 140, pz: 405 },
  { px: 143, pz: 405 },
];
street.update(square, [], [], pair);
assert.ok(starts > 14);
const one = starts;
ctx.currentTime += 2.6;
street.update(square, [], [], pair);
assert.ok(starts > one);
street.quiet();
delete globalThis.window;
console.log(
  "Brake, bell, Finnish announcements, speech cancellation and local-only voices verified",
);
