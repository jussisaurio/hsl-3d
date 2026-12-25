// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { Session } from "../application/session.js";
import { activeMount } from "../application/ride-view.js";
import { streetAudio } from "../simulation/street-audio.js";
import { announcements } from "../presentation/announcements.js";
import { soundLayers } from "../presentation/sound-layers.js";
import {
  beds,
  sampleCount,
  sampleRate,
  soundGroups,
} from "../domain/sound-layers.js";

const listener = { x: 0, z: 0, height: 1 };
const bus = {
  id: "1",
  mode: "bus",
  x: 4,
  z: 2,
  speed: 8,
  doors: 0,
  time: 10,
  line: "67",
  to: "A",
};

test("motion and doors never carry over to another service or across a gap", () => {
  for (const change of [
    { line: "70" },
    { to: "B" },
    { mode: "tram" },
    { time: 30 },
    { time: 3 },
  ]) {
    const scene = streetAudio();
    const pose = { ...bus };
    scene.sample(0, listener, [pose]);
    Object.assign(pose, { time: 11, speed: 0, doors: 1 }, change);
    assert.deepEqual([...scene.sample(1, listener, [pose]).cues], []);
  }
  const scene = streetAudio();
  const stopped = { ...bus, time: 11, speed: 0, doors: 1 };
  scene.sample(0, listener, [bus]);
  scene.sample(0.5, listener, []);
  assert.deepEqual([...scene.sample(1, listener, [stopped]).cues], []);
  scene.reset();
  assert.deepEqual([...scene.sample(2, listener, [bus]).cues], []);
});

test("closest concurrent transition wins regardless of feed order or engine budget", () => {
  for (const reverse of [false, true]) {
    for (const voices of [0, 1, 4]) {
      const scene = streetAudio();
      const poses = [{ ...bus }, { ...bus, id: "2", x: 16 }];
      if (reverse) poses.reverse();
      scene.sample(0, listener, poses).engines.splice(voices);
      for (const pose of poses)
        Object.assign(pose, { time: 11, doors: 1, speed: 0 });
      const { cues } = scene.sample(1, listener, poses);
      assert.deepEqual(
        [...cues].map((c) => [c.id, c.kind]),
        [
          ["1", "door"],
          ["1", "brake"],
        ],
      );
      assert.deepEqual([...scene.sample(2, listener, poses).cues], []);
    }
  }
});

test("a reassigned vehicle cannot finish the previous service's announcement", () => {
  const spoken = [];
  const host = {
    SpeechSynthesisUtterance: class {
      constructor(text) {
        this.text = text;
      }
    },
    speechSynthesis: {
      getVoices: () =>
        ["fi", "sv", "en"].map((lang) => ({ lang, localService: true })),
      speak: (line) => spoken.push(line),
      cancel: () => spoken.push(null),
    },
  };
  const speak = announcements(host, { Pasila: "Böle" });
  const pose = { ...bus, mode: "train" };
  speak(0, pose, "Pasila");
  speak(2, pose, "Pasila");
  pose.to = "B";
  speak(3, pose, "Pasila");
  assert.equal(spoken[1], null);
  speak(5, pose, "Pasila");
  assert.equal(spoken[2].text, "Seuraavana, Pasila.");
  spoken[0].onend();
  speak(6, pose, "Pasila");
  assert.equal(spoken.length, 3);
  spoken[2].onend();
  speak(7, pose, "Pasila");
  assert.equal(spoken[3].text, "Nästa, Böle.");
});

test("announcement eligibility follows the seat through streaming but stops on signal loss", () => {
  const session = new Session();
  session.select(bus, true);
  session.track("passenger");
  for (const ready of [false, true, false]) {
    const mount = activeMount(session.request, 4, ready);
    assert.equal(!!mount.interior, ready);
    assert.equal(session.announcementRide, bus);
  }
  session.sample({ vehicles: [], online: true, connected: false, time: 12 }, 0);
  assert(session.held);
  assert.equal(session.announcementRide, undefined);
  session.sample(
    { vehicles: [bus], online: true, connected: true, time: 12 },
    1000,
  );
  assert.equal(session.announcementRide, bus);
  session.track("chase");
  assert.equal(session.announcementRide, undefined);
});

function fixture() {
  const workers = [],
    nodes = [],
    errors = [];
  let starts = 0, failAt = Infinity;
  function node() {
    const result = {
      gain: {},
      playbackRate: {},
      connect: (target) => target,
      disconnect() {
        this.disconnected = true;
      },
      start() {
        if (++starts === failAt) throw Error("start");
        this.running = true;
      },
      stop() {
        this.running = false;
      },
    };
    nodes.push(result);
    return result;
  }
  const ctx = {
    createBuffer: () => ({ duration: 1, copyToChannel() {} }),
    createChannelMerger: node,
    createBufferSource: node,
    createGain: node,
    createStereoPanner: node,
  };
  const bank = soundLayers(ctx, () => ({}), () => {
    const worker = Object.assign(new EventTarget(), {
      terminate() {
        this.stopped = true;
      },
      send(name) {
        this.onmessage({
          data: { name, sampleRate, pcm: new Float32Array(sampleCount(name)) },
        });
      },
    });
    workers.push(worker);
    return worker;
  });
  return {
    bank,
    failStart(index) {
      failAt = index;
    },
    nodes,
    errors,
    load(group) {
      bank.load(group, (e) => errors.push(e));
      return workers.at(-1);
    },
  };
}

test("unreadable rain fails independently and stale replies cannot publish on retry", () => {
  const { bank, load, errors, nodes } = fixture();
  const city = load("city");
  const names = Object.keys(soundGroups.city);
  names.forEach((name) => city.send(name));
  const rain = load("rain");
  rain.send("rain");
  assert.deepEqual([...bank.layers.keys()], names.filter((name) => beds.has(name)));
  assert.deepEqual([...bank.buffers.keys()], names);
  const settled = bank.layers.size;
  rain.dispatchEvent(new Event("messageerror"));
  assert(rain.stopped);
  assert(nodes.slice(-5).every((n) => n.disconnected));
  const retry = load("rain");
  rain.send("patter");
  rain.onerror(Error("late"));
  assert.equal(errors.length, 1);
  retry.send("patter");
  retry.send("rain");
  assert.equal(bank.layers.size, settled + 2);
  assert.equal(bank.buffers.size, names.length + 2);
  assert([...bank.layers.values()].every((layer) => layer.sources.every((s) => s.running)));
  bank.dispose();
  bank.dispose();
  assert(nodes.every((n) => n.disconnected && !n.running));
});

test("duplicate packets and a partial start failure roll back all nodes", () => {
  const { bank, load, nodes, errors, failStart } = fixture();
  const rain = load("rain");
  rain.send("rain");
  rain.send("rain");
  assert.equal(errors.length, 1);
  const retry = load("rain");
  retry.send("rain");
  failStart(4);
  retry.send("patter");
  assert.equal(errors.length, 2);
  assert.equal(bank.layers.size, 0);
  assert.equal(bank.buffers.size, 0);
  assert(nodes.every((n) => n.disconnected && !n.running));
});

test("a passing vehicle closes in, bends and is measured from its bodywork", () => {
  const scene = streetAudio();
  const train = { ...bus, mode: "train", x: 6, z: 30, angle: 0, speed: 10 };
  const [first] = scene.sample(0, listener, [train]).rails;
  // The train is 75 m long and stands alongside, 6 m away.
  assert(Math.abs(first.range - Math.hypot(6, 1)) < 0.01);
  assert.equal(first.closing, 0);
  const tram = { ...bus, mode: "tram", x: 0, z: 60, angle: 0, speed: 8 };
  let heard;
  for (let i = 0; i < 20; i++) {
    tram.z -= 0.8;
    tram.angle += 1.5;
    tram.time = 10 + i / 10;
    [heard] = scene.sample(0.1 * (i + 1), listener, [tram]).rails;
    if (i === 5) assert(heard.closing > 6 && heard.closing < 10);
  }
  // 15 degrees a second at 8 m/s is a bend of some 30 m.
  assert(Math.abs(1 / heard.turn - 30.6) < 4);
  // A jump across town is not an approach at the speed of sound.
  tram.x = 90;
  assert.equal(scene.sample(2.1, listener, [tram]).rails[0].closing, 0);
});
