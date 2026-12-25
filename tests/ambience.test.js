import test from "node:test";
import assert from "node:assert/strict";
import { synthesize } from "../ambience-synth.js";
import { cueBanks, cues, durations, echoes, sampleRate, soundGroups } from "../domain/sound-layers.js";
import { soundField } from "../simulation/sound-field.js";
import { loadTerrain, heightAt } from "../terrain.js";
import { readFile } from "node:fs/promises";

const jump = (pcm, i) => Math.abs(pcm[i] - pcm.at(i - 1));
for (const name in durations) {
  const pcm = synthesize(name);
  assert.equal(pcm.length, Math.round(durations[name] * sampleRate));
  assert.ok(pcm.every((s) => Math.abs(s) < 0.85), name);
  if (cueBanks[name]) {
    // A short sound begins and ends in silence, so no cut can click.
    for (const [kind, takes] of Object.entries(cueBanks[name]))
      for (const { at, seconds } of takes) {
        const from = Math.round(at * sampleRate), to = from + Math.round(seconds * sampleRate);
        assert.ok(Math.abs(pcm[from]) < 0.02 && Math.abs(pcm[to - 1]) < 0.001, kind);
        assert.ok(pcm.subarray(from, to).some((s) => Math.abs(s) > 0.4), kind);
      }
    continue;
  }
  // A loop closes with no larger step than it takes elsewhere.
  if (!echoes.has(name)) {
    let step = 0;
    for (let i = 1; i < pcm.length; i++) step = Math.max(step, jump(pcm, i));
    assert.ok(jump(pcm, 0) <= step, name);
  }
  const rms = Math.sqrt(pcm.reduce((s, n) => s + n * n, 0) / pcm.length);
  if (!echoes.has(name) && name !== "wait" && name !== "walk")
    assert.ok(rms > 0.1 && rms < 0.12, name);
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
  daytime.city[0] > 0.03 && daytime.wind[0] < 0.03 &&
    !("crowd" in daytime) &&
    daytime.surf[0] === 0,
);
assert.ok(offshore.surf[0] > 0.08 && offshore.city[0] < daytime.city[0]);
assert.ok(flight.wind[0] > 4 * daytime.wind[0] && flight.city[0] < daytime.city[0] / 5);
assert.ok(mix(square, [], [], 0.1).city[0] < daytime.city[0]);
const car = { x: 154, z: 405, speed: 14, alpha: 1, dx: 1, dz: 0 };
// Distant traffic thickens with what really moves, and leans to its side.
const fleet = (n) => Array.from({ length: n }, (_, i) => ({ ...car, x: 200 + i * 6 }));
const [few, many] = [5, 40].map((n) => mix(square, [], fleet(n), 1).city);
assert.ok(few[0] > daytime.city[0] && many[0] > 1.5 * few[0]);
assert.ok(many[1] > 0.3 && mix(camera(141, 10, 405, -1), [], fleet(40), 1).city[1] < -0.3);
assert.equal(mix(square, [], [{ ...car, speed: 0 }], 1).wash, 0);
assert.equal(mix(square, [{ ...car, mode: "metro" }], [], 1).wash, 0);
console.log(
  "Synthesis, Helsinki terrain, traffic, camera panning, altitude and activity verified",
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
const made = {};
let starts = 0;
class Param {
  constructor() { this.value = 0; }
  setTargetAtTime(v) { assert.ok(Number.isFinite(v)); this.value = v; }
  setValueAtTime(v) { assert.ok(Number.isFinite(v)); this.value = v; }
  cancelScheduledValues() {}
}
const node = (kind) => () => {
  made[kind] = (made[kind] ?? 0) + 1;
  return {
    kind, gain: new Param(), pan: new Param(), frequency: new Param(), Q: {}, playbackRate: new Param(),
    connect: (n) => n, disconnect() {},
    start(at, from = 0) { assert.ok(from >= 0 && at >= 0 || at === undefined); starts++; },
    stop() {},
  };
};
const ctx = { sampleRate: 48000, currentTime: 1, createBuffer: (channels, length, rate) => {
  const data = Array.from({ length: channels }, () => new Float32Array(length));
  return { length, sampleRate: rate, duration: length / rate, getChannelData: (i) => data[i], copyToChannel: (pcm, i) => data[i].set(pcm) };
} };
for (const kind of ["Gain", "StereoPanner", "BufferSource", "BiquadFilter", "ChannelMerger", "Convolver"])
  ctx["create" + kind] = node(kind);
let deliver;
const street = streetSound(ctx, node("Out")(), {
  spawn: (group) => {
    const worker = Object.assign(new EventTarget(), { terminate() {} });
    deliver = () => {
      for (const name of Object.keys(soundGroups[group])) worker.onmessage({ data: { name, sampleRate, pcm: synthesize(name) } });
    };
    return worker;
  },
  failed: (error) => { throw error; },
  random: () => 0.5,
});
const permanent = () => Object.entries(made).reduce((n, [kind, k]) => n + (kind === "BufferSource" ? 0 : k), 0);
const here = (y = 6) => Object.assign(camera(141, heightAt(141, 405) + y, 405), { matrixWorld: { elements: [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1] } });
// The gong, brakes and people share the clock of the audio context.
function play(vehicles, cars = [], pedestrians = [], rest, y) {
  const before = starts;
  ctx.currentTime += 0.1;
  street.update(here(y), { vehicles, cars, pedestrians, ...rest });
  return starts - before;
}
assert.equal(play([]), 0);
deliver();
// The first frame only builds the echoes. An empty city starts no player.
play([]);
assert.equal(play([]), 0);
const modes = [
  { ...car, ...bus, time: 1 },
  { ...car, id: "T", mode: "tram", speed: 0, time: 1, angle: 90 },
];
// Two loops for the bus and four for the tram, for as long as they stay.
assert.equal(play(modes), 6);
modes[0].speed = 0;
modes[1].speed = 4;
assert.equal(play(modes), 2);
assert.equal(play(modes), 0);
const taxi = { ...car, braking: false };
play([], [taxi]);
taxi.speed = 0;
taxi.braking = true;
assert.equal(play([], [taxi]), 1);
assert.equal(play([], [taxi]), 0);
ctx.currentTime += 1;
const pair = [
  { px: 140, pz: 405 },
  { px: 143, pz: 405 },
];
let talk = 0;
for (let i = 0; i < 230; i++) talk += play([], [], i < 40 ? pair : pair.map((p) => ({ ...p })), {}, 1.7);
assert.equal(talk, 2);
// A crowded square keeps to its voices, and a settled one builds nothing.
const crowd = Array.from({ length: 60 }, (_, i) => ({ ...car, x: 120 + i, z: 400 + (i % 9), speed: 5, id: "V" + i, time: 1, angle: 90, mode: ["bus", "tram", "train"][i % 3] }));
for (let i = 0; i < 40; i++) play(crowd, fleet(20));
const settled = permanent();
assert.ok(settled < 190, settled + " nodes");
for (let i = 0; i < 40; i++) play(crowd.map((v) => ({ ...v, x: v.x + i })), fleet(20));
assert.equal(permanent(), settled);
// Losing the feed, or a jump across town, is no reason for a loud number.
play([{ ...crowd[1], x: NaN }, { ...crowd[2], speed: null, angle: undefined }]);
street.quiet();
delete globalThis.window;
console.log(
  "Brake, bell, Finnish announcements, speech cancellation and local-only voices verified",
);

// A step in snow that swelled and slid upwards sounded like suction.
test("a step in snow lands at once and is dry", () => {
  const pcm = synthesize("cues");
  for (const { at, seconds } of cues.snow) {
    const step = pcm.subarray(Math.round(at * sampleRate), Math.round((at + seconds) * sampleRate));
    const power = (from, to) => step.subarray(Math.round(from * sampleRate), Math.round(to * sampleRate)).reduce((sum, v) => sum + v * v, 0);
    assert(power(0, 0.05) > 0.3 * power(0, seconds), "the heel comes first");
    // Neighbouring samples differ strongly where the sound is dry and bright.
    let change = 0;
    for (let i = 1; i < step.length; i++) change += (step[i] - step[i - 1]) ** 2;
    assert(change > power(0, seconds), "dry grains, no swell of low noise");
  }
});
