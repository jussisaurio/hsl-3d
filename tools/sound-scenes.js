// Runs in the page of tools/street-sound-check.js. Each scene moves a listener
// and a few vehicles by the clock of an OfflineAudioContext, so the real mixer
// can be rendered faster than real time and measured.
import { outlet } from "/ambience.js";
import { streetSound } from "/street-sound.js";
import { heightAt, loadTerrain } from "/terrain.js";
import { daylight } from "/lighting.js";
import { roadUniforms } from "/road-light.js";
import { snowCover } from "/snow.js";

let seed = 7;
const random = () => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 4294967296;
};
// Speed over time from [second, metres per second] knots, and the way run.
function pace(knots, t) {
  let run = 0, speed = knots[0][1];
  for (let i = 1; i < knots.length; i++) {
    const [a, u] = knots[i - 1], [b, v] = knots[i];
    if (t <= a) break;
    const span = Math.min(t, b) - a;
    speed = u + ((v - u) * span) / (b - a);
    run += ((u + speed) / 2) * span;
  }
  const [end, v] = knots.at(-1);
  if (t > end) speed = v, run += v * (t - end);
  return { run, speed };
}
// A vehicle on a straight line through (x, z) with an optional bend.
function mover(mode, id, { x, z, heading, knots, doors = [], bend, born = 0 }) {
  const v = { mode, id, line: "1", to: "A", x, z, time: 0, angle: heading, speed: 0, doors: mode ? 0 : null, alpha: 1, dx: 0, dz: 0, engine: 0.4 };
  let last = 0, px = x, pz = z, a = heading;
  return (t) => {
    const { run, speed } = pace(knots, t - born);
    const rad = () => (a * Math.PI) / 180;
    const step = run - last;
    last = run;
    if (bend && run > bend.from && run < bend.from + bend.length) a += ((step / bend.radius) * 180) / Math.PI;
    px += step * Math.sin(rad());
    pz -= step * Math.cos(rad());
    if (mode) v.braking = undefined;
    else v.braking = speed < v.speed - 0.2;
    Object.assign(v, { x: px, z: pz, angle: a, speed, time: t, dx: Math.sin(rad()), dz: -Math.cos(rad()) });
    if (mode) v.doors = doors.some(([from, to]) => t >= from && t < to) ? 1 : 0;
    return v;
  };
}
// Cars at steady speed on a street that runs east and west.
function stream(z, count, span, x0, speed, way) {
  const cars = Array.from({ length: count }, (_, i) => ({
    at: ((i + 0.6 * random()) * span) / count, pace: speed * (0.85 + 0.3 * random()), engine: random(), x: 0, z, dx: way, dz: 0, speed: 0, alpha: 1, braking: false,
  }));
  return (t) => cars.map((c) => {
    c.x = x0 + way * (((c.at + c.pace * t) % span) - span / 2);
    c.speed = c.pace;
    return c;
  });
}
const walker = (x, z, ax, az, period) => (t) => {
  const u = (t % period) / period;
  return { px: x + ax * u, pz: z + az * u, walk: 1, speed: Math.hypot(ax, az) / period, riding: false };
};
const eye = (x, z, { up = 1.7, yaw = 0, y } = {}) => ({ x, y: y ?? heightAt(x, z) + up, z, yaw });
// A ride from one station to the next, as facts about the picture. Times are
// seconds: doors shut, off, top speed reached, brakes on, standing.
function metroRide(id, { shut, off, fast, brake, stand, open, top, bends = [], mouths = [], next = "Hakaniemi", crowd = 0.6 }) {
  const knots = [[0, 0], [off, 0], [fast, top], [brake, top], [stand, 0]];
  const near = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));
  let last = 0;
  return (t) => {
    const { speed } = pace(knots, t), effort = (speed - last) / 0.1;
    last = speed;
    let tunnel = 1;
    for (const [at, inside] of mouths) if (t >= at) tunnel = inside ? near(t, at, at + 1) : 1 - near(t, at, at + 1);
    const v = { id, mode: "metro", line: "M1", to: "Vuosaari", x: 200, z: 300, angle: 90, speed, time: t, alpha: 1 };
    const facts = {
      id, inside: true, speed, effort, tunnel, walls: 1.1, crowd, next,
      hall: Math.max(1 - near(t, off + 7, off + 11), near(t, stand - 11, stand - 8)),
      bend: bends.some(([from, to]) => t > from && t < to) ? 1 / 320 : 0,
      doors: t < shut || t > open ? 1 : 0, closing: t > shut - 1.6 && t < shut,
    };
    return { at: eye(200, 300, { y: -18, yaw: 90 }), aboard: v, mount: { interior: true, family: "metro" }, vehicles: [], cars: [], metro: facts };
  };
}
const stop = [[0, 9], [6, 9], [14, 0], [26, 0], [36, 10], [60, 12]];

export const scenes = {
  forecourt: { seconds: 60, day: true, make() {
    const cars = stream(436, 14, 420, 141, 9, 1), back = stream(422, 12, 420, 141, 9, -1);
    const tram = mover("tram", "7", { x: 40, z: 412, heading: 90, knots: stop.map(([t, v]) => [t + 4, v]), doors: [[20, 27]] });
    const other = mover("tram", "9", { x: 330, z: 408, heading: -90, knots: [[0, 8]], born: 26 });
    const folk = [walker(130, 398, 30, 4, 24), walker(150, 402, -26, -3, 19), walker(138, 395, 18, 9, 16)];
    return (t) => ({ at: eye(136 + 0.9 * Math.max(0, t - 34), 404, { yaw: 180 }), walking: true, clock: t + 14,
      cars: [...cars(t), ...back(t)], vehicles: [tram(t), other(t)], pedestrians: folk.map((f) => f(t)) });
  } },
  tram: { seconds: 60, day: true, make() {
    const knots = [[0, 0], [8, 0], [20, 11], [32, 11], [36, 5], [47, 5], [52, 0]];
    const own = mover("tram", "7", { x: -200, z: 600, heading: 60, knots, doors: [[0, 6], [54, 61]], bend: { from: 215, length: 44, radius: 24 } });
    const cars = stream(560, 16, 500, 0, 9, 1);
    return (t) => { const v = own(t); return { at: eye(v.x, v.z, { up: 2.4, yaw: v.angle }), aboard: v, mount: { interior: true, family: "coach" }, vehicles: [v], cars: cars(t) }; };
  } },
  busstop: { seconds: 45, day: true, make() {
    const bus = mover("bus", "55", { x: -70, z: 700, heading: 90, knots: [[0, 9], [7, 9], [13, 0], [26, 0], [40, 13], [60, 13]], doors: [[14, 23]] });
    const cars = stream(706, 6, 420, 0, 10, -1);
    return (t) => ({ at: eye(15, 696), vehicles: [bus(t)], cars: cars(t) });
  } },
  harbour: { seconds: 60, day: true, make() {
    const boat = mover("ferry", "19", { x: 905, z: 806, heading: 150, knots: [[0, 0], [10, 0], [40, 5.5], [70, 6]] });
    return (t) => ({ at: eye(886, 783, { yaw: 120 }), vehicles: [boat(t)], cars: [] });
  } },
  deck: { seconds: 40, day: true, make() {
    const boat = mover("ferry", "19", { x: 1300, z: 1250, heading: 140, knots: [[0, 0], [5, 0], [25, 6], [60, 6]] });
    return (t) => { const v = boat(t); return { at: eye(v.x, v.z, { y: 7, yaw: 140 }), aboard: v, mount: { family: "ferry", view: "deck" }, vehicles: [v] }; };
  } },
  train: { seconds: 60, day: true, make() {
    const own = mover("train", "8801", { x: 60, z: 100, heading: 0, knots: [[0, 0], [9, 0], [45, 30], [60, 30]], doors: [[0, 6]] });
    return (t) => { const v = own(t); return { at: eye(v.x + 1, v.z + 14, { up: 2.3, yaw: 90 }), aboard: v, mount: { interior: true, family: "rail" }, vehicles: [v] }; };
  } },
  hall: { seconds: 40, day: true, roof: () => 12, make() {
    const train = mover("train", "8802", { x: 47, z: 0, heading: 180, knots: [[0, 12], [22, 2.2], [27, 0]], doors: [[30, 60]] });
    const folk = [walker(49, 180, 0, -30, 22), walker(52, 170, 4, 24, 17)];
    return (t) => ({ at: eye(51, 188), vehicles: [train(t)], pedestrians: folk.map((f) => f(t)) });
  } },
  snow: { seconds: 40, snow: 1, make() {
    const car = stream(506, 2, 500, -500, 7, 1);
    return (t) => ({ at: eye(-500 + 1.4 * t, 500, { yaw: 90 }), walking: true, vehicles: [], cars: car(t), pedestrians: [walker(-480, 498, -30, 0, 26)(t)] });
  } },
  rain: { seconds: 40, wet: 0.7, day: true, make() {
    const cars = stream(706, 10, 420, 0, 10, 1);
    const shelter = { sound(field) { field.rain[0] = 0.05; field.patter = [0.13, 0.2]; } };
    return (t) => ({ at: eye(15, 698), vehicles: [], cars: cars(t), weather: shelter });
  } },
  metro300: { seconds: 112, day: true, make: () => metroRide("50-319", { shut: 9, off: 12, fast: 32, brake: 72, stand: 92, open: 94, top: 20.5, bends: [[42, 56]] }) },
  metro100: { seconds: 112, day: true, make: () => metroRide("50-137", { shut: 9, off: 12, fast: 32, brake: 72, stand: 92, open: 94, top: 20.5, bends: [[42, 56]] }) },
  // Out into the open at Kalasatama and back into the rock.
  metro200: { seconds: 100, day: true, make: () => metroRide("50-205", { shut: 5, off: 8, fast: 27, brake: 74, stand: 93, open: 95, top: 20, mouths: [[34, false], [58, true]] }) },
  // Three stations with the oldest train: in the rock, out into the open and
  // back, and through a bend. The one to judge the whole by.
  metroline: { seconds: 275, day: true, make() {
    const legs = [
      [0, metroRide("50-137", { shut: 9, off: 12, fast: 32, brake: 60, stand: 80, open: 82, top: 20.5, bends: [[36, 48]] })],
      [92, metroRide("50-137", { shut: 9, off: 11.5, fast: 33, brake: 68, stand: 89, open: 91, top: 21.5, mouths: [[38, false], [56, true]], next: "Kalasatama" })],
      [194, metroRide("50-137", { shut: 8, off: 10.5, fast: 24, brake: 44, stand: 60, open: 62, top: 16, bends: [[26, 40]], next: "Kulosaari", crowd: 0.9 })],
    ];
    return (t) => {
      const [from, leg] = legs.findLast(([at]) => t >= at);
      return leg(t - from);
    };
  } },
  // On the platform: a train comes in, opens, shuts and goes.
  platform: { seconds: 90, day: true, make() {
    const knots = [[0, 19], [16, 19], [36, 0], [58, 0], [76, 19], [90, 19]], away = pace(knots, 36).run;
    let last = 19;
    return (t) => {
      const { run, speed } = pace(knots, t), effort = (speed - last) / 0.1;
      last = speed;
      return { at: eye(200, 300, { y: -18, yaw: 90 }), walking: t > 4 && t < 9, vehicles: [], cars: [], metro: {
        inside: false, speed: 0, tunnel: 1, hall: 1, crowd: 0.6, escalators: [{ x: 214, z: 300 }],
        other: { id: "50-205", along: away - run, speed, effort, doors: t > 38 && t < 55 ? 1 : 0, closing: t > 53.4 && t < 55 },
      } };
    };
  } },
  climb: { seconds: 40, day: true, make() {
    const cars = stream(436, 14, 420, 141, 9, 1);
    return (t) => ({ at: eye(141, 404, { up: 1.7 * 1.165 ** t }), vehicles: [], cars: cars(t) });
  } },
  // One event at a time in an empty street, to check which ear it reaches:
  // name, window, side and where to hear the street without it.
  sides: { seconds: 13, day: true,
    heard: [["horn", 1.2, 1.34, 1, 1.7], ["question", 3.1, 4, -1], ["reply", 4.6, 5.6, 1], ["door", 8.1, 8.9, -1], ["stale report", 11.1, 11.9, 0]], make() {
      const car = { x: 148, z: 405, speed: 8, alpha: 1, dx: 1, dz: 0, engine: 0, braking: false };
      const tram = { id: "tram", mode: "tram", line: "7", to: "Pasila", x: 134, z: 405, angle: 0, speed: 0 };
      const people = [{ px: 140, pz: 405 }, { px: 143, pz: 405 }];
      return (t) => {
        if (t >= 1) car.speed = 0, car.braking = true;
        Object.assign(tram, { time: t < 8 ? 1 : t < 11 ? 2 : 10, doors: t < 8 || t >= 11 ? 0 : 1 });
        return { at: eye(141, 405), cars: t < 2.5 ? [car] : [], pedestrians: t >= 3 && t < 6 ? people : [], vehicles: t >= 6 ? [tram] : [] };
      };
    } },
  corner: { seconds: 300, day: true, make() {
    const cars = stream(436, 9, 700, 141, 9, 1), back = stream(422, 8, 620, 141, 8, -1);
    const trams = [0, 1, 2, 3, 4, 5].map((i) => mover("tram", "t" + i, { x: -260, z: 412, heading: 90, knots: [[0, 0], [1, 9], [44, 9], [50, 0], [64, 0], [74, 10]], doors: [[i * 52 + 51, i * 52 + 61]], born: i * 52 }));
    const folk = [walker(130, 398, 30, 4, 24), walker(150, 402, -26, -3, 19)];
    return (t) => ({ at: eye(136, 404), clock: t, cars: [...cars(t), ...back(t)], vehicles: trams.map((f) => f(t)), pedestrians: folk.map((f) => f(t)) });
  } },
};

export async function render(name) {
  const scene = scenes[name];
  await loadTerrain();
  seed = 7;
  Math.random = random;
  daylight.value = !!scene.day;
  snowCover.value = scene.snow ?? 0;
  roadUniforms.roadFilm.value = scene.wet ?? 0;
  const rate = 48000, ctx = new OfflineAudioContext(2, rate * scene.seconds, rate);
  let nodes = 0, players = 0, longest = 0;
  const builds = [];
  for (const make of ["createGain", "createBiquadFilter", "createStereoPanner", "createConvolver", "createChannelMerger", "createDynamicsCompressor", "createDelay", "createBufferSource"]) {
    const original = ctx[make].bind(ctx);
    ctx[make] = (...a) => (make === "createBufferSource" ? players++ : nodes++, original(...a));
  }
  const master = outlet(ctx);
  const street = streetSound(ctx, master, {
    spawn: (group) => new Worker(new URL("/ambience-synth.js", location.href), { type: "module", name: group }),
    failed: (error) => { throw error; },
  });
  if (scene.wet) street.layers.load("rain", (error) => { throw error; });
  if (name.startsWith("metro") || name === "platform") {
    // Eleven calls build the mixer. They would cost the first seconds of a scene.
    const { metro } = scene.make()(0);
    const load = () => street.update({ position: { x: 200, y: -18, z: 300 }, matrixWorld: { elements: [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1] } }, { vehicles: [], cars: [], metro, roofAt: () => -Infinity });
    while (!street.layers.buffers.has("cues")) await new Promise((r) => setTimeout(r, 20));
    load();
    while (!street.layers.buffers.has("metroCues")) await new Promise((r) => setTimeout(r, 20));
    await new Promise((r) => setTimeout(r, 200));
    for (let i = 0; i < 12; i++) {
      const began = performance.now();
      load();
      builds.push(+(performance.now() - began).toFixed(1));
    }
  }
  while (!street.layers.buffers.has("cues") || (scene.wet && !street.layers.buffers.has("rain"))) await new Promise((r) => setTimeout(r, 20));
  master.gain.setTargetAtTime(1, 0, 0.5);
  const camera = { position: null, matrixWorld: { elements: new Float64Array(16) } };
  const sample = scene.make();
  let work = 0, calls = 0;
  const turns = [];
  for (let i = 0; i < scene.seconds * 10; i++) {
    turns.push(ctx.suspend(i / 10).then(() => {
      const { at, vehicles = [], cars = [], ...rest } = sample(i / 10);
      const a = (at.yaw * Math.PI) / 180, m = camera.matrixWorld.elements;
      camera.position = at;
      m[0] = Math.cos(a); m[2] = Math.sin(a); m[8] = -Math.sin(a); m[10] = Math.cos(a);
      const before = performance.now();
      street.update(camera, { vehicles, cars, roofAt: scene.roof ?? (() => -Infinity), ...rest });
      const took = performance.now() - before;
      work += took;
      if (calls > 3) longest = Math.max(longest, took);
      calls++;
      return ctx.resume();
    }));
  }
  const began = performance.now();
  const audio = await ctx.startRendering();
  await Promise.all(turns);
  const wall = performance.now() - began;
  street.dispose();
  const pcm = new Int16Array(audio.length * 2);
  let over = 0;
  for (let ear = 0; ear < 2; ear++) {
    const data = audio.getChannelData(ear);
    for (let i = 0; i < data.length; i++) {
      if (Math.abs(data[i]) >= 1) over++;
      pcm[2 * i + ear] = Math.max(-1, Math.min(1, data[i])) * 32767;
    }
  }
  return { pcm, heard: scene.heard, info: { nodes, players, over, wall: Math.round(wall), update: +(work / calls).toFixed(3), longest: +longest.toFixed(1), ...(builds.length && { builds }) } };
}
