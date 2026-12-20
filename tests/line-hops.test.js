import test from "node:test";
import assert from "node:assert/strict";
import { candidate, lineHops } from "../line-hops.js";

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
  assert.equal(choice.id, tram.id);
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
  assert.equal(choice.id, bus.id);
  for (let t = 27; t < 34; t++) hops.update([], t, false, 185, 515, "");
  assert.equal(button.hidden, true);
});
