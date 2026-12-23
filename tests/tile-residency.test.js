import { test } from "node:test";
import assert from "node:assert/strict";
import { createTileResidency } from "../infrastructure/tile-residency.js";

const stages = ["lamps", "walkers", "rails", "signals", "landmarks", "scene"];
const packet = { lamps: [], walks: [], rails: [], poles: {}, horizon: true, parts: [{}], landmarks: [] };
const tile = () => ({ key: "block", group: {}, ground: { material: { uniforms: { aerial: {} } } } });

function fixture(fail, failRemoval) {
  const pending = new Set(), released = [];
  function register(name, add) {
    if (add) {
      assert(!pending.has(name));
      pending.add(name);
      if (name === fail) throw Error(name);
    } else {
      assert(pending.delete(name));
      released.push(name);
      if (name === failRemoval) throw Error(name);
    }
  }
  const registry = createTileResidency({
    layer: { add: () => register("scene", true), remove: () => register("scene", false) },
    setLamps: (key, x, y, data) => register("lamps", data),
    walkers: (entry, data) => register("walkers", data),
    tramTile: (entry, data) => register("rails", data),
    signalTile: (entry, data) => register("signals", data),
    landmarkPhoto: aerial => register("landmarks", aerial),
    dispose: () => released.push("resources"),
  });
  return { ...registry, pending, released };
}

for (const stage of stages) test("rollback after " + stage + " mutates then throws", () => {
  const registry = fixture(stage);
  assert.throws(() => registry.publish(tile(), packet), { message: stage });
  assert.equal(registry.active.size, 0);
  assert.equal(registry.pending.size, 0);
  assert.deepEqual(registry.released, stages.slice(0, stages.indexOf(stage) + 1).reverse());
});

test("eviction is idempotent and a stale eviction cannot remove a new generation", () => {
  const r = fixture(), old = tile(), next = tile();
  r.publish(old, packet);
  assert.throws(() => r.publish(next, packet), /Duplicate/);
  r.evict(old);
  r.publish(next, { ...packet, landmarks: null, poles: null });
  r.evict(old);
  assert.equal(r.active.get(next.key), next);
  assert.deepEqual(r.released, [...stages.toReversed(), "resources"]);
  r.evict(next);
  assert.equal(r.pending.size, 0);
  assert.deepEqual(r.released.slice(-5), ["scene", "rails", "walkers", "lamps", "resources"]);
});

test("one broken removal cannot prevent remaining detachments and disposal", () => {
  const r = fixture(null, "rails"), entry = tile();
  r.publish(entry, packet);
  assert.throws(() => r.evict(entry), AggregateError);
  assert.deepEqual(r.released, [...stages.toReversed(), "resources"]);
  assert.equal(r.active.size, 0);
});
