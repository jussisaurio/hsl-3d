import test from "node:test";
import assert from "node:assert/strict";
import { compose, follower, lensFor, orbitOf, travel } from "../simulation/film-path.js";
import { barred, freedom, meets, sight } from "../simulation/film-clearance.js";
import { glideAt, locate, measure, pointAt, stopsBetween } from "../simulation/film-route.js";
import { createDirector } from "../simulation/film-director.js";
import { createFilm } from "../application/film.js";
import { createMapFocus } from "../application/map-focus.js";
import { sets } from "../simulation/film-sets.js";
import { seat } from "../simulation/film-shots.js";

const near = (a, b, by, note) => assert.ok(Math.abs(a - b) <= by, `${note ?? ""} ${a} is not ${b}`);
// A flat city without houses, trees or posts.
const flat = (more) => ({
  ground: () => 0, roof: () => undefined, trees() {}, posts: () => [], underfoot: () => 0, standing: () => true, night: () => false,
  sun: () => [0.5, 0.6, 0.3], clock: () => performance.now(), route: () => undefined, stops: { nearest: () => [] }, ...more,
});
function dice(seed) {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
}

test("a camera move starts and ends at rest", () => {
  assert.equal(travel(0, 10), 0);
  near(travel(10, 10), 1, 1e-9);
  assert.equal(travel(14, 10), 1);
  for (let t = 0.1, last = 0; t <= 10; t += 0.1) {
    const at = travel(t, 10);
    assert.ok(at >= last);
    last = at;
  }
  assert.ok(travel(0.1, 10) < 0.0005);
});

test("a subject lands on the part of the picture that was asked for", () => {
  const eye = { x: 10, y: 20, z: 30 }, at = { x: 60, y: 5, z: -40 }, fov = 34, aspect = 16 / 9, out = {};
  compose(out, eye, at, fov, aspect, 0.3, -0.2);
  const unit = (p) => { const v = [p.x - eye.x, p.y - eye.y, p.z - eye.z], n = Math.hypot(...v); return v.map((a) => a / n); };
  const look = unit(out), to = unit(at), n = Math.hypot(look[0], look[2]);
  const right = [-look[2] / n, 0, look[0] / n], up = [right[1] * look[2] - right[2] * look[1], right[2] * look[0] - right[0] * look[2], right[0] * look[1] - right[1] * look[0]];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], span = Math.tan(fov * Math.PI / 360), depth = dot(to, look);
  near(dot(to, right) / depth / span / aspect, 0.3, 0.03);
  near(dot(to, up) / depth / span, -0.2, 0.03);
});

test("an upright screen opens the lens, within reason", () => {
  assert.ok(lensFor(30, 0.46) > lensFor(30, 16 / 9));
  assert.ok(lensFor(44, 0.3) <= 78);
});

test("a follower neither lags behind an even pace nor passes on a jump", () => {
  const hand = follower(0.8);
  let at = 0;
  for (let i = 0; i < 300; i++) at = hand(10 * i / 60, 1 / 60, 10);
  near(at, 10 * 299 / 60, 0.05);
  const jump = hand(10 * 300 / 60 + 4, 1 / 60) - at;
  assert.ok(jump < 0.6, "A jump of 4 m moved the camera by " + jump);
});

test("the map takes over with the same eye", () => {
  const ground = () => 3;
  for (const [eye, aim] of [
    [{ x: 0, y: 95, z: 0 }, { x: 160, y: 40, z: 90 }],
    [{ x: 5, y: 4, z: 9 }, { x: 5, y: 12, z: -40 }],
    [{ x: 5, y: 20, z: 9 }, { x: 60, y: 60, z: -400 }],
  ]) {
    const { x, z, distance, elevation, yaw, subject } = orbitOf({ eye, aim }, ground);
    const lift = subject?.height ?? 0, flatly = distance * Math.cos(elevation);
    near(x + flatly * Math.sin(yaw), eye.x, 0.7, "x");
    near(z + flatly * Math.cos(yaw), eye.z, 0.7, "z");
    near(3 + distance * Math.sin(elevation), eye.y, 0.7, "y");
    assert.ok(lift >= 0);
  }
});

test("walls and crowns count as in the way", () => {
  const world = flat({ roof: (x) => (x > 10 ? 20 : undefined) });
  assert.ok(freedom(world, [], { x: 0, y: 5, z: 0 }) >= 3);
  assert.ok(freedom(world, [], { x: 12, y: 5, z: 0 }) < 0);
  assert.equal(sight(world, [], { x: 0, y: 5, z: 0 }, 30, 5, 0), 0);
  const tree = [6, 0, 3, 12];
  assert.ok(freedom(flat(), tree, { x: 5, y: 7, z: 0 }) < 0);
  assert.ok(sight(flat(), tree, { x: -5, y: 7, z: 0 }, 30, 7, 0) < 0.5);
  assert.equal(sight(flat(), tree, { x: -5, y: 20, z: 0 }, 30, 20, 0), 1);
});

test("a stop is found on the part of the line that passes it", () => {
  const line = [[0, 0], [400, 0]], m = measure(line);
  assert.equal(stopsBetween({ line, stops: [[200, 5]] }, m, 0, 150).length, 0);
  near(stopsBetween({ line, stops: [[200, 5]] }, m, 100, 300)[0], 200, 6);
  near(locate(line, m, { x: 120, z: 1, angle: 90 }, 100).at, 120, 0.01);
  near(pointAt(line, m, 120).x, 120, 0.01);
});

function play(director, seconds, feed, { dt = 1 / 30, from = 0 } = {}) {
  let shot, started = 0;
  const cuts = [];
  for (let t = from; t < from + seconds; t += dt) {
    const now = t * 1000, next = director.step({ dt, now, feed: feed(t), aspect: 16 / 9, night: false, shot, age: (now - started) / 1000 });
    if (!next) continue;
    if (shot) cuts.at(-1).seconds = (now - started) / 1000;
    shot = next;
    started = now;
    cuts.push({ name: next.name, kind: next.kind, at: t });
  }
  return cuts;
}

test("the director never repeats a place soon and never waits", () => {
  const director = createDirector({ world: flat(), still: false, compact: false, random: dice(7) });
  const cuts = play(director, 400, (time) => ({ time, vehicles: [] }));
  assert.ok(cuts.length > 20);
  cuts.slice(0, -1).forEach(({ name, seconds }, i) => {
    assert.ok(seconds < 20, name + " lasts " + seconds);
    assert.ok(!cuts.slice(Math.max(0, i - 5), i).some((old) => old.name === name), name + " comes again too soon");
  });
});

test("a cut waits for the streets, and other places fill the time", () => {
  const loaded = (x) => x < 900;
  const director = createDirector({ world: flat({ standing: loaded }), still: false, compact: false, random: dice(3) });
  for (const { name } of play(director, 200, (time) => ({ time, vehicles: [] }))) {
    const { from } = sets.find((place) => place.name === name);
    assert.ok(loaded(from.eye[0]), name + " was not loaded");
  }
});

test("without motion the camera stands and a cut waits for the copy", () => {
  const waiting = [], cuts = [], feed = { time: 0, vehicles: [] };
  const film = createFilm({ world: flat(), stand() {}, title() {}, cut: (shot) => cuts.push(shot.name), still: true, compact: false, random: dice(2), dissolve: (copied) => waiting.push(copied) });
  let seen, now = 0;
  const run = (until) => {
    while (!until()) {
      assert.ok(now < 90000);
      film.sample(now += 33, feed, 1600, 900);
      if (film.shot && seen?.shot === film.shot) assert.deepEqual(film.lens.eye, seen.eye);
      if (film.shot) seen = { shot: film.shot, eye: { ...film.lens.eye } };
    }
  };
  run(() => waiting.length);
  assert.equal(cuts.length, 1);
  for (let i = 0; i < 10; i++) film.sample(now += 33, feed, 1600, 900);
  assert.equal(cuts.length, 1);
  waiting.shift()();
  film.sample(now += 33, feed, 1600, 900);
  assert.equal(cuts.length, 2);
});

test("the picture goes dark only for work that would stop it", () => {
  const cuts = [], feed = { time: 0, vehicles: [] }, curtain = {
    closed: false, ready: false, due: true, step() {}, shut() { this.closed = true; }, open() { this.closed = false; },
  };
  const film = createFilm({ world: flat(), stand() {}, title() {}, cut: () => cuts.push(curtain.closed), curtain, still: false, compact: false, random: dice(4) });
  let now = 0;
  const run = (seconds) => { for (const until = now + seconds * 1000; now < until;) film.sample(now += 33, feed, 1600, 900); };
  run(3);
  assert.deepEqual(cuts, [false], "the first shot is over what the map has shown");
  run(30);
  assert.deepEqual([curtain.closed, cuts.length], [true, 1], "the cut waits in the dark");
  curtain.ready = true;
  curtain.due = false;
  run(60);
  assert.equal(cuts[1], true);
  assert.ok(cuts.length > 3 && cuts.slice(2).every((dark) => !dark));
});

test("a film opens from the air", () => {
  for (let seed = 1; seed < 9; seed++) {
    const director = createDirector({ world: flat(), still: false, compact: false, random: dice(seed) });
    const [{ name }] = play(director, 20, (time) => ({ time, vehicles: [] }));
    assert.ok(sets.find((place) => place.name === name).height === "high", name);
  }
});

test("leaving a film hands its last view to the map once", () => {
  const events = [], focus = createMapFocus((mode) => events.push(mode));
  let ended = 0;
  const film = { end: () => (ended++, { x: 1, z: 2, height: 5 }) };
  focus.show(film);
  assert.equal(focus.film, film);
  assert.ok(focus.playing);
  focus.interrupt();
  assert.equal(focus.film, undefined);
  assert.deepEqual(focus.subject, { x: 1, z: 2, height: 5 });
  focus.interrupt();
  assert.equal(ended, 1);
  assert.deepEqual(events, ["film", "idle"]);
  focus.show(film);
  focus.clear();
  assert.equal(ended, 2);
});

test("a post hides the subject only where the lens looks", () => {
  const world = { posts: (x, z, range) => (range === 17 ? [1, -14, 0.09, 0.2, 12, 0.09] : []) }, eye = { x: 0, z: 0 };
  assert.equal(barred(world, eye, [{ x: 0, z: -80 }]), false);
  assert.equal(barred(world, eye, [{ x: 0, z: -80 }, { x: 4, z: -50 }]), true);
  assert.equal(barred(world, eye, [{ x: 0, z: 60 }]), true);
});

test("a camera beside a tram cuts away before it meets a bus", () => {
  const tram = (t) => ({ id: "t", mode: "tram", line: "4", x: 0, z: -300 - 9 * t, angle: 0, speed: 9 });
  const director = createDirector({ world: flat(), still: false, compact: false, random: dice(5) });
  const shot = { name: "track", kind: "track", subject: "t", seconds: 60, min: 5, done: () => false };
  const cutAt = (bus) => {
    for (let t = 0; t < 12; t += 1 / 30) {
      const v = tram(t), pose = { eye: { x: 20, y: 3.3, z: v.z - 15 }, aim: v };
      const next = director.step({ dt: 1 / 30, now: t * 1000, feed: { time: t, vehicles: bus ? [v, bus(t)] : [v] }, aspect: 16 / 9, night: false, shot, age: t + 2, pose });
      if (next) return t;
    }
    return Infinity;
  };
  assert.equal(cutAt(), Infinity);
  // It comes the other way in the lane of the camera, and meets it after 5 s.
  const met = cutAt((t) => ({ id: "b", mode: "bus", line: "20", x: 20, z: -300 - 15 - 45 - 5 * 18 + 9 * t, angle: 180, speed: 9 }));
  assert.ok(met > 2 && met < 7, `it cut after ${met} s`);
});

test("a lane with a bus in it is no place for a tracking camera", () => {
  const eyeAt = (t) => ({ x: 20, z: -9 * t }), bus = (more) => ({ vehicles: [{ id: "b", mode: "bus", x: 20, z: -90, angle: 180, speed: 9, ...more }] });
  assert.equal(meets(bus(), "t", eyeAt), true);
  assert.equal(meets(bus({ x: 26 }), "t", eyeAt), false);
  assert.equal(meets(bus({ angle: 0 }), "t", eyeAt), false);
  assert.equal(meets(bus({ z: -60, angle: 0, speed: 0 }), "t", eyeAt), true);
  assert.equal(meets(bus(), "b", eyeAt), false);
});

test("a camera learns the full height of a tree", async () => {
  const { crownTop, shrub } = await import("../domain/foliage-atlas.js"), world = { ground: () => 0, roof: () => undefined };
  const tree = [10, 0, 4, 4.95 * crownTop(1)], bush = [10, 0, 1, crownTop(shrub)];
  // Nine metres up is among the leaves of a street tree and above a bush.
  assert.ok(freedom(world, tree, { x: 8, y: 9, z: 0 }) < 0);
  assert.equal(freedom(world, bush, { x: 10, y: 9, z: 0 }), 3);
});

test("a camera on a long arm turns evenly round the joint of a route", () => {
  const line = [[0, 0], [0, -100], [30, -190], [30, -300]], m = measure(line);
  let before, most = 0, jump = 0;
  for (let s = 40; s < 250; s += 0.3) {
    const p = glideAt(line, m, s), q = pointAt(line, m, s), eye = [p.x - p.dz * 24, p.z + p.dx * 24];
    near(Math.hypot(p.x - q.x, p.z - q.z), 0, 1e-9);
    if (before) { most = Math.max(most, Math.hypot(eye[0] - before[0], eye[1] - before[1])); jump = Math.max(jump, Math.hypot(q.dx - before[2], q.dz - before[3]) * 24); }
    before = [...eye, q.dx, q.dz];
  }
  assert.ok(jump > 7 && most < 0.7, `${jump} becomes ${most}`);
});

test("a ferry under way is found among many buses and stays in the picture", () => {
  const director = createDirector({ world: flat(), still: false, compact: false, random: dice(11) });
  const buses = Array.from({ length: 300 }, (_, i) => ({ id: "b" + i, mode: "bus", line: "1", x: 300, z: 300, angle: 0, speed: 0 }));
  const feed = (t) => ({ time: t, vehicles: [...buses, { id: "f", mode: "ferry", line: "19", to: "Suomenlinna", x: 600 + 4 * t, z: 1500, angle: 90, speed: 4, time: t }].map((v) => ({ time: t, ...v })) });
  let shot, started = 0, filmed = 0, before, last;
  const out = { eye: {}, aim: {} };
  for (let t = 0; t < 400; t += 1 / 30) {
    const now = t * 1000, next = director.step({ dt: 1 / 30, now, feed: feed(t), aspect: 16 / 9, night: false, shot, age: t - started });
    if (next) { shot = next; started = t; before = last = undefined; }
    if (shot?.kind !== "ferry") continue;
    shot.pose(out, t - started, 1 / 30, feed(t), 16 / 9, now);
    const { x, y, z } = out.eye, f = feed(t).vehicles.at(-1), away = Math.hypot(x - f.x, z - f.z);
    const ax = out.aim.x - x, az = out.aim.z - z, off = Math.abs(Math.atan2(ax * (f.z - z) - az * (f.x - x), ax * (f.x - x) + az * (f.z - z)));
    assert.ok(away > 25 && away < 160 && y > 1.5 && y < 12, `${away} m away, ${y} m up`);
    assert.ok(off < 0.45, `${off} beside it`);
    if (before) assert.ok(Math.hypot(x - 2 * last.x + before.x, z - 2 * last.z + before.z) * 900 < 40, "it jolts");
    before = last;
    last = { x, z };
    filmed++;
  }
  assert.ok(filmed > 150, `only ${filmed} pictures`);
});

test("a ferry at its quay is filmed from beside it, up to its open deck", () => {
  const director = createDirector({ world: flat(), still: false, compact: false, random: dice(4) });
  const feed = (t) => ({ time: t, vehicles: [{ id: "f", mode: "ferry", line: "19", to: "Suomenlinna", x: 600, z: 900, angle: 30, speed: 0, time: t }] });
  let shot, started = 0, low = 99, high = 0, times = 0;
  const out = { eye: {}, aim: {} };
  for (let t = 0; t < 200; t += 1 / 30) {
    const next = director.step({ dt: 1 / 30, now: t * 1000, feed: feed(t), aspect: 16 / 9, night: false, shot, age: t - started });
    if (next) { shot = next; started = t; times += next.kind === "berth"; }
    assert.notEqual(shot?.kind, "ferry", "it does not sail");
    if (shot?.kind !== "berth") continue;
    shot.pose(out, t - started, 1 / 30, feed(t), 16 / 9, t * 1000);
    const away = Math.hypot(out.eye.x - 600, out.eye.z - 900);
    assert.ok(away > 25 && away < 60, `${away} m away`);
    low = Math.min(low, out.eye.y);
    high = Math.max(high, out.eye.y);
  }
  // Heads on the deck are about six metres above the water.
  assert.ok(low < 4 && high > 7, `from ${low} to ${high} m`);
  assert.equal(times, 1, "and not again soon");
});

test("the last picture covers the change of place", () => {
  const cuts = [], copies = [];
  const film = createFilm({ world: flat(), stand() {}, title() {}, cut: (shot) => cuts.push(shot.name), still: false, compact: false, random: dice(6), dissolve: (copied) => copies.push(copied) });
  let now = 0;
  const run = (until) => { while (!until() && now < 60000) film.sample(now += 1000 / 60, { time: now / 1000, vehicles: [] }, 1600, 900); };
  run(() => copies.length);
  assert.equal(cuts.length, 1, "the camera leaves before the picture is copied");
  const { x, z } = film.ahead, there = film.next;
  assert.ok(there, "the light of the next place is forgotten");
  copies[0]();
  run(() => cuts.length === 2);
  assert.equal(copies.length, 1);
  assert.deepEqual([film.shot.x, film.shot.z], [x, z], "the streets of another place are kept");
  assert.equal(film.shot.first, there);
});

test("streets have to stand for a while before the camera goes there", () => {
  let from = Infinity;
  const director = createDirector({ world: flat({ standing: () => now >= from }), still: false, compact: false, random: dice(3) });
  let now = 0, began;
  const run = (until) => { for (; now < until && began === undefined; now += 33) if (director.step({ dt: 0.033, now, feed: { time: now / 1000, vehicles: [] }, aspect: 1.8, night: false, age: 0 })) began = now; };
  run(3000);
  assert.equal(began, undefined);
  from = 3000;
  run(9000);
  assert.ok(began >= 3690 && began < 5000, `began at ${began}`);
});

test("a plan keeps its name when an understudy steps in before it is ready", () => {
  // Two places of three never load and the third takes seven seconds, so that
  // the plan is often late.
  let now = 0, goal, since = 0, turns = 0;
  const loaded = (x) => x < 300 || (turns % 3 === 0 && now - since > 7000);
  const director = createDirector({ world: flat({ standing: loaded }), still: false, compact: false, random: dice(5) });
  let shot, started = 0, early = 0;
  for (; now < 400000; now += 33) {
    if (director.plan && director.plan.name !== goal) { goal = director.plan?.name; since = now; turns++; }
    const next = director.step({ dt: 0.033, now, feed: { time: now / 1000, vehicles: [] }, aspect: 1.8, night: false, shot, age: (now - started) / 1000 });
    assert.ok(!director.armed || director.plan, `no plan at ${now}`);
    if (!next) continue;
    if (director.plan) early++;
    shot = next;
    started = now;
  }
  assert.ok(early, "no understudy stepped in");
});

test("a passenger looks out where the street is open, and stays in the seat", () => {
  // Houses four metres from the track, with an open square from 300 m on.
  const place = ({ x, z }) => ({ eye: { x: x - 2, y: 2, z: z + 1 }, aim: { x: x + 1.5, y: 1.9, z: z + 5.8 } });
  const world = flat({ seat: place, cabin: () => true, roof: (x, z) => (z > 5 && x < 300 ? 15 : undefined) });
  const path = { line: [[0, 0], [1200, 0]], stops: [] }, tram = (x) => ({ id: "t", mode: "tram", line: "4", x, z: 0, angle: 90, speed: 7 });
  const search = seat.build({ world, left: 0 }, tram(100), path, 100);
  let step;
  do step = search.next(); while (!step.done);
  const shot = step.value, out = { eye: {}, aim: {} };
  assert.equal(shot.aboard, "t");
  assert.ok(!shot.ready({ vehicles: [tram(300), { ...tram(275), id: "u" }] }, 500), "another tram is right behind");
  let ready;
  for (let x = 100; x < 420 && ready === undefined; x += 3) if (shot.ready({ vehicles: [tram(x)] }, 1000 + x * 140)) ready = x;
  assert.ok(ready > 270 && ready < 360, `begins at ${ready} m`);
  const looks = [0, 6, 13].map((t) => {
    const at = tram(ready + 7 * t);
    shot.pose(out, t, 1 / 60, { vehicles: [at] }, 16 / 9, 60000 + 1000 * t);
    assert.deepEqual(out.eye, place(at).eye);
    return Math.atan2(out.aim.z - out.eye.z, out.aim.x - out.eye.x);
  });
  assert.ok(looks[0] < looks[1] && looks[1] < looks[2] && looks[2] - looks[0] < 0.4, looks.join());
  const lane = seat.build({ world: { ...world, roof: (x, z) => (z > 5 ? 15 : undefined) }, left: 0 }, tram(100), path, 100);
  do step = lane.next(); while (!step.done);
  assert.equal(step.value, undefined, "a wall before the pane is no view");
});

test("the first shot waits while the driver gets ready", () => {
  const curtain = { warming: true, due: false, step() {}, open() {} };
  const film = createFilm({ world: flat(), stand() {}, title() {}, cut() {}, curtain, still: false, compact: false, random: dice(4) });
  let now = 0;
  const run = (until) => { while (now < until) film.sample(now += 16, { time: 0, vehicles: [] }, 1600, 900); };
  run(3000);
  assert.equal(film.shot, undefined);
  assert.ok(film.ahead, "its streets load meanwhile");
  curtain.warming = false;
  run(3100);
  assert.ok(film.shot);
  assert.ok(film.age < 0.1, "it begins at its beginning");
});
