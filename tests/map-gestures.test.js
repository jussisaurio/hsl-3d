// One of the quick checks: npm run test:contracts
import { mapRange, flightHeight, WalkLens, RideLens } from "../application/camera-lens.js";
import test from "node:test";
import assert from "node:assert/strict";
import { installMapGestures } from "../presentation/map-gestures.js";

function scene(viewName = "pan", captureTap = () => undefined) {
  const host = new EventTarget();
  host.CSS = { supports: () => true };
  const canvas = new EventTarget();
  canvas.ownerDocument = { defaultView: host, body: host };
  const captures = new Set();
  canvas.setPointerCapture = (id) => captures.add(id);
  canvas.hasPointerCapture = (id) => captures.has(id);
  canvas.releasePointerCapture = (id) => captures.delete(id);
  const session = {
    view: viewName,
    get walking() {
      return this.view === "walk";
    },
    get steering() {
      return this.walking || this.view === "fly";
    },
    get chasing() {
      return this.view === "passenger";
    },
  };
  const events = [];
  const actions = Object.fromEntries(
    [
      "pinch",
      "pan",
      "drag",
      "look",
      "turn",
      "orbit",
      "zoom",
      "tap",
      "start",
      "hover",
    ].map((name) => [name, (...args) => events.push([name, ...args])]),
  );
  actions.captureTap = captureTap;
  const view = {
    left: 10,
    top: 15,
    width: 500,
    height: 300,
    targets: {
      map: { value: 5.5, limits: mapRange },
      fly: { value: 2.8, limits: flightHeight },
      walk: new WalkLens(),
      ride: new RideLens(),
    },
  };
  const input = installMapGestures(canvas, {
    mac: true,
    session,
    targets: view.targets,
    actions,
    view,
  });
  function send(type, props = {}) {
    const target = type.startsWith("gesture") ? host : canvas;
    const event = Object.assign(new Event(type, { cancelable: true }), props);
    target.dispatchEvent(event);
    return event.defaultPrevented;
  }
  const pointer = (type, pointerId, clientX, clientY = 100) =>
    send(type, {
      pointerId,
      clientX,
      clientY,
      pointerType: "touch",
      button: 0,
    });
  return { input, session, events, send, pointer, captures };
}

test("a pinch consumes the full contact sequence, including the last finger", () => {
  const { pointer, send, events, input } = scene();
  pointer("pointerdown", 1, 50);
  pointer("pointerdown", 2, 150);
  send("gesturestart");
  send("gesturechange", { scale: 1.5, rotation: 90 });
  pointer("pointermove", 1, 25);
  pointer("pointerup", 2, 150);
  pointer("pointermove", 1, 30);
  pointer("pointerup", 1, 30);
  assert.deepEqual(events, [
    ["start"],
    ["start"],
    ["pinch", 0.8, 100, 100, 0, 87.5, 100],
    ["drag", 25, 100, 30, 100],
  ]);
  assert.ok(!input.active);
  pointer("pointerdown", 3, 12);
  pointer("pointerup", 3, 12);
  assert.equal(events.at(-1)[0], "tap");
});

test("capture loss, cancelled contacts and a long up without move never select a marker", () => {
  for (const end of ["pointercancel", "lostpointercapture", "pointerup"]) {
    const { pointer, events, input } = scene();
    pointer("pointerdown", 4, 10);
    pointer(end, 4, 50);
    pointer("pointerup", 4, 10);
    assert.deepEqual(events, [["start"]]);
    assert.ok(!input.active);
  }
});

test("suspension and switching camera discard queued magnification", () => {
  for (const operation of ["reset", "changeView", "gesturecancel"]) {
    const { input, session, send, events } = scene("walk");
    send("gesturestart");
    send("gesturechange", { scale: 2 });
    assert.ok(input.active);
    if (operation === "reset") input.reset();
    else if (operation === "gesturecancel") send("gesturecancel");
    else session.view = "passenger";
    input.step(150);
    assert.ok(!input.active);
    assert.deepEqual(events, []);
    send("wheel", { deltaX: 3, deltaY: 5, deltaMode: 0 });
    assert.equal(events.at(-1)[0], session.chasing ? "look" : "turn");
  }
});

test("cumulative WebKit values use the active lens and viewport centre", () => {
  for (const [mode, min] of [
    ["pan", 1],
    ["walk", 0.45],
    ["fly", 0.5],
    ["passenger", 0.45],
  ]) {
    const { events, input, send } = scene(mode);
    send("gesturestart");
    send("gesturechange", { scale: 1.5, rotation: 30 });
    send("gesturechange", { scale: 3, rotation: 40 });
    send("gestureend");
    input.step(250);
    const scale = events.reduce((factor, [, k]) => factor * k, 1);
    const angle = events.reduce((a, [, , x, y, rotation = 0]) => {
      assert.equal(x, 260);
      assert.equal(y, 165);
      return a + rotation;
    }, 0);
    assert.ok(Math.abs(scale - min) < 1e-8);
    assert.ok(Math.abs(angle - (40 * Math.PI) / 180) < 1e-8);
    assert.ok(!input.active);
  }
});

test("releasing follow during a pan keeps the drag and disposal removes all handlers", () => {
  const { session, input, pointer, events, captures, send } = scene("follow");
  pointer("pointerdown", 1, 1);
  pointer("pointermove", 1, 2);
  session.view = "pan";
  pointer("pointermove", 1, 3);
  assert.equal(events.filter(([type]) => type === "drag").length, 2);
  input.dispose();
  assert.equal(captures.size, 0);
  assert.ok(!send("wheel", { deltaY: 20 }));
  pointer("pointerdown", 2, 5);
  send("gesturestart");
  assert.ok(!input.active);
  assert.equal(events.length, 3);
});

test("a tap retains the service under the initial contact as vehicles cross", () => {
  let underFinger = "67";
  const { pointer, events } = scene("pan", () => underFinger);
  pointer("pointerdown", 1, 150);
  underFinger = "550";
  pointer("pointerup", 1, 151);
  const [, , captured] = events.at(-1);
  assert.equal(captured ?? underFinger, "67");
});
