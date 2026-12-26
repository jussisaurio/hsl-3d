// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { Session } from "../application/session.js";
import {
  activeMount,
  initialRideView,
  rideActions,
  postcardRequest,
  postcardState,
} from "../application/ride-view.js";
import { cabinRange } from "../domain/fleet-detail.js";
import { seats } from "../domain/metro-stretch.js";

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

import { vehicleProfiles } from "../domain/fleet-assets.js";
import {
  rideCut,
  rideBearing,
  rideAnchor,
  rideAimHeight,
  rideAim,
  mountView,
} from "../ride-framing.js";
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
      assert.equal(initialRideView(mode, view), view);
      const v = { mode, x: 0, z: 0, angle: 73, id: "test", speed: 0 };
      for (const [w, h] of [
        [390, 844],
        [1400, 900],
      ]) {
        const request = session.request;
        const cut = rideCut(request, v, w, h, 0);
        assert(Object.values(cut).every(Number.isFinite));
        const anchor = rideAnchor(request, v);
        const aim = rideAim(request.bearing, v, cut.yaw, cut.targetDist, w / h);
        assert(
          [anchor.x, anchor.z, aim, rideAimHeight(request, v, 0)].every(
            Number.isFinite,
          ),
        );
        if (mode === "train" && view === "chase") {
          const yaw = (-v.angle * Math.PI) / 180;
          assert.equal(anchor.x, Math.sin(yaw) * train.chaseZ);
          assert.equal(anchor.z, Math.cos(yaw) * train.chaseZ);
        } else assert.equal(anchor, v);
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

test("every advertised toggle enters its view and returns to a following orbit", () => {
  for (const mode of Object.keys(vehicleProfiles)) {
    const s = ride(mode, "follow");
    const options = rideActions(s);
    assert.equal(seats({ mode }), !!options.seat);
    assert.equal(rideAimHeight(s.request, s.observed, 9), 9);
    for (const [id, action] of Object.entries(options)) {
      if (!action) continue;
      assert.ok(action.label && action.title);
      assert.equal(action.pressed, false);
      assert.ok(s.track(action.target));
      const active = rideActions(s)[id];
      assert.equal(active.pressed, true);
      assert.equal(active.label, "Orbit");
      assert.equal(active.title, "Return to orbit");
      assert.equal(active.target, "follow");
      assert.ok(s.track(active.target));
    }
  }
});

test("seat selectors are idempotent and only available inside", () => {
  for (const mode of ["bus", "tram", "train", "ferry"]) {
    const s = ride(mode, "passenger");
    assert.equal(rideActions(s).passenger.target, undefined);
    assert.ok(s.track(rideActions(s).operator.target));
    assert.equal(rideActions(s).operator.target, undefined);
    assert.equal(
      rideActions(s).operator.label,
      mode === "ferry" ? "Captain" : "Driver",
    );
    assert.equal(rideActions(s).passenger.target, "passenger");
    assert.ok(s.track(rideActions(s).seat.target));
    assert.equal(rideActions(s).operator, undefined);
    assert.equal(rideActions(s, true).seat.label, "Ride");
  }
});

test("alternate angles share their exterior toggle, invalid links stay supported", () => {
  for (const [mode, angle] of [
    ["tram", "front"],
    ["train", "side"],
  ]) {
    const s = ride(mode, initialRideView(mode, angle));
    assert.equal(rideActions(s).alongside.target, "follow");
  }
  assert.equal(initialRideView("metro", "seat"), "passenger");
  assert.equal(initialRideView("ferry", "toString", true), "chase");
  assert.equal(initialRideView("bus", "__proto__"), "alongside");
  assert.equal(initialRideView("unknown", "operator"), undefined);
  assert.equal(initialRideView("bus", "driver"), "cab");
  assert.equal(initialRideView("train", "window"), "cab");
});

test("Follow fits the vehicle or keeps the map heading for a service without a body", () => {
  for (const [mode, minimum] of [
    ["bus", 53],
    ["tram", 125],
    ["train", 125],
    ["ferry", 125],
    ["metro", 720],
  ]) {
    const session = ride(mode, "follow");
    const yaw = 0.73;
    const vehicle = { mode, angle: mode === "metro" ? undefined : 90 };
    const wide = rideCut(session.request, vehicle, 1600, 800, yaw);
    const narrow = rideCut(session.request, vehicle, 360, 844, yaw);
    assert.equal(wide.targetDist, minimum, mode);
    if (mode === "metro") {
      assert.deepEqual(wide, narrow);
      assert.equal(wide.yaw, yaw);
      assert(wide.el > 1.57);
    } else {
      assert.equal(wide.yaw, -Math.PI / 2 - 2.24);
      assert.equal(wide.el, 0.64);
      assert(narrow.targetDist >= wide.targetDist);
      if (mode === "train") assert(narrow.targetDist > wide.targetDist);
    }
  }
});

test("rain shielding follows the active camera while cabins stream", () => {
  function shield(mode, view, linked) {
    return !!activeMount(ride(mode, view).request, 5, linked)?.sheltered;
  }
  for (const mode of ["bus", "tram"]) {
    assert(shield(mode, "cab", false));
    assert(shield(mode, "passenger", false));
    assert(shield(mode, "operator", true));
    assert(!shield(mode, "chase", true));
  }
  assert(!shield("train", "passenger", false));
  assert(shield("train", "passenger", true));
  assert(!shield("ferry", "passenger", true));
  assert(!shield("ferry", "alongside", true));
});
