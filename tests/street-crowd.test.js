import test from "node:test";
import assert from "node:assert/strict";
import { loadCrowd, prepareWalkers, sampleCrowd, walkers } from "../street-crowd.js";

// One copy of the module, so the story runs in order.
test("tiles keep their walking lanes until the people arrive", async () => {
  const tiles = ["a", "b", "c", "d"].map((key) => ({ key }));
  const placed = new Map(), prepared = [];
  const crowd = {
    prepareWalkers: (entry, lanes) => { prepared.push(entry.key); return { entry, lanes }; },
    walkers: (entry, lanes, people) => { people ? placed.set(entry, people) : placed.delete(entry); return people; },
    sampleCrowd: () => "people",
  };
  const far = { x: 1, z: 2, range: 1370 };
  assert.equal(prepareWalkers(tiles[0], "lanes a"), undefined);
  for (const entry of tiles) walkers(entry, "lanes " + entry.key);
  walkers(tiles[1]);
  const empty = sampleCrowd(far, 5, true, {});
  assert.deepEqual({ ...empty, nearbySidewalks: [...empty.nearbySidewalks()] },
    { ...far, radius: 0, time: 5, actors: [], nearbySidewalks: [] });

  await assert.rejects(loadCrowd(() => Promise.reject(Error("offline"))), /offline/);
  // The second tile was gone before the code came. The first leaves while the
  // others are still being placed, and one more joins them.
  const next = { key: "e" };
  const arrives = loadCrowd(() => Promise.resolve(crowd));
  while (prepared.length < 2) await new Promise((resolve) => setTimeout(resolve));
  walkers(tiles[0]);
  walkers(next, "lanes e");
  assert.equal(await arrives, crowd);
  assert.deepEqual(prepared, ["a", "c", "d", "e"]);
  assert.deepEqual([...placed.keys()].map(({ key }) => key), ["c", "d", "e"]);
  assert.equal(placed.get(next).lanes, "lanes e");

  assert.equal(sampleCrowd(far, 5, true, {}), "people");
  assert.equal(prepareWalkers(tiles[0], "again").lanes, "again");
  walkers(tiles[2]);
  assert.equal(placed.has(tiles[2]), false);
});
