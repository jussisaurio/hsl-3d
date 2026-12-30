// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { createCanvas } from "@napi-rs/canvas";
import { createMapTargets } from "../presentation/map-targets.js";
import { createMapOverlay } from "../presentation/map-overlay.js";
import { stopFont, trace } from "../presentation/route-overlay.js";

const screen = (x, y, _height, out = {}) =>
  Object.assign(out, { x, y, visible: true });

test("pooled targets retain only the current frame and distinguish poles from vehicles", () => {
  const map = createMapTargets();
  const pole = { mode: "bus", code: "H1001" };
  map.pole(30, 40, 70, pole);
  const target = map.at(30, 40);
  assert.equal(target.kind, "pole");
  assert.equal(target.pole, pole);
  assert.equal(target.anchor, 70);
  map.clear();
  assert.equal(map.at(30, 40), undefined);
  map.badge(80, 90, 25, { id: "bus-2" });
  const reused = map.at(80, 90);
  assert.equal(reused, target);
  assert.equal(reused.kind, "vehicle");
  assert.equal(reused.service.id, "bus-2");
  assert.equal(reused.pole, undefined);
});

test("marker paint order is explicit and overlapping dots use the nearest service", () => {
  const map = createMapTargets();
  map.routeStop(20, 25, [1, 2, "A"], 25, 0);
  map.dot(20, 25, 7, { id: "first" });
  map.dot(24, 25, 7, { id: "second" });
  assert.equal(map.at(20, 25).service.id, "first");
  assert.equal(map.at(22, 25).service.id, "second");
  assert.equal(map.at(12, 25).kind, "route-stop");
  map.badge(20, 25, 18, { id: "badge" });
  assert.equal(map.at(24, 25).service.id, "badge");
});

test("stop label hit boxes use painted text, hidden labels have no hit box and groups survive redraw", () => {
  const ctx = createCanvas(520, 320).getContext("2d");
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const stops = [
    [210, 145, "WWWWWWWWWWWWWWWWWWWW"],
    [215, 145, "Other platform"],
    [360, 145, "i"],
  ];
  const map = createMapTargets();
  trace(
    ctx,
    screen,
    { stops, line: [] },
    "blue",
    500,
    true,
    520,
    320,
    map.routeStop,
  );
  ctx.font = stopFont;
  const edge = 210 + ctx.measureText(stops[0][2]).width / 2;
  assert.ok(edge - 210 > 69);
  const selected = map.at(edge, 162);
  assert.equal(selected.stop, stops[0]);
  assert.equal(map.at(edge + 5, 162), undefined);
  assert.equal(map.at(216, 145).stop, stops[1]);
  assert.equal(map.at(360, 162).stop, stops[2]);
  const group = map.routeGroup(selected);
  map.clear();
  trace(
    ctx,
    screen,
    { stops: [stops[2]], line: [] },
    "blue",
    1000,
    true,
    520,
    320,
    map.routeStop,
  );
  assert.deepEqual(group, stops.slice(0, 2));
  assert.equal(map.at(360, 162), undefined);
  assert.equal(map.at(360, 162, true).stop, stops[2]);
});

test("a visible dot without a badge stays selectable, while filtered, obscured and hidden frames clear interaction", (t) => {
  const ctx = createCanvas(800, 600).getContext("2d");
  globalThis.document = { createElement: () => createCanvas(1, 1) };
  t.after(() => delete globalThis.document);
  const overlay = createMapOverlay({ ctx, screen, obscured: () => true });
  const v = { mode: "bus", x: 60, z: 60, line: "67", id: "a" };
  const frame = { x: 60, z: 60, w: 800, h: 600, dist: 300, inRange: [v] };
  overlay.draw(frame);
  assert.ok(ctx.getImageData(60, 60, 1, 1).data[3] > 0);
  assert.equal(overlay.hit(60, 60).service.id, "a");
  assert.equal(overlay.hit(60, 23), undefined);
  for (const change of [{ inRange: new Session().display([v], "tram") }, { dist: 100 }, { hidden: true }]) {
    overlay.draw(frame);
    overlay.draw({ ...frame, ...change });
    assert.equal(overlay.hit(60, 60), undefined);
    assert.equal(ctx.getImageData(60, 60, 1, 1).data[3], 0);
  }
  overlay.draw(frame);
  overlay.clear();
  assert.equal(overlay.hit(60, 60), undefined);
});

test("map-only reports remain tappable over buildings without a street model", (t) => {
  const ctx = createCanvas(800, 600).getContext("2d");
  globalThis.document = { createElement: () => createCanvas(1, 1) };
  t.after(() => delete globalThis.document);
  const overlay = createMapOverlay({ ctx, screen, obscured: () => true });
  const v = { mode: "metro", line: "M1", id: "m", x: 400, z: 300 };
  overlay.draw({ x: 400, z: 300, w: 800, h: 600, dist: 100, inRange: [v] });
  assert.equal(overlay.hit(400, 300)?.service.id, "m");
  assert.equal(overlay.hit(400, 263)?.service.id, "m");
  ctx.font = "48px sans-serif";
  overlay.draw({ x: 400, z: 300, w: 800, h: 600, dist: 100, inRange: [v] });
  assert.equal(ctx.font, "48px sans-serif", "cached badges do not reset the canvas font");
  assert.equal(overlay.hit(400, 263)?.service.id, "m");
});

import { createMapSelection } from "../application/map-selection.js";
import { createNavigation } from "../application/navigation.js";
import { Session } from "../application/session.js";

function paintedMap(t) {
  const ctx = createCanvas(800, 600).getContext("2d");
  globalThis.document = { createElement: () => createCanvas(1, 1) };
  t.after(() => delete globalThis.document);
  const overlay = createMapOverlay({ ctx, screen, obscured: () => false });
  const a = {
    id: "A",
    mode: "bus",
    line: "67",
    to: "Centre",
    time: 12,
    x: 400,
    z: 300,
  };
  const b = { ...a, id: "B", line: "550", x: 500 };
  const feed = { online: true, connected: true, time: 14, vehicles: [a, b] };
  const navigation = createNavigation();
  const session = new Session();
  const selection = createMapSelection({
    session,
    navigation,
    feed: () => feed,
  });
  const paint = (extra = {}) =>
    overlay.draw({
      online: feed.online,
      inRange: feed.vehicles,
      dist: 300,
      x: 400,
      z: 300,
      w: 800,
      h: 600,
      ...extra,
    });
  const press = (x, y) => selection.capture(overlay.capture(x, y));
  return {
    a,
    b,
    feed,
    paint,
    press,
    resolve: selection.resolve,
    session,
    navigation,
  };
}

test("dots and badges follow the original service through redraw and reordering", (t) => {
  const { a, b, feed, paint, press, resolve } = paintedMap(t);
  paint();
  const dot = press(400, 300),
    badge = press(400, 263);
  const newer = { ...a, x: 500, time: 14 };
  b.x = 400;
  feed.vehicles = [b, newer];
  paint();
  for (const captured of [dot, badge]) {
    assert.equal(resolve(captured).vehicle, newer);
    assert.equal(resolve(press(400, 300)).vehicle, b);
  }
});

test("reassignment, stale reports and source changes cannot activate the painted service", (t) => {
  const { a, feed, paint, press, resolve } = paintedMap(t);
  paint();
  const saved = { ...a };
  for (const change of [
    { line: "7" },
    { mode: "tram" },
    { to: "Other" },
    { id: "C" },
    { time: 0 },
  ]) {
    // Even a mutation between paint and first contact cannot change the label.
    Object.assign(a, saved, change);
    assert.equal(resolve(press(400, 263)).kind, "unavailable");
  }
  Object.assign(a, saved);
  feed.connected = false;
  assert.equal(resolve(press(400, 300)).kind, "unavailable");
  feed.online = false;
  assert.equal(resolve(press(400, 300)).kind, "unavailable");
  paint();
  assert.equal(resolve(press(400, 300)).vehicle, a);
});

test("a superseded press cannot deselect, open a pole or inspect a new ride", (t) => {
  const { a, paint, press, resolve, session, navigation } = paintedMap(t);
  session.select(a, true);
  const stops = [
    [160, 180, "A"],
    [164, 180, "B"],
  ];
  paint({ vehicle: a, path: { stops, line: [] } });
  const route = press(160, 180);
  paint();
  const action = resolve(route);
  assert.deepEqual(action.group, stops);
  assert(action.current());
  const empty = press(20, 20);
  assert.equal(resolve(empty).kind, "background");
  session.select(a, true);
  assert(!action.current());
  assert.equal(resolve(route), undefined);
  assert.equal(resolve(empty), undefined);
  const map = {
    draw(...args) {
      args.at(-1).pole(60, 60, 90, stops[0]);
    },
  };
  paint({ finder: { map } });
  const pole = press(60, 60);
  assert.equal(resolve(pole).map, map);
  navigation.cancel();
  assert.equal(resolve(pole), undefined);
});
