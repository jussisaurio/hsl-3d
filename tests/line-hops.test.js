// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { hopCandidate as candidate } from "../domain/ride-candidates.js";
import { lineHops } from "../line-hops.js";

const bus = {
  id: "a",
  mode: "bus",
  line: "67",
  to: "Torpparinmäki",
  x: 20,
  z: 0,
  time: 100,
  speed: 5,
};
const tram = { ...bus, id: "b", mode: "tram", line: "3", x: 90 };
const first = (fleet, filter = "", previous) =>
  candidate(fleet, 100, 0, 0, filter, new Set(), previous);
const next = (fleet, previous) =>
  candidate(fleet, 100, 0, 0, "", new Set(["bus/67"]), previous);
test("map honours the filter, avoids stale, future, parked and underground services", () => {
  assert.equal(first([bus, tram]), tram);
  assert.equal(first([bus, tram], "bus"), bus);
  assert.equal(
    first([
      { ...bus, speed: 0 },
      { ...bus, mode: "metro" },
      { ...bus, time: 101 },
      { ...bus, time: 90 },
      { ...bus, x: 1500 },
    ]),
    undefined,
  );
});
test("stable line while stopped, drops stale reports and forbids repeats", () => {
  const stopped = { ...tram, speed: 0, x: 135 };
  assert.equal(next([bus, stopped]), undefined);
  assert.equal(next([bus, stopped], tram), stopped);
  assert.equal(next([{ ...stopped, x: 170 }], tram), undefined);
  assert.equal(next([{ ...stopped, time: 89 }], tram), undefined);
  assert.equal(next([{ ...bus, id: "other" }]), undefined);
});
test("only completed boarding counts and clearing the camera ends a chain", () => {
  const parts = { b: {}, strong: {}, small: {} };
  const button = { querySelector: (s) => parts[s] };
  let choice;
  const hops = lineHops(
    button,
    { bus: "Bus", tram: "Tram" },
    (v) => (choice = v),
  );
  hops.update([tram], 100, true, 0, 0, "");
  button.onclick();
  assert.equal(choice.service.id, tram.id);
  hops.boarded(tram, true, 100);
  hops.update([bus, tram], 101, true, 0, 0, "", tram);
  assert.equal(button.disabled, true);
  hops.lookedAround();
  assert(button.hidden);
  hops.update([bus, tram], 102, true, 0, 0, "", tram);
  assert(button.hidden);
  hops.update([bus, tram], 105, true, 0, 0, "", tram);
  assert.equal(hops.suggested, bus.id);
  hops.boarded(bus, true, 105);
  hops.update([bus, tram], 106, true, 0, 0, "", bus);
  assert.equal(parts.strong.textContent, "2 lines ridden");
  hops.update([bus, tram], 107, true, 0, 0, "");
  assert.equal(hops.suggested, tram.id);
});
test("only quiet unfiltered home offers a ready replay and a live arrival wins", () => {
  const parts = { b: {}, strong: {}, small: {} };
  const button = { querySelector: (s) => parts[s] };
  let choice,
    ready = false;
  const hops = lineHops(
    button,
    { bus: "Bus" },
    (v) => (choice = v),
    () => ready,
  );
  for (let t = 0; t < 25; t++) {
    if (t === 6) ready = true;
    hops.update(
      [],
      t,
      true,
      t < 12 && ready ? 186 : 185,
      515,
      t >= 12 && t < 20 ? "bus" : "",
    );
    assert.equal(button.hidden, true);
  }
  hops.update([], 25, true, 185, 515, "");
  assert.equal(parts.strong.textContent, "Replay tram 7");
  button.onclick();
  assert.equal(choice.replay, true);
  button.onpointerdown();
  hops.update([{ ...bus, time: 26 }], 26, true, 185, 515, "");
  button.onclick({ detail: 1 });
  assert.equal(choice.replay, true);
  button.onpointerdown();
  button.onclick({ detail: 1 });
  assert.equal(choice.service.id, bus.id);
  for (let t = 27; t < 34; t++) hops.update([], t, false, 185, 515, "");
  assert.equal(button.hidden, true);
});

test("a pointer press cannot change service or switch between replay and live", () => {
  for (const [change, online] of [
    [{ mode: "tram" }, true],
    [{ id: "different" }, true],
    [{ to: "other end" }, true],
    [{ line: "68" }, true],
    [{}, false],
  ]) {
    const button = { querySelector: () => ({}) };
    const choices = [];
    const hops = lineHops(button, { bus: "Bus", tram: "Tram" }, (offer) =>
      choices.push(offer),
    );
    const pose = { ...bus };
    hops.update([pose], 100, true, 0, 0, "");
    button.onpointerdown();
    Object.assign(pose, change);
    hops.update([pose], 101, online, 0, 0, "");
    button.onclick({ detail: 1 });
    assert.equal(choices.length, 0);
    button.onpointerdown();
    pose.x++;
    hops.update([pose], 102, online, 0, 0, "");
    button.onclick({ detail: 1 });
    assert.equal(choices.length, 1);
    assert.equal(choices[0].online, online);
    assert.equal(choices[0].service.mode, pose.mode);
    const line = pose.line;
    pose.line = "changed";
    assert.equal(choices[0].service.line, line);
  }
});

test("the pressed button says that its ride is on the way until it is settled", () => {
  const parts = { b: {}, strong: {}, small: {} }, marks = {};
  const button = {
    querySelector: (s) => parts[s],
    setAttribute: (name, value) => (marks[name] = value),
    removeAttribute: (name) => delete marks[name],
  };
  const hops = lineHops(button, { tram: "Tram" }, () => {});
  hops.update([tram], 100, true, 0, 0, "");
  // A ride started elsewhere does not borrow the button.
  assert.equal(hops.waiting(bus, "Bus 67"), undefined);
  const settle = hops.waiting(tram, "Tram 3");
  assert.equal(parts.strong.textContent, "Tram 3 is on its way");
  assert.equal(marks["aria-busy"], "true");
  hops.update([tram], 101, true, 0, 0, "", undefined, true);
  assert.equal(button.hidden, false);
  assert.equal(button.disabled, true);
  settle();
  assert.deepEqual(marks, {});
  hops.update([tram], 102, true, 0, 0, "");
  assert.equal(parts.strong.textContent, "Ride this tram");
  assert.equal(button.disabled, false);
});
