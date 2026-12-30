import test from "node:test";
import assert from "node:assert/strict";
import { loadCrowd, sampleCrowd, walkers } from "../street-crowd.js";

// One copy of the module, so the story runs in order.
test("tiles keep their walking lanes until the people arrive", async () => {
  const tiles = ["a", "b", "c", "d"].map((key) => ({ key }));
  const placed = new Map();
  const crowd = {
    walkers: (entry, lanes) => { lanes ? placed.set(entry, lanes) : placed.delete(entry); },
    sampleCrowd: () => "people",
  };
  const far = { x: 1, z: 2, range: 1370 };
  for (const entry of tiles) walkers(entry, "lanes " + entry.key);
  walkers(tiles[1]);
  const empty = sampleCrowd(far, 5, {});
  assert.deepEqual({ ...empty, nearbySidewalks: [...empty.nearbySidewalks()] },
    { ...far, radius: 0, time: 5, actors: [], nearbySidewalks: [] });

  await assert.rejects(loadCrowd(() => Promise.reject(Error("offline"))), /offline/);
  // The second tile was gone before the code came, and one more joins the others.
  const next = { key: "e" };
  const arrives = loadCrowd(() => Promise.resolve(crowd));
  walkers(next, "lanes e");
  assert.equal(await arrives, crowd);
  assert.deepEqual([...placed.keys()].map(({ key }) => key), ["a", "c", "d", "e"]);
  assert.equal(placed.get(next), "lanes e");

  assert.equal(sampleCrowd(far, 5, {}), "people");
  walkers(tiles[2]);
  assert.equal(placed.has(tiles[2]), false);
});

test("loading the street company ahead creates nothing until the first local sample", async () => {
  const { prepareCompany, sampleCrowd } = await import("../street-population.js");
  const code = prepareCompany();
  assert.equal(prepareCompany(), code);
  await code;
  const platform = { vehicles: [] };
  sampleCrowd({ x: 0, z: 0, range: 1200 }, 1, platform, 1, true);
  await Promise.resolve();
  assert.equal(platform.company, undefined);
  sampleCrowd({ x: 0, z: 0, range: 477 }, 2, platform, 1, true);
  await Promise.resolve();
  assert.equal(typeof platform.company.collect, "function");
});
