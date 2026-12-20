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
