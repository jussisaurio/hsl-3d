// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { installMapActivity } from "../presentation/map-activity.js";

function fixture() {
  const host = new EventTarget();
  const calls = [];
  const actions = Object.fromEntries(
    [
      "wake",
      "cancelNavigation",
      "cancelBoarding",
      "interruptTour",
      "closeTrips",
      "resetCameraInput",
    ].map((name) => [name, () => calls.push(name)]),
  );
  function send(name, selector, buttons) {
    host.closest = (list) => list.split(",").includes(selector);
    host.dispatchEvent(Object.assign(new Event(name), { buttons }));
    return calls.splice(0);
  }
  return { send, mount: () => installMapActivity(host, actions) };
}

test("manual input supersedes a pending view and lighting preserves the flyover", () => {
  const { send, mount } = fixture();
  const dispose = mount();
  for (const name of ["pointerdown", "wheel", "gesturestart"]) {
    assert.deepEqual(send(name), [
      "wake",
      "cancelNavigation",
      "cancelBoarding",
      "interruptTour",
    ]);
  }
  assert.deepEqual(send("pointerdown", "#lighting"), [
    "wake",
    "cancelNavigation",
  ]);
  assert.deepEqual(send("click", "#flyover"), ["wake", "closeTrips"]);
  assert.deepEqual(send("click", "#search"), [
    "wake",
    "cancelBoarding",
    "interruptTour",
    "closeTrips",
  ]);
  assert.deepEqual(send("keydown"), ["wake"]);
  dispose();
});

test("reinstalling releases old listeners and only a pressed pointer wakes on motion", () => {
  const { send, mount } = fixture();
  const dispose = mount();
  assert.deepEqual(send("pointermove", null, 0), []);
  assert.deepEqual(send("pointermove", null, 1), ["wake"]);
  dispose();
  dispose();
  for (const name of [
    "click",
    "keydown",
    "pointerdown",
    "pointermove",
    "wheel",
    "gesturestart",
    "blur",
    "resize",
  ])
    assert.deepEqual(send(name, "#home", 1), []);
  const release = mount();
  assert.deepEqual(send("blur"), ["resetCameraInput"]);
  assert.deepEqual(send("resize"), ["wake"]);
  release();
});
