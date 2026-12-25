// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { exitOffer, resolveExit } from "../application/alighting.js";
import { ridePanelResource } from "../application/mode-resource.js";
import { bindOffer } from "../presentation/offer-button.js";

function fixture() {
  const snapshot = {
    ride: {},
    online: true,
    v: { id: "boat", mode: "ferry", line: "19", to: "Kauppatori" },
  };
  const point = {
    station: "route:931,785",
    stop: "Kauppatori",
    x: 1,
    z: 2,
    onward: { row: { code: "H0431" }, mode: "tram", line: "2" },
  };
  const offer = exitOffer(snapshot, point);
  const resolve = (connect = false) =>
    resolveExit(offer, exitOffer(snapshot, point), point, connect);
  return { snapshot, point, offer, resolve };
}

test("a press is bound to the ride, source, service and physical stop", () => {
  for (const change of [
    ({ snapshot }) => (snapshot.ride = {}),
    ({ snapshot }) => (snapshot.online = false),
    ({ snapshot }) => (snapshot.v.to = "Suomenlinna"),
    ({ snapshot }) => (snapshot.v.id = "sister ship"),
    ({ point }) => (point.station = "route:930,785"),
    ({ point }) => (point.stop = "Other stop"),
  ]) {
    const f = fixture();
    change(f);
    assert.equal(f.resolve(), undefined);
    assert.equal(f.resolve(true), undefined);
  }
  const { offer } = fixture();
  assert.equal(resolveExit(offer, undefined, undefined, false), undefined);
});
test("use current safe ground and the current matching transfer row", () => {
  const { point, resolve } = fixture();
  point.x = 7;
  point.onward.row = { code: "H0431" };
  assert.equal(resolve().x, 7);
  assert.equal(resolve().onward, undefined);
  assert.equal(resolve(true).onward.row, point.onward.row);
  for (const key of ["mode", "line", "row"]) {
    const f = fixture();
    if (key === "row") f.point.onward.row.code = "H0432";
    else f.point.onward[key] = "other";
    assert.equal(f.resolve(true), undefined);
    assert(f.resolve());
  }
});
test("button retains the displayed offer through pointer release and accepts fresh keyboard clicks", () => {
  const button = {},
    actions = [];
  let offer;
  bindOffer(
    button,
    () => offer,
    (pressed) => actions.push(pressed),
  );
  button.onpointerdown();
  offer = "first";
  button.onclick({ detail: 1 });
  assert.deepEqual(actions, []);
  button.onpointerdown();
  offer = "next";
  button.onclick({ detail: 1 });
  button.onpointerdown();
  button.onpointercancel();
  offer = "keyboard";
  button.onclick({ detail: 0 });
  assert.deepEqual(actions, ["first", "keyboard"]);
});

function controls() {
  let loads = 0,
    ride;
  const gate = Promise.withResolvers(),
    events = [];
  const slot = ridePanelResource({
    load: () => (++loads === 1 ? gate.promise : Promise.resolve("module")),
    install: () => {
      events.push("install");
      return {};
    },
    refresh: () => events.push(ride),
    clear: () => events.push("clear"),
    failed: () => events.push("failed"),
  });
  return {
    gate,
    events,
    slot,
    sync(next) {
      ride = next;
      return slot.sync(next);
    },
  };
}
test("a delayed ride panel cannot mount after leaving and may reuse the loaded code", async () => {
  const { gate, events, slot, sync } = controls();
  const ready = sync("a");
  sync(undefined);
  gate.resolve("module");
  await ready;
  assert.deepEqual(events, []);
  assert.equal(slot.active, undefined);
  sync("b");
  assert(slot.active);
  sync("c");
  sync(undefined);
  assert.deepEqual(events, ["install", "b", "clear", "c", "clear"]);
});
test("only the latest ride activates when the import completes", async () => {
  const { gate, events, sync } = controls();
  const ready = sync("a");
  sync("b");
  gate.resolve("module");
  await ready;
  assert.deepEqual(events, ["install", "b"]);
});
test("failed notice imports retry on the next ride without polling every frame", async () => {
  const { gate, events, sync } = controls();
  const ready = sync("a");
  gate.reject(new Error("offline"));
  await ready;
  await sync("a");
  await sync("b");
  assert.deepEqual(events, ["failed", "install", "b"]);
});
