import test from "node:test";
import assert from "node:assert/strict";
import { Session } from "../application/session.js";
import { activeMount } from "../application/ride-view.js";
import { cabinRange } from "../domain/fleet-detail.js";

function ride(mode, view) {
  const s = new Session();
  s.select({ mode, id: "vehicle" }, true);
  assert(s.track(view));
  return s;
}
test("a requested seat survives an unavailable interior and keeps its native exterior fallback", () => {
  for (const [mode, passenger, operator, outside] of [
    ["bus", "passenger", "driver", "windscreen"],
    ["tram", "passenger", "driver", "windscreen"],
    ["train", "seat", "driver", "roof"],
    ["ferry", "bench", "bridge", "deck"],
  ]) {
    for (const seat of ["passenger", "operator"]) {
      const s = ride(mode, seat);
      const request = s.request;
      assert(s.inside && s.stopRide);
      const expected = seat === "passenger" ? passenger : operator;
      assert.equal(activeMount(request, cabinRange, true).view, outside);
      assert.equal(
        activeMount(request, 5, false).view,
        mode === "ferry" ? expected : outside,
      );
      assert.equal(activeMount(request, 5, true).view, expected);
      assert.equal(s.view, seat);
    }
  }
});
test("outside cab, train window and ferry deck differ in exit and radio eligibility", () => {
  const coach = ride("bus", "cab"),
    rail = ride("train", "cab"),
    deck = ride("ferry", "alongside");
  assert(coach.request.radio && !coach.stopRide && !coach.inside);
  assert(rail.stopRide && rail.inside && !rail.request.radio);
  assert(deck.stopRide && !deck.inside);
  assert(!deck.canTrack("cab"));
  assert(!rail.canTrack("toString"));
  assert(!rail.canTrack("__proto__"));
  assert(!ride("metro", "follow").canTrack("operator"));
});

import { postcardRequest, postcardState } from "../application/ride-view.js";
import { rideCut, rideBearing, mountView } from "../ride-framing.js";
import { dimensions } from "../vehicle-model.js";
import { train } from "../domain/train.js";

test("the shutter cannot follow a fleet ID across a seat change, missing report or reboarding", () => {
  const s = ride("bus", "passenger");
  const frame = (frame) => ({
    frame,
    request: s.request,
    ride: s.stopRide,
    v: s.observed,
  });
  const ticket = postcardRequest(frame(1));
  assert.equal(postcardState(ticket, frame(1)), "wait");
  assert.equal(postcardState(ticket, frame(2)), "capture");
  assert.equal(postcardState(ticket, { ...frame(2), v: undefined }), "cancel");
  s.track("operator");
  assert.equal(postcardState(ticket, frame(2)), "cancel");
  s.select(s.observed, true);
  s.track("passenger");
  assert.equal(postcardState(ticket, frame(2)), "cancel");
  s.track("chase");
  assert.equal(postcardRequest(frame(2)), undefined);
});

test("every supported camera cut resolves a finite frame on both sides of the detail boundary", () => {
  for (const mode of ["bus", "tram", "train", "ferry"]) {
    for (const view of [
      "chase",
      "alongside",
      "railSide",
      "front",
      "cab",
      "passenger",
      "operator",
    ]) {
      const session = ride(mode, "follow");
      if (!session.track(view)) continue;
      const v = { mode, x: 0, z: 0, angle: 73, id: "test", speed: 0 };
      for (const [w, h] of [
        [390, 844],
        [1400, 900],
      ]) {
        const request = session.request;
        const cut = rideCut(request, v, w, h, dimensions(mode)[0], 0);
        assert(Object.values(cut).every(Number.isFinite));
        if (mode === "train" && view === "chase")
          assert.equal(cut.targetDist + train.chaseZ, train.length / 2 + 22);
        for (const ready of [true, false]) {
          const mount = activeMount(request, cut.targetDist, ready);
          const camera = mountView(mount, v, () => 0, w < h, 0, 0);
          if (!mount) {
            assert.equal(camera, null);
            continue;
          }
          assert(
            [
              camera.pitch,
              camera.yaw,
              camera.distance,
              camera.aim.x,
              camera.aim.y,
              camera.aim.z,
            ].every(Number.isFinite),
            mode + " " + view,
          );
        }
      }
    }
  }
});
test("chase bearing turns by the short arc and caps long background gaps", () => {
  const yaw = Math.PI - 0.01;
  const next = rideBearing(
    "front",
    { mode: "bus", angle: 0 },
    yaw,
    12,
    390,
    300,
    () => [],
    () => 0,
  );
  assert(next > yaw && next - yaw <= 0.17);
});
