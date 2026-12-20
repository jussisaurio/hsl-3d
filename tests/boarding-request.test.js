import { test } from "node:test";
import assert from "node:assert/strict";
import { requestBoarding, resolveBoarding } from "../domain/boarding-request.js";

const pose = { id: "6-1082", line: "67", mode: "bus", to: "Torpparinmäki", x: 1 };

test("a recycled pose cannot redirect a pending board, even on timeout", () => {
  for (const hopping of [false, true, "walk"]) {
    for (const change of [{ id: "other" }, { line: "68" }, { mode: "tram" }, { to: "Rautatientori" }]) {
      const current = { ...pose };
      const request = requestBoarding(current, true, hopping, 100);
      Object.assign(current, change);
      assert.equal(resolveBoarding(request, { online: true, vehicles: [current] }, 2200, assert.fail).state, "cancel");
    }
  }
});

test("cancel on missing report or changed source", () => {
  const request = requestBoarding(pose, false, false, 0);
  for (const sample of [{ online: false, vehicles: [] }, { online: true, vehicles: [pose] }])
    assert.equal(resolveBoarding(request, sample, 100, assert.fail).state, "cancel");
});

test("commit the current sample once ready or the detail wait expires", () => {
  const request = requestBoarding(pose, false, "walk", 500);
  const vehicle = { ...pose, x: 5 };
  const sample = { online: false, vehicles: [vehicle] };
  assert.equal(resolveBoarding(request, sample, 2499, () => false).state, "waiting");
  for (const result of [resolveBoarding(request, sample, 1000, v => v.x === 5),
    resolveBoarding(request, sample, 2500, assert.fail)]) {
    assert.equal(result.state, "commit");
    assert.equal(result.vehicle, vehicle);
    assert.equal(result.hopping, "walk");
  }
});
