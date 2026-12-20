import assert from "node:assert/strict";
import { synthesize } from "../ambience-synth.js";
import { durations, sampleRate } from "../domain/sound-layers.js";
import { soundField } from "../simulation/sound-field.js";
import { loadTerrain, heightAt } from "../terrain.js";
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
function mix(camera, vehicles, cars, activity) {
  const { x, y, z } = camera.position;
  const [rightX, , rightZ] = camera.matrixWorld.elements;
  return soundField(
    { x, y, z, rightX, rightZ },
    vehicles,
    cars,
    activity,
    heightAt,
  );
}
const daytime = mix(square, [], [], 1);
const offshore = mix(sea, [], [], 1);
const flight = mix(camera(141, 700, 405), [], [], 1);
assert.ok(
  daytime.city[0] > 0.08 &&
    daytime.city[0] < 0.12 &&
    daytime.wind[0] < 0.01 &&
    !("crowd" in daytime) &&
    daytime.surf[0] === 0,
);
assert.ok(offshore.surf[0] > 0.36 && offshore.city[0] < 0.1);
assert.ok(
  flight.wind[0] > 0.08 && flight.wind[0] < 0.11 && flight.city[0] < 0.03,
);
assert.ok(mix(square, [], [], 0.1).city[0] < daytime.city[0]);
const car = { x: 154, z: 405, speed: 14, alpha: 1 };
const right = mix(square, [], [car], 1);
const left = mix(camera(141, 10, 405, -1), [], [car], 1);
assert.ok(right.wheels[1] > 0.5 && left.wheels[1] < -0.5);
assert.ok(right.wheels[0] > 0 && right.motor[0] > 0);
assert.equal(mix(square, [], [{ ...car, speed: 0 }], 1).wheels[0], 0);
assert.ok(mix(square, [{ ...car, mode: "tram" }], [], 1).rail[0] > 0);
assert.equal(mix(square, [{ ...car, mode: "metro" }], [], 1).rail[0], 0);
console.log(
  "9 sound beds, Helsinki terrain, traffic, camera panning, altitude and activity verified",
);
import { announcements } from "../presentation/announcements.js";
import { streetSound } from "../street-sound.js";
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
assert.equal(messages[0].text, "B.");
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
const sv = JSON.parse(await readFile("stop-names-sv.json", "utf8"));
assert.ok(Object.keys(sv).length >= 3378);
const train = { id: "P", mode: "train" };
const tram = { id: "9", mode: "tram" };
host.speechSynthesis.getVoices = () =>
  ["sv-FI", "fi-FI", "en-GB"].map((lang) => ({ lang, localService: true }));
const next = announcements(host, sv);
next(0, train, "Pasila");
next(2, train, "Pasila");
messages.at(-1).onend();
next(3, train, "Pasila");
messages.at(-1).onend();
next(4, train, "Pasila");
assert.deepEqual(
  messages.slice(-3).map((line) => [line.lang, line.text]),
  [
    ["fi-FI", "Seuraavana, Pasila."],
    ["sv-FI", "Nästa, Böle."],
    ["en-GB", "The next stop, Pasila."],
  ],
);
next(5, tram, "Pasilan asema");
assert.equal(messages.at(-1), null);
next(7, tram, "Pasilan asema");
messages.at(-1).onend();
next(8, tram, "Pasilan asema");
assert.deepEqual(
  messages.slice(-2).map((line) => line.text),
  ["Pasilan asema.", "Böle station."],
);
next(9, train, "Helsinki");
next(11, train, "Helsinki");
next(12);
const muted = messages.length;
next(14);
assert.equal(messages.length, muted);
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
street.update(camera(141, 2, 405), [], [], pair);
assert.ok(starts > 14);
const one = starts;
ctx.currentTime += 1.95;
street.update(camera(141, 2, 405), [], [], pair);
assert.ok(starts > one);
const exchange = starts;
for (let i = 0; i < 200; i++) {
  ctx.currentTime += 0.1;
  street.update(
    camera(141, 2, 405),
    [],
    [],
    pair.map((p) => ({ ...p })),
  );
}
assert.equal(starts, exchange);
street.quiet();
delete globalThis.window;
console.log(
  "Brake, bell, Finnish announcements, speech cancellation and local-only voices verified",
);
