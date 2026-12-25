import test from "node:test";
import assert from "node:assert/strict";
import { Session } from "../application/session.js";
import { rideActions, rideView } from "../application/ride-view.js";
import { supportsRide, hasBody } from "../domain/fleet-assets.js";
import { metro } from "../domain/metro.js";
import { train } from "../domain/train.js";
import { buildMetro } from "../metro-model.js";

test("a metro offers its seat wherever its rails are laid", () => {
  const v = { id: "50-1", mode: "metro", line: "M1", x: 3000, z: -1300, angle: 90 };
  const session = new Session();
  session.select(v, false);
  for (const [surfaced, x] of [[undefined, 6000], [false, 3000]]) {
    Object.assign(v, { surfaced, x });
    assert(!session.canTrack("passenger") && !session.canTrack("cab"));
    assert(session.canTrack("follow"));
    assert.equal(rideActions(session).seat, undefined);
  }
  // Before the line has loaded, the place decides.
  Object.assign(v, { surfaced: undefined, x: 231, z: 434 });
  assert(session.canTrack("passenger"));
  v.surfaced = true;
  assert.equal(rideActions(session).seat.target, "passenger");
  assert(session.track("passenger") && session.inside);
  assert.equal(rideActions(session).operator, undefined);
  // Beyond the end of the rails only the way out remains.
  v.surfaced = false;
  assert(!session.canTrack("passenger") && session.track("follow"));
});

test("lists and random rides still follow a metro, because most run underground", () => {
  assert(!supportsRide("metro") && !hasBody("metro"));
  assert(rideView("metro", "passenger").mount.interior);
});

test("the cabin has the doors, windows and joints of the body around it", () => {
  assert.equal(metro.length, train.length);
  assert.deepEqual(metro.rail, train.rail);
  for (const car of metro.cars) {
    assert.equal(car.doors.length, 3);
    for (const { z } of car.rows) for (const door of car.doors) assert(z < door.lo - 0.5 || z > door.hi + 0.5);
  }
  const { body, glass } = buildMetro(true, true);
  for (const g of [body, glass]) assert(g.attributes.position.array.every(Number.isFinite));
  assert(body.attributes.position.count / 3 < 50000);
});
