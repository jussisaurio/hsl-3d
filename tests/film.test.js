import test from "node:test";
import assert from "node:assert/strict";
import { compose, follower, lensFor, orbitOf, travel } from "../simulation/film-path.js";
import { freedom, sight } from "../simulation/film-clearance.js";
import { locate, measure, pointAt, stopsBetween } from "../simulation/film-route.js";
import { createDirector } from "../simulation/film-director.js";
import { createFilm } from "../application/film.js";
import { createMapFocus } from "../application/map-focus.js";
import { sets } from "../simulation/film-sets.js";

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

test("a yard is only shown while trains stand in it", () => {
  const trains = (count) => (time) => ({ time, vehicles: Array.from({ length: count }, (_, i) => ({ id: "t" + i, mode: "train", x: 90, z: -60 + 20 * i, time })) });
  for (const [count, wanted] of [[0, false], [6, true]]) {
    const director = createDirector({ world: flat(), still: true, compact: false, random: dice(5) });
    assert.equal(play(director, 600, trains(count)).some(({ name }) => name === "tracks"), wanted);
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
