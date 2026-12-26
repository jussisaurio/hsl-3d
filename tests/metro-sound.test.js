import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { synthesize } from "../ambience-synth.js";
import { moveDoors } from "../domain/metro-doors.js";
import { layTracks, tracks } from "../domain/metro-line.js";
import { metroCues, sampleRate, soundGroups } from "../domain/sound-layers.js";
import { stopSpeech } from "../domain/stop-speech.js";
import { metroSound } from "../presentation/metro-sound.js";
import { soundLayers } from "../presentation/sound-layers.js";
import { axleStrikes, metroDrive, metroSeries } from "../simulation/metro-drive.js";

const top = 80 / 3.6;
// Power of a sound around one pitch, by its share of a Fourier sum.
function band(pcm, hz, from = 0, to = pcm.length) {
  let sum = 0;
  for (let k = -4; k <= 4; k++) {
    const w = (2 * Math.PI * hz * (1 + 0.04 * k)) / sampleRate;
    for (let start = from; start + 2048 <= to; start += 2048) {
      let a = 0, b = 0;
      for (let i = 0; i < 2048; i++) a += pcm[start + i] * Math.cos(w * i), b += pcm[start + i] * Math.sin(w * i);
      sum += a * a + b * b;
    }
  }
  return sum;
}

test("the number of the car tells the series", () => {
  assert.deepEqual(["50-101", "50-184", "50-205", "50-319", undefined].map(metroSeries), ["M100", "M100", "M200", "M300", "M300"]);
});

test("the drive follows the published wheels and gear", () => {
  const { wheelHz, motorHz, current } = metroDrive("M300", top, 0);
  assert(Math.abs(motorHz / wheelHz - 7.44) < 1e-9);
  // 80 km/h on wheels of 0.8 m: some nine turns a second, 65 of the motor.
  assert(wheelHz > 8.4 && wheelHz < 9.3 && motorHz > 62 && motorHz < 68);
  assert(Math.abs(current - 2 * motorHz) < 1e-9);
});

test("thyristors shift from the start, transistors hold a note", () => {
  const climb = (name) => {
    const seen = [];
    for (let v = 0, last; v < top; v += 0.1) {
      last = metroDrive(name, v, 1, last).pattern;
      if (seen.at(-1)?.[0] !== last) seen.push([last, v]);
    }
    return seen;
  };
  assert.deepEqual(climb("M100").map(([p]) => p), ["pulse21", "pulse15", "pulse9", "pulse5", "pulse3", "pulse1"]);
  for (const name of ["M200", "M300"]) {
    const [[first], [, until]] = climb(name);
    assert(first === "carrier" && until * 3.6 > 20);
  }
});

test("a train that holds the speed of a shift does not dither", () => {
  let last, shifts = 0;
  for (let i = 0; i < 400; i++) {
    const { pattern } = metroDrive("M100", 5 + 0.06 * Math.sin(i), 0, last);
    if (last && pattern !== last) shifts++;
    last = pattern;
  }
  assert(shifts <= 1);
});

test("a coasting train hardly sings, and brakes on the wheels finish the stop", () => {
  assert(metroDrive("M300", 15, 0).load < 0.25 * metroDrive("M300", 15, 1).load);
  assert.equal(metroDrive("M100", 0, 0).load, 0);
  assert(metroDrive("M100", 2, -1).friction > 2 * metroDrive("M100", 14, -1).friction);
});

test("axles meet a gap in pairs 2.2 m apart", () => {
  const strikes = axleStrikes(0);
  for (let i = 0; i < strikes.length; i += 2) assert(Math.abs(strikes[i + 1].after - strikes[i].after - 2.2) < 1e-9);
  assert(strikes.every((s, i) => s.after >= (strikes[i - 1]?.after ?? 0)));
});

test("spectra peak where they were measured", () => {
  const rumble = synthesize("rumble"), wheels = synthesize("wheels");
  assert(band(rumble, 160) > band(rumble, 500) * 4);
  assert(band(wheels, 800) > band(wheels, 200) * 4 && band(wheels, 800) > band(wheels, 2500) * 4);
  // A station of rock rings longest around 500 Hz.
  const hall = synthesize("cavern"), at = (s) => Math.round(s * sampleRate);
  const lasting = (hz) => band(hall, hz, at(1.1), at(1.7)) / band(hall, hz, at(0.2), at(0.8));
  assert(lasting(500) > 1.5 * lasting(2300) && lasting(500) > lasting(130));
});

test("a metro speaks Finnish first or keeps silent", () => {
  assert.deepEqual(stopSpeech("metro", "Kamppi", "Kampen", new Map([["sv", 1], ["en", 1]])), []);
  assert.deepEqual(stopSpeech("metro", "Kamppi", "Kampen", new Map([["fi", 1], ["sv", 1]])).map((l) => l.text), ["Seuraava asema, Kamppi.", "Nästa station, Kampen."]);
});

const recorded = new Map(Object.keys(soundGroups.metro).map((name) => [name, synthesize(name)]));
function stage() {
  const nodes = [], played = [];
  const param = (value = 0) => ({ value, ...Object.fromEntries(["setTargetAtTime", "setValueAtTime"].map((k) => [k, function (v) {
    assert(Number.isFinite(v));
    this.value = v;
  }])), cancelScheduledValues() {} });
  const ctx = { sampleRate: 48000, currentTime: 0, createBuffer(channels, length, rate) {
    const data = Array.from({ length: channels }, () => new Float32Array(length));
    return { length, sampleRate: rate, duration: length / rate, getChannelData: (i) => data[i], copyToChannel: (pcm, i) => data[i].set(pcm) };
  } };
  for (const kind of ["Gain", "BiquadFilter", "StereoPanner", "Convolver", "ChannelMerger", "Delay", "BufferSource"]) ctx["create" + kind] = () => {
    const node = {
      kind, to: new Set(), gain: param(), frequency: param(), Q: param(), pan: param(), delayTime: param(), playbackRate: param(1),
      connect(n) { this.to.add(n); return n; }, disconnect() { this.to.clear(); this.cut = true; },
      start(at = 0, from = 0) {
        this.runs = this.loop;
        if (!this.loop) played.push({ at, name: Object.keys(metroCues).find((k) => metroCues[k].some((t) => t.at === from)) });
      },
      stop() { this.runs = false; },
    };
    nodes.push(node);
    return node;
  };
  let worker;
  const layers = soundLayers(ctx, () => ctx.createGain(), () => (worker = Object.assign(new EventTarget(), { terminate() {} })));
  layers.load("metro", (error) => { throw error; });
  for (const [name, pcm] of recorded) worker.onmessage({ data: { name, sampleRate, pcm } });
  nodes.length = 0;
  let seed = 3;
  const sound = metroSound(ctx, ctx.createGain(), layers, () => (seed = (seed * 16807) % 2147483647) / 2147483647);
  const run = (seconds, facts) => {
    for (let i = 0; i < seconds * 10; i++) {
      ctx.currentTime += 0.1;
      sound.update(ctx.currentTime, 0.1, typeof facts === "function" ? facts(i / 10) : facts, { speaking: false, stairs: () => ({ range: 60 }) });
    }
  };
  return { ctx, nodes, played, layers, sound, run };
}
const ride = { id: "50-319", inside: true, speed: 18, tunnel: 1, hall: 0 };

test("a ride keeps to its nodes and gives everything back", () => {
  const { nodes, layers, sound, run } = stage();
  run(30, { ...ride, bend: 1 / 300 });
  const kept = () => nodes.filter((n) => n.kind !== "BufferSource" || n.loop).length;
  const settled = kept();
  run(60, { ...ride, bend: 1 / 300 });
  assert(kept() <= settled + 6 && settled < 260, settled + " then " + kept());
  sound.dispose();
  assert.equal(layers.buffers.size, 0);
  assert(nodes.slice(1).every((n) => n.cut || (n.kind === "BufferSource" && !n.runs)));
});

test("doors warn, slide and shut in that order, and stay quiet otherwise", () => {
  const { played, run } = stage();
  const doors = () => played.filter(({ name }) => ["warn", "slide", "thud"].includes(name));
  run(5, { ...ride, speed: 0, hall: 1, doors: 1 });
  assert.equal(doors().length, 0);
  run(1.6, { ...ride, speed: 0, hall: 1, doors: 1, closing: true });
  run(4, { ...ride, speed: 0, hall: 1, doors: 0 });
  assert.deepEqual(doors().map((d) => d.name), ["warn", "slide", "thud"]);
  const [warn, slide, thud] = doors();
  assert(slide.at - warn.at > 1.4 && thud.at - slide.at > 1.3);
});

test("one hears the leaves of a stop when one sees them", () => {
  const { played, ctx, run } = stage(), v = {}, state = {}, seen = [];
  const bytes = readFileSync("./public/metro.bin");
  layTracks(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length));
  const [track] = tracks, { s } = track.stations.find(({ name }) => name === "Siilitie");
  // A stop of 20 s that begins after 5.
  run(32, (t) => {
    const stands = t >= 5 && t < 25;
    Object.assign(v, { clock: 50 + t, pace: stands ? 0 : 3, stood: stands ? t - 5 : undefined, goes: stands ? 25 - t : undefined });
    moveDoors(v, state, track, s);
    seen.push({ at: ctx.currentTime, open: v.doorsOpen, closing: v.doorsClosing });
    return { ...ride, speed: v.pace, hall: 1, doors: +!!v.doorsReleased, closing: v.doorsClosing };
  });
  const cue = (name) => played.filter((one) => one.name === name).map(({ at }) => at), first = (is) => seen.find(is).at;
  const starts = first(({ open }) => open > 0), wide = first(({ open }) => open === 1), warned = first(({ closing }) => closing);
  const moves = first(({ at, open }) => at > warned && open < 1), shut = first(({ at, open }) => at > warned && !open);
  for (const [name, times] of [["slide", [starts, moves]], ["thud", [wide, shut]], ["warn", [warned]]]) {
    assert.equal(cue(name).length, times.length, name);
    times.forEach((time, i) => assert(Math.abs(cue(name)[i] - time) < 0.25, `${name} ${cue(name)[i]} for ${time}`));
  }
});

test("gaps in the facts never reach the sound card", () => {
  const { run } = stage();
  run(3, { inside: true });
  run(2, { id: "50-1", speed: NaN, effort: undefined, tunnel: NaN, hall: undefined, walls: NaN, bend: NaN, other: { along: NaN } });
  run(3, (t) => ({ ...ride, tunnel: t > 1 ? 0 : 1, other: { id: "50-137", along: 200 - 60 * t, speed: 17 } }));
});
