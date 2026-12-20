import { decodeStops } from "../street-stop-codec.js";
import test from "node:test";
import assert from "node:assert/strict";
import { streetTarget, bearing } from "../walk-guide.js";
import { lineHops } from "../line-hops.js";

const poles = decodeStops([
  [25, 5, 0, 0, "H1", "Square", "67 78"],
  [15, 5, 0, 1, "H2", "Corner", "3"],
]);
const bus = {
  id: "a",
  x: 25,
  z: 5,
  mode: "bus",
  line: "67",
  speed: 0,
  time: 100,
};
const next = { ...bus, id: "b", line: "78", x: 35 };
const pick = (fleet, filter = "", previous, lastExit) =>
  streetTarget(fleet, 100, 0, 0, poles, filter, previous, lastExit);
test("only recent stationary services at a matching street pole get a bearing", () => {
  assert.equal(pick([bus]).id, "a");
  for (const change of [
    { speed: 0.5 },
    { time: 89 },
    { time: 101 },
    { speed: null },
    { mode: "train" },
    { line: "7" },
    { x: 70 },
  ]) {
    assert.equal(pick([{ ...bus, ...change }]).row.code, "H2");
  }
  assert.equal(pick([bus], "tram").row.code, "H2");
  assert.equal(pick([], "bus").row.code, "H1");
  assert.equal(pick([bus], "train"), undefined);
  assert.equal(streetTarget([], 100, 300, 0, poles), undefined);
});
test("prioritise an open door, hold a near tie, avoid following the bus we left", () => {
  assert.equal(pick([bus, { ...next, doors: 1 }]).id, "b");
  assert.equal(pick([bus, { ...next, x: 29 }], "", next).id, "b");
  assert.equal(pick([bus, next], "", bus, "a").id, "b");
});
test("forward is -Z and positive yaw looks left, including through a full turn", () => {
  for (const angle of [0, 0.5, -2, 7, 17]) {
    const dx = Math.cos(angle),
      dz = Math.sin(angle);
    const yaw = angle * 3;
    assert.ok(Math.abs(bearing(dx, dz, yaw - bearing(dx, dz, yaw))) < 1e-10);
  }
  assert.equal(bearing(1, 0, 0), Math.PI / 2);
  assert.equal(bearing(0, -1, 0), 0);
});
test("a transfer on foot keeps distinct lines, but leaving Walk or changing timelines ends the journey", () => {
  const parts = { b: {}, small: {}, strong: {} };
  const button = { querySelector: (s) => parts[s] };
  const hops = lineHops(button, { bus: "Bus" }, () => {});
  hops.boarded(bus, true, 100);
  hops.update([], 101, true, 0, 0, "", null, true, bus.id);
  assert.equal(hops.continuing(bus.id, true), true);
  assert.equal(button.hidden, true);
  hops.boarded(next, true, 102, true);
  hops.update([next], 103, true, 0, 0, "", next, false);
  assert.equal(parts.strong.textContent, "2 lines ridden");
  assert.match(parts.small.textContent, /legs/);
  hops.update([], 104, false, 0, 0, "", null, true, next.id);
  assert.equal(hops.continuing(next.id, true), false);
  hops.boarded(next, false, 105);
  hops.update([], 106, false, 0, 0, "", null, false);
  assert.equal(hops.continuing(next.id, false), false);
});
test("visible poles beat hidden vehicles but a distant pole does not replace a nearby one", () => {
  const visible = streetTarget(
    [bus],
    100,
    0,
    0,
    poles,
    "",
    null,
    null,
    (x) => x === 25,
  );
  assert.equal(visible.id, undefined);
  assert.equal(visible.row.code, "H2");
  const other = streetTarget(
    [],
    100,
    0,
    0,
    poles,
    "",
    null,
    null,
    (x) => x === 15,
  );
  assert.equal(other.row.code, "H1");
  const hidden = streetTarget(
    [],
    100,
    0,
    0,
    [{...poles[0],x:100}, poles[1]],
    "",
    null,
    null,
    (x) => x === 15,
  );
  assert.equal(hidden.row.code, "H2");
  assert.equal(hidden.obscured, true);
});
