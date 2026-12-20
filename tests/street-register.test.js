import {
  walkSearchRadius,
  stopRefreshDistance,
  stopRadius,
} from "../domain/street.js";
import test from "node:test";
import assert from "node:assert/strict";
import { createStreetRegister } from "../street-register.js";
import { decodeSearch, decodeStop, searchRows } from "../street-stop-codec.js";
import { readStops, stopPages } from "../stop-grid.js";
import { boardingOptions } from "../boarding.js";
import { insideShelter, nearestStops } from "../domain/street-stop.js";
import { stopIndex } from "../stop-search.js";

const source = [120, 410, 0, 31, "H0010", "Test stop", "4 14 114", 121, 410];
const flush = () => new Promise(setImmediate);

test("search identifiers and street shelter coordinates cannot be interchanged", () => {
  const [packed] = searchRows([source], { H0010: 4567890 });
  assert.equal(decodeSearch(packed).id, 4567890);
  assert.throws(() => stopIndex([source]));
  assert.throws(() => decodeStop(packed));
  const stop = decodeStop(source);
  assert.deepEqual(stop.shelter, {
    x: 121,
    z: 410,
    bench: true,
    display: true,
  });
  assert.equal(stop.bin, true);
  assert.equal(stop.mode, "tram");
  assert.deepEqual(stop.services, ["4", "14", "114"]);
  assert.equal(insideShelter(stop, 123, 410, 2.4, 1.1), true);
  assert.equal(
    insideShelter({ ...stop, angle: Math.PI / 2 }, 123, 410, 2.4, 1.1),
    false,
  );
  assert.throws(() => decodeStop(source.slice(0, 7)));
  assert.throws(() => decodeStop(source.with(3, 32)));
});

test("incomplete or inconsistent packed pages fail before any stops are published", () => {
  const [page] = stopPages([source]).values();
  for (const corrupt of [
    page.with(0, []),
    page.with(1, ["10"]),
    page.with(7, []),
    page.with(7, [[1]]),
    page.with(7, [
      [1, 2],
      [3, 4],
    ]),
  ])
    assert.throws(() => readStops(corrupt));
});

test("street queries work without a renderer and refresh when their page arrives", async () => {
  assert(walkSearchRadius + stopRefreshDistance <= stopRadius);
  const rows = Array.from({ length: 80 }, (_, i) => [
    i,
    0,
    0,
    0,
    "S" + i,
    "Square",
    String(i),
  ]);
  const pages = stopPages([...rows, [6000, 0, 0, 0, "T1", "Far", "1"]]);
  const pending = new Map();
  const register = createStreetRegister(
    Object.fromEntries(pages),
    (key) =>
      new Promise((resolve) => {
        pending.set(key, () => resolve(Response.json(pages.get(key))));
      }),
  );
  assert.deepEqual(register.nearby(0, 0), []);
  assert.equal(pending.size, 1);
  pending.get("/stops/0_0.pack")();
  await flush();
  const local = register.nearby(0, 0);
  assert.equal(local.length, 80);
  const bus = {
    id: "test",
    mode: "bus",
    line: "79",
    x: 79,
    z: 0,
    angle: 0,
    speed: 0,
    time: 10,
  };
  const picks = boardingOptions(
    [bus],
    10,
    79,
    0,
    local,
    () => [12, 3],
    () => null,
  );
  assert.equal(picks[0].pole.code, "S79");
  assert.deepEqual(register.candidates(6000, 0, 100, true), []);
  assert.equal(register.nearby(0, 0), local);
  pending.get("/stops/1_0.pack")();
  await flush();
  assert.equal(register.count, 81);
  assert.equal(register.nearby(0, 0)[0].code, "S0");
  assert.equal(register.nearby(6000, 0)[0].code, "T1");
  assert.equal(register.nearby(0, 0)[0], local[0]);
});

test("unpacked pole identities arrive without replacing a walker's destination", async () => {
  let complete;
  const register = createStreetRegister(null, async (path) =>
    path === "/stops.json"
      ? Response.json([source])
      : new Promise((resolve) => {
          complete = resolve;
        }),
  );
  const load = register.load();
  await flush();
  const [stop] = register.nearby(120, 410);
  assert.equal(stop.poleId, undefined);
  complete(Response.json({ H0010: 4567890 }));
  await load;
  assert.equal(register.nearby(120, 410)[0], stop);
  assert.equal(stop.poleId, 4567890);
  const another = { ...stop, rank: 3, code: "later" };
  assert.equal(nearestStops([another, stop], 120, 410, 1)[0], stop);
});
