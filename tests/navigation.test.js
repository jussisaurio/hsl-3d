// One of the quick checks: npm run test:contracts
import assert from "node:assert/strict";
import { test } from "node:test";
import { createNavigation } from "../application/navigation.js";

test("cancel immediately releases busy state and ignores late success and failure", async () => {
  for (const fail of [false, true]) {
    const nav = createNavigation();
    const pending = Promise.withResolvers();
    const attrs = new Map();
    const button = { setAttribute: attrs.set.bind(attrs), removeAttribute: attrs.delete.bind(attrs) };
    const seen = [];
    const result = nav.open(() => pending.promise, value => seen.push(value), err => seen.push(err), button);
    assert.equal(attrs.get("aria-busy"), "true");
    assert(nav.pending);
    nav.cancel();
    assert(!nav.pending);
    assert.equal(attrs.size, 0);
    await result;
    if (fail) pending.reject(Error("offline"));
    else pending.resolve("dialog");
    await Promise.resolve();
    assert.deepEqual(seen, []);
  }
});

test("older completion cannot clear a newer request on the same button", async () => {
  const nav = createNavigation();
  const attrs = new Map();
  const button = { setAttribute: attrs.set.bind(attrs), removeAttribute: attrs.delete.bind(attrs) };
  const seen = [];
  const request = data => nav.open(() => data, value => seen.push(value), assert.fail, button);
  const old = request("old");
  const pending = Promise.withResolvers();
  const next = request(pending.promise);
  await old;
  assert.equal(attrs.get("aria-busy"), "true");
  pending.resolve("new");
  assert(nav.pending);
  await next;
  assert(!nav.pending);
  assert.equal(attrs.size, 0);
  assert.deepEqual(seen, ["new"]);
});

test("current failure is visible and retry succeeds", async () => {
  const nav = createNavigation();
  const seen = [];
  await nav.open(() => { throw Error("offline"); }, assert.fail, e => seen.push(e.message));
  await nav.open(() => "ready", value => seen.push(value), assert.fail);
  assert.deepEqual(seen, ["offline", "ready"]);
});

import { createRideEntry } from "../application/ride-entry.js";
const tram = { mode: "tram", id: "1", line: "7", to: "Town" };
const recording = { online: false, vehicles: [tram] };

test("a ride link restores its panel once and only on the linked service", () => {
  for (const available of [true, false]) {
    const nav = createNavigation();
    const entry = createRideEntry(nav, assert.fail, { view: "seat", update: "token" });
    assert.equal(entry.source(0, {}, {}), false);
    assert.equal(entry.resolve(recording), undefined);
    entry.loaded(available ? tram : { ...tram, to: "Depot" });
    const result = entry.resolve(recording);
    assert.equal(result.vehicle, available ? tram : undefined);
    assert.equal(result.view, available ? "operator" : undefined);
    assert.equal(result.update, "token");
    assert.equal(entry.resolve(recording), undefined);
    assert(!entry.pending);
  }
});

test("a crossing opens on the recorded hull and allows a changed destination", () => {
  const entry = createRideEntry(createNavigation(), assert.fail, { crossing: true });
  const vessel = { mode: "ferry", id: "ship", line: "19", to: "Island" };
  entry.loaded({ id: vessel.id, mode: vessel.mode });
  const result = entry.resolve({ online: false, vehicles: [tram, vessel] });
  assert.equal(result.vehicle, vessel);
  assert.equal(result.view, "chase");
});

test("new navigation cancels a late link and an unconsumed replay press", () => {
  const nav = createNavigation();
  const entry = createRideEntry(nav, assert.fail, { view: "seat" });
  nav.cancel();
  entry.loaded(tram);
  assert.equal(entry.resolve(recording), undefined);
  entry.introduce();
  nav.cancel();
  assert.equal(entry.source(1, {}, {}), undefined);
  assert.equal(entry.resolve(recording), undefined);
  assert(!entry.pending);
});

test("a replay press cannot steal a boarding, choose a live namesake or outlive a new action", () => {
  const nav = createNavigation();
  const entry = createRideEntry(nav, () => tram);
  entry.introduce();
  assert.equal(entry.source(1, {}, { online: true, pending: true }), true);
  assert.equal(entry.resolve(recording), undefined);
  entry.introduce();
  assert.equal(entry.source(2, {}, {}), false);
  assert.equal(entry.resolve({ ...recording, online: true }), undefined);
  entry.introduce();
  assert.equal(entry.source(3, {}, {}), false);
  nav.cancel();
  assert.equal(entry.resolve(recording), undefined);
  entry.introduce();
  assert.equal(entry.source(4, {}, {}), false);
  assert.deepEqual(entry.resolve(recording), { kind: "intro", vehicle: tram });
});
