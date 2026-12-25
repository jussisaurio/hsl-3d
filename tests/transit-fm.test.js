// One of the quick checks: npm run test:contracts
import { test } from "node:test";
import { getEventListeners } from "node:events";
import assert from "node:assert/strict";
import { score, tracks, stepsPerBar } from "../domain/transit-score.js";
import { station } from "../transit-fm.js";

const vehicles = tracks.map(({ mode }) => ({
  mode,
  id: "v-" + mode,
  time: 100,
  line: "7",
  speed: 12,
  to: "Pasila",
}));
const state = { vehicles, online: true, time: 105 };
const bus = vehicles.find((v) => v.mode === "bus");
const byMode = (parts) =>
  Object.fromEntries(parts.map((p) => [p.track.mode, p]));

test("channel order changes neither the instrument nor its retained service", () => {
  const initial = score(state);
  const parts = byMode(initial);
  assert.deepEqual(
    Object.fromEntries(
      initial.map((p) => [p.track.mode, [p.track.voice, p.steps]]),
    ),
    {
      bus: ["drums", [0, 4, 2, 6, 7, 3, 5]],
      train: ["bass", [0, 5, 3, 6]],
      tram: ["bells", [2, 6, 1, 4, 7]],
      metro: ["keys", [0, 5, 3]],
      ferry: ["horn", [0, 6]],
    },
  );
  const mixed = { ...state, vehicles: [...vehicles, { ...bus, id: "other" }] };
  assert.deepEqual(
    byMode(score(mixed, initial, Math.random, tracks.toReversed())),
    parts,
  );
  for (const { track, offer, speed } of initial) {
    assert.equal(offer.service.id, "v-" + track.mode);
    assert.equal(speed, 43);
    assert.equal(new Set(track.pattern).size, track.pattern.length);
    assert.ok(
      track.pattern.every(
        (n) => Number.isInteger(n) && n >= 0 && n < stepsPerBar,
      ),
    );
  }
});

test("a stopped vehicle keeps a part only on the same service and source", () => {
  const initial = score(state);
  const stopped = { ...bus, speed: 0 };
  const part = (change = {}, online = true) =>
    byMode(
      score(
        { ...state, online, vehicles: [{ ...stopped, ...change }] },
        initial,
      ),
    ).bus;
  assert.deepEqual(part().steps, [0, 4, 2]);
  assert.deepEqual(part({}, false).steps, []);
  for (const change of [
    { line: "78" },
    { to: "Viikki" },
    { time: 96 },
    { time: 106 },
    { speed: Infinity },
    { speed: -1 },
    { speed: null },
  ])
    assert.deepEqual(part(change).steps, []);
  assert.ok(
    score({ ...state, vehicles: [stopped] }).every((p) => !p.steps.length),
  );
  assert.ok(score({ ...state, time: 115 }).every((p) => !p.steps.length));
});

function fixture() {
  const visibility = new EventTarget();
  const timers = new Set(),
    resumes = [],
    errors = [],
    frames = [];
  let contexts = 0,
    closed = 0;
  const node = () => ({ gain: {}, delayTime: {}, connect: (target) => target });
  const player = station(
    { state: () => state },
    (frame) => frames.push(frame),
    (error) => errors.push(error),
    {
      visibility,
      clock: {
        setInterval(fn) {
          timers.add(fn);
          return fn;
        },
        clearInterval(fn) {
          timers.delete(fn);
        },
      },
      createContext() {
        contexts++;
        return {
          currentTime: 0,
          sampleRate: 100,
          createGain: node,
          createDelay: node,
          createBuffer: () => ({ getChannelData: () => new Float32Array(20) }),
          resume() {
            const task = Promise.withResolvers();
            resumes.push(task);
            return task.promise;
          },
          async suspend() {},
          async close() {
            closed++;
          },
        };
      },
    },
  );
  return {
    visibility,
    timers,
    frames,
    player,
    resumes,
    errors,
    get contexts() {
      return contexts;
    },
    get closed() {
      return closed;
    },
  };
}

test("mute and tempo preserve pause state and never start a context", () => {
  const f = fixture();
  f.player.mute("train");
  f.player.tempo();
  assert.equal(f.contexts, 0);
  assert.deepEqual([...f.frames.at(-1).muted], ["train"]);
  assert.equal(f.frames.at(-1).bpm, 124);
  f.player.toggle();
  f.player.toggle();
  f.player.refresh();
  assert(!f.frames.at(-1).playing && f.frames.at(-1).started);
  assert.equal(f.timers.size, 0);
  f.player.dispose();
  f.player.dispose();
  f.player.toggle();
  assert.equal(f.closed, 1);
  assert.equal(f.contexts, 1);
  assert.equal(getEventListeners(f.visibility, "visibilitychange").length, 0);
});

test("old resume errors cannot close a new session, current failures clean up", async () => {
  const f = fixture();
  f.player.toggle();
  f.visibility.hidden = true;
  f.visibility.dispatchEvent(new Event("visibilitychange"));
  assert.equal(f.timers.size, 0);
  f.visibility.hidden = false;
  f.visibility.dispatchEvent(new Event("visibilitychange"));
  f.resumes[0].reject(Error("old"));
  await Promise.resolve();
  assert.equal(f.errors.length, 0);
  assert.equal(f.timers.size, 1);
  f.resumes[1].reject(Error("current"));
  await Promise.resolve();
  assert.equal(f.errors[0].message, "current");
  assert.equal(f.closed, 1);
  assert.equal(f.timers.size, 0);
  assert.equal(getEventListeners(f.visibility, "visibilitychange").length, 0);
});

test("initial paint failure does not install a listener", () => {
  const visibility = new EventTarget();
  assert.throws(
    () =>
      station(
        { state: () => state },
        () => {
          throw Error("paint");
        },
        assert.fail,
        { visibility },
      ),
    /paint/,
  );
  assert.equal(getEventListeners(visibility, "visibilitychange").length, 0);
});
