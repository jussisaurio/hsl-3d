import test from "node:test";
import assert from "node:assert/strict";
import { movementFeatures } from "../application/movement-features.js";

function scene(touch = true) {
  const events = [];
  const gate = Promise.withResolvers();
  let active = 0,
    loads = 0;
  const movement = movementFeatures({
    touch,
    loadHud: async () => {
      loads++;
      await gate.promise;
      return {
        trailScene: () => events.push("hud"),
        close: () => events.push("hide"),
      };
    },
    loadStick: async () => {
      await gate.promise;
      return {
        stick: {
          show: (show) => events.push(show ? "stick" : "off"),
          reset: () => events.push("reset"),
        },
      };
    },
    loadBoards: async () => {
      await gate.promise;
      return {
        walkBoards: () => {
          active++;
          events.push("read");
          return () => {
            active--;
            events.push("stop");
          };
        },
      };
    },
    failed: (feature) => events.push("failed " + feature),
  });
  return {
    events,
    gate,
    movement,
    get active() {
      return active;
    },
    get loads() {
      return loads;
    },
  };
}

test("late imports are inactive after exiting Walk and reattach synchronously on return", async () => {
  const f = scene();
  const first = f.movement.setMode("walk");
  f.movement.setMode("pan");
  f.gate.resolve();
  await first;
  assert.deepEqual(f.events, []);
  assert(!f.movement.hud && !f.movement.stick);
  f.movement.setMode("walk");
  assert(f.movement.hud && f.movement.stick);
  assert.equal(f.active, 1);
  f.movement.setMode("fly");
  assert(!f.movement.hud && f.movement.stick);
  assert.equal(f.active, 0);
  assert.deepEqual(f.events, ["read", "hud", "stick", "reset", "stop", "hide"]);
  f.movement.setMode("pan");
  assert.equal(f.events.at(-1), "off");
});
test("rapid Walk re-entry and tab suspension leave exactly one active board reader", async () => {
  const f = scene(false);
  f.movement.setMode("walk");
  f.movement.setMode("fly");
  const latest = f.movement.setMode("walk");
  f.movement.suspend(true);
  f.gate.resolve();
  await latest;
  assert.deepEqual(f.events, ["hud"]);
  assert.equal(f.loads, 1);
  f.movement.suspend(false);
  f.movement.suspend(false);
  assert.equal(f.active, 1);
  f.movement.suspend(true);
  f.movement.setMode("pan");
  f.movement.suspend(false);
  assert.equal(f.active, 0);
  assert.deepEqual(f.events, ["hud", "read", "stop", "hide"]);
});
test("a failed import only reports for current controls and can be retried", async () => {
  const f = scene();
  const first = f.movement.setMode("walk");
  f.movement.setMode("fly");
  f.gate.reject(Error("offline"));
  await first;
  assert.deepEqual(f.events, ["failed stick"]);
  f.movement.setMode("pan");
  await f.movement.setMode("walk");
  assert.equal(f.loads, 2);
  assert.equal(f.events.filter((x) => x === "failed hud").length, 1);
});
