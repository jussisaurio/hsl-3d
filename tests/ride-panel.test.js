// One of the quick checks: npm run test:contracts
import { test } from "node:test";
import assert from "node:assert/strict";
import { RidePanel } from "../application/ride-panel.js";
import { Session } from "../application/session.js";

const bus = { id: "coach", mode: "bus", line: "67", time: 10 };

test("a missing observation does not reopen the rider's controls", () => {
  const panel = new RidePanel(false);
  const session = new Session();
  session.select(bus, true);
  session.track("operator");
  panel.sync(session);
  assert.ok(panel.toggleFold());
  const feed = { online: true, connected: true, time: 12, vehicles: [] };
  session.sample(feed, 0);
  assert.ok(session.held);
  panel.sync(session);
  assert.equal(panel.layout, "mini");
  session.sample({ ...feed, vehicles: [{ ...bus }] }, 1000);
  assert.ok(!session.held);
  session.track("passenger");
  panel.sync(session);
  assert.equal(panel.layout, "mini");
  session.select(bus, true);
  session.track("passenger");
  panel.sync(session);
  assert.equal(panel.layout, "full");
  assert.equal(panel.hide(), false);
});

test("mobile inspection, ride and return have distinct layouts", () => {
  const panel = new RidePanel(true);
  const session = new Session();
  session.select(bus, true);
  panel.sync(session);
  assert.equal(panel.layout, "strip");
  panel.toggleDetails();
  assert.equal(panel.layout, "full");
  session.track("passenger");
  panel.sync(session);
  assert.equal(panel.layout, "pocket");
  panel.toggleFold();
  assert.equal(panel.layout, "full");
  session.track("operator");
  panel.sync(session);
  assert.equal(panel.layout, "full");
  panel.toggleFold();
  assert.equal(panel.layout, "mini");
  assert.ok(panel.hide());
  assert.equal(panel.layout, "pocket");
  session.track("follow");
  panel.sync(session);
  assert.equal(panel.layout, "strip");
  assert.equal(panel.hide(), false);
  assert.equal(panel.toggleFold(), false);
  session.select(null);
  panel.sync(session);
  assert.equal(panel.layout, "full");
});

test("a ferry deck has stops but no cabin fold button, pass expires on leaving", () => {
  const session = new Session();
  const panel = new RidePanel(false);
  session.select({ id: "boat", mode: "ferry" }, true);
  session.track("passenger");
  panel.sync(session, { pass: true });
  assert.equal(panel.layout, "pocket");
  panel.open();
  panel.toggleFold();
  assert.equal(panel.layout, "mini");
  session.track("alongside");
  panel.sync(session);
  assert.ok(session.stopRide);
  assert.equal(panel.layout, "full");
  assert.equal(panel.toggleFold(), false);
  assert.ok(panel.hide());
  session.track("follow");
  panel.sync(session);
  session.track("passenger");
  panel.sync(session);
  assert.equal(panel.canHide, false);
  assert.equal(panel.layout, "full");
});
