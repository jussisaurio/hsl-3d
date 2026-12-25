// One of the quick checks: npm run test:contracts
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
        mountWalkHud() {
          events.push("hud");
          return () => events.push("hide");
        },
      };
    },
    loadStick: async () => {
      await gate.promise;
      return {
        installStick() {
          events.push("stick");
          return {
            dispose: () => events.push("off"),
            reset: () => events.push("reset"),
          };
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

import { installStick } from "../presentation/travel-stick.js";
import { guideStep, travelKeys } from "../application/travel.js";
import { walkingProfile } from "../domain/street.js";
import { stickSurface } from "./travel-stick-fixture.js";

test("a captured stick owns translation, keyboard turning continues and releasing restores held keys", () => {
  const surface = stickSurface();
  const stick = installStick(surface.parent);
  const keys = travelKeys();
  for (const code of ["KeyW", "ShiftLeft", "ArrowLeft"]) keys.press({ code });
  const commands = [];
  let yaw = 0;
  const controls = {
    stick,
    mode: "walk",
    distance: 45,
    turn: (left) => {
      yaw += left;
    },
    move: (right, back) => commands.push([right, back]),
  };
  surface.send("pointerdown", 39, 0);
  keys.step(50, controls);
  assert.deepEqual(commands, [[0, -walkingProfile.runSpeed * 0.05]]);
  assert(yaw > 0);
  surface.send("pointermove", 78, 39);
  surface.send("pointerdown", 0, 0, 2);
  surface.send("pointerup", 0, 0, 2);
  keys.step(500, controls);
  assert.deepEqual(commands[1], [walkingProfile.runSpeed * 0.05, 0]);
  surface.send("pointermove", 39, 39);
  keys.step(50, controls);
  assert.equal(commands.length, 2);
  surface.send("pointercancel", 39, 39);
  keys.step(50, controls);
  assert.deepEqual(commands[2], commands[0]);
  assert.equal(surface.captured.size, 0);
  for (const mode of ["pan", "passenger", "follow"]) {
    controls.mode = mode;
    keys.step(50, controls);
  }
  assert.equal(commands.length, 3);
  stick.dispose();
});

test("analog movement and guidance share physical speeds and clamp delayed frame intervals", () => {
  const surface = stickSurface();
  const stick = installStick(surface.parent);
  const keys = travelKeys();
  const steps = [];
  const move = (r, b) => steps.push(Math.hypot(r, b));
  surface.send("pointerdown", 39, 25);
  keys.step(40, { mode: "walk", stick, move });
  surface.send("pointermove", 39, 0);
  keys.step(1000, { mode: "fly", distance: 100, stick, move });
  keys.step(-10, { mode: "walk", stick, move });
  guideStep(500, 0, () => {}, move);
  guideStep(20, Math.PI, () => {}, move);
  assert.deepEqual(steps, [
    walkingProfile.speed * 0.02,
    15,
    walkingProfile.runSpeed * 0.05,
    0,
  ]);
  stick.dispose();
});

test("touch controls release capture on blur, mode changes, teardown and remount", () => {
  const f = stickSurface();
  for (let i = 0; i < 3; i++) {
    const stick = installStick(f.parent);
    assert.equal(f.children.size, 1);
    for (const stop of [
      () => f.host.dispatchEvent(new Event("blur")),
      stick.reset,
      stick.dispose,
    ]) {
      f.send("pointerdown", 50, 20);
      assert(stick.active && f.captured.has(1));
      stop();
      assert(!stick.active && !f.captured.size);
      assert.equal(stick.right, 0);
      assert.equal(stick.back, 0);
    }
    assert.equal(f.children.size, 0);
  }
});
