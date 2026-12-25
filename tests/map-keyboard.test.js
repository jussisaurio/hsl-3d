// One of the quick checks: npm run test:contracts
import { dismissMap } from "../application/map-dismissal.js";
import { Session } from "../application/session.js";
import test from "node:test";
import assert from "node:assert/strict";
import { travelKeys } from "../application/travel.js";
import {
  mapKeyboard,
  installMapKeyboard,
} from "../presentation/map-keyboard.js";

function fixture(session = {}, overrides = {}) {
  const events = [];
  const travel = travelKeys();
  const action =
    (name) =>
    (...args) => {
      events.push([name, ...args]);
      return true;
    };
  const actions = {
    panelOpen: () => false,
    inTrips: () => false,
    walkCode: () => false,
    hop: action("hop"),
    trips: action("trips"),
    search: action("search"),
    dismiss: action("dismiss"),
    steer: action("steer"),
    manual: action("manual"),
    exitRide: action("exitRide"),
    boardNearby: action("boardNearby"),
    rideControl: action("rideControl"),
    surprise: action("surprise"),
    ...overrides,
  };
  const options = { session, actions, travel };
  const down = mapKeyboard(options);
  function press(key, flags = {}) {
    const event = {
      key,
      code: key.length === 1 ? "Key" + key.toUpperCase() : key,
      target: {},
      preventDefault() {
        this.defaultPrevented = true;
      },
      ...flags,
    };
    down(event);
    return !!event.defaultPrevented;
  }
  return { options, events, travel, press };
}

test("physical movement starts Fly once, repeats and arrows stay with the frame loop", () => {
  const { events, travel, press } = fixture();
  assert.ok(press("z", { code: "KeyW" }));
  assert.deepEqual(events, [["manual"], ["steer", "fly"]]);
  assert.ok(press("z", { code: "KeyW", repeat: true }));
  travel.clear();
  assert.ok(!press("z", { code: "KeyW", repeat: true }));
  assert.ok(!travel.active);
  assert.ok(press("ArrowLeft"));
  assert.ok(press("ArrowLeft", { repeat: true }));
  assert.deepEqual(events.slice(2), [["manual"]]);
});

test("boarding, exit, camera and look keys respect the camera owner", () => {
  const walking = fixture({ walking: true, steering: true });
  assert.ok(walking.press("e"));
  walking.press("h");
  walking.press("w");
  assert.deepEqual(walking.events, [["boardNearby"], ["manual"]]);
  const ride = fixture({ inside: true, chasing: true });
  for (const key of ["w", "l", "h", "p", "e", "ArrowUp"]) ride.press(key);
  assert.deepEqual(ride.events, [
    ["rideControl", "fold"],
    ["rideControl", "photo"],
    ["exitRide"],
    ["manual"],
  ]);
  assert.ok(!ride.travel.held("KeyW"));
  assert.ok(ride.travel.held("ArrowUp"));
});

test("text, native dialogs, a consumed event and composition retain their own keys", () => {
  const { press, events, travel } = fixture();
  for (const selector of ["textarea", "input", "select", "dialog", "#finder"]) {
    const target = { closest: (list) => list.split(",").includes(selector) };
    for (const key of ["w", "g", "t", "r", "j", "l", "ArrowDown"])
      press(key, { target });
  }
  for (const flags of [
    { isComposing: true },
    { defaultPrevented: true },
    { target: { isContentEditable: true } },
    { altKey: true },
    { metaKey: true },
    { ctrlKey: true },
    { repeat: true },
  ])
    press("r", flags);
  assert.deepEqual(events, []);
  assert.ok(!travel.active);
  assert.ok(press("k", { metaKey: true }));
  assert.ok(press("k", { ctrlKey: true }));
  assert.ok(press("/"));
  assert.ok(press("Escape", { target: { closest: (s) => s === "input" } }));
  press("Escape", { repeat: true });
  assert.deepEqual(events, [["search"], ["search"], ["search"], ["dismiss"]]);
});

test("a Walk code consumes strafe keys before movement and never runs over a panel", () => {
  let panel = false;
  const { press, events, travel } = fixture(
    { walking: true, steering: true },
    { walkCode: () => true, panelOpen: () => panel, inTrips: () => panel },
  );
  assert.ok(press("d"));
  assert.ok(!travel.active);
  panel = true;
  for (const key of ["a", "e", "l", "j", "ArrowUp"]) assert.ok(!press(key));
  press("t");
  press("g");
  press("r");
  assert.deepEqual(events, [
    ["trips", { kind: "ticket" }],
    ["trips", { kind: "menu" }],
    ["surprise"],
  ]);
});

test("releasing keys, focus changes and disposal all stop held travel", () => {
  const { options, events, travel } = fixture({
    walking: true,
    steering: true,
  });
  const host = new EventTarget();
  const dispose = installMapKeyboard(host, options);
  const send = (type) =>
    host.dispatchEvent(
      Object.assign(new Event(type), { key: "w", code: "KeyW" }),
    );
  for (const type of ["keyup", "focusin"]) {
    send("keydown");
    assert.ok(travel.active);
    send(type);
    assert.ok(!travel.active);
  }
  send("keydown");
  dispose();
  send("keydown");
  assert.ok(!travel.active);
  assert.equal(events.length, 3);
});

test("Escape unwinds one foreground layer before releasing the camera", () => {
  const events = [];
  const session = new Session();
  session.navigate("walk");
  session.select({ id: "bus", mode: "bus" }, true);
  const layers = ["notice", "search", "ship", "run", "trips", "stop"];
  function close(name) {
    if (layers[0] !== name) return false;
    events.push(layers.shift());
    return true;
  }
  const options = {
    session,
    navigation: { pending: true, cancel() { this.pending = false; } },
    boarding: { pending: false, cancel() { this.pending = false; } },
    notices: { close: focus => focus && close("notice") },
    search: {
      get visible() { return layers[0] === "search"; },
      hide: focus => focus && close("search"),
      finder: { clear: () => close("stop") },
    },
    sea: { dismiss: () => close("ship") },
    get sprint() { return layers[0] === "run" && { close: () => close("run") }; },
    trips: { active: false, close: () => close("trips") },
    interruptTour() {},
    steer(mode) { session.navigate(mode); },
    selectVehicle(vehicle) { session.select(vehicle, true); },
  };
  dismissMap(options);
  options.boarding.pending = true;
  dismissMap(options);
  assert.deepEqual(events, []);
  for (const layer of [...layers]) {
    options.trips.active = layer === "trips";
    dismissMap(options);
    assert.equal(events.at(-1), layer);
    assert.equal(session.selected, "bus");
    assert(session.walking);
  }
  dismissMap(options);
  assert(!session.selected);
  assert(session.walking);
  dismissMap(options);
  assert.equal(session.view, "pan");
  for (const view of ["fly", "passenger", "follow"]) {
    if (view === "fly") session.navigate(view);
    session.select({ id: "bus", mode: "bus" }, true);
    if (view !== "fly") assert(session.track(view));
    dismissMap(options);
    assert.equal(session.view, view === "fly" ? "fly" : "pan");
    assert(!session.selected);
  }
});
