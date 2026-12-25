// One of the quick checks: npm run test:contracts
import {
  walkSearchRadius,
  stopRefreshDistance,
  stopRadius,
} from "../domain/street.js";
import test from "node:test";
import assert from "node:assert/strict";
import { createStreetRegister as registerSource } from "../street-register.js";
import { createStopSource } from "../stop-source.js";
import { decodeSearch, decodeStop, searchRows } from "../street-stop-codec.js";
import { readStops, stopPages, stopGrid } from "../stop-grid.js";
import { boardingOptions } from "../domain/boarding.js";
import { insideShelter, nearestStops } from "../domain/street-stop.js";
import { stopIndex } from "../stop-search.js";

const localRegister = (manifest, fetch) =>
  registerSource(createStopSource(manifest, fetch));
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
  assert.equal(
    insideShelter(stop, 123, 410, { halfLength: 2.4, halfDepth: 1.1 }),
    true,
  );
  assert.equal(
    insideShelter({ ...stop, angle: Math.PI / 2 }, 123, 410, {
      halfLength: 2.4,
      halfDepth: 1.1,
    }),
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
  const register = localRegister(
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
  const picks = boardingOptions([bus], 10, 79, 0, local, () => null);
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
  const register = localRegister(null, async (path) =>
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

test("failed pole identity requests retry without replacing the mounted street", async () => {
  let reads = 0,
    ids = 0;
  const register = localRegister(null, async (path) => {
    if (path === "/stops.json") {
      reads++;
      return Response.json([source]);
    }
    if (++ids === 1) return new Response(null, { status: 503 });
    return Response.json({ H0010: 4567890 });
  });
  await register.load();
  const [stop] = register.nearby(120, 410);
  assert.equal(stop.poleId, undefined);
  await register.load();
  assert.equal(reads, 1);
  assert.equal(register.nearby(120, 410)[0], stop);
  assert.equal(stop.poleId, 4567890);
});

test("connection lookups honour the failed page's cooldown across camera moves", async () => {
  let now = 0;
  const reads = [];
  const grid = stopGrid(
    async (key) => {
      reads.push(key);
      throw Error("offline");
    },
    assert.fail,
    { now: () => now, retryMs: 100, warn() {} },
  );
  grid.prepare(0, 0);
  await flush();
  now = 20;
  grid.nearby(0, 0, 100, true);
  grid.prepare(6000, 0);
  await flush();
  now = 50;
  grid.prepare(0, 0);
  await flush();
  assert.deepEqual(reads, ["/stops/0_0.pack", "/stops/1_0.pack"]);
  now = 100;
  grid.prepare(0, 0);
  await flush();
  assert.equal(reads.length, 3);
  assert.equal(reads.at(-1), "/stops/0_0.pack");
  grid.nearby(6000, 0, 100, true);
  assert.equal(reads.length, 3);
});

test("street and search share raw geometry, validate identities atomically and retry only the failed stage", async () => {
  const other = source.with(4, "H0011");
  const calls = [];
  let ids = { H0010: 4567890, H0011: -1 };
  const data = createStopSource(null, async (path, { signal }) => {
    assert.ok(signal instanceof AbortSignal);
    calls.push(path);
    return Response.json(path === "/stops.json" ? [source, other] : ids);
  });
  const register = registerSource(data);
  const initial = data.load();
  assert.equal(data.load(), initial);
  await Promise.all([
    assert.rejects(initial, /identities/),
    assert.rejects(data.search(), /identities/),
  ]);
  const first = register.nearby(120, 410);
  assert.equal(first.length, 2);
  assert(first.every((stop) => stop.poleId === undefined));
  const revision = register.revision;
  ids = { H0010: 4567890 };
  const [results] = await Promise.all([data.search(), register.load()]);
  assert.deepEqual(results, searchRows([source, other], ids));
  assert.deepEqual(calls, ["/stops.json", "/stop-ids.json", "/stop-ids.json"]);
  assert.equal(register.revision, revision + 1);
  assert.equal(register.nearby(120, 410)[0], first[0]);
  assert.equal(first[0].poleId, ids.H0010);
  assert.equal(first[1].poleId, undefined);
  assert.equal(stopIndex(results)[1].id, 0);
});

test("a failed geometry decode leaves both consumers able to retry", async () => {
  let attempt = 0;
  const data = createStopSource(null, async (path) =>
    Response.json(
      path !== "/stops.json"
        ? {}
        : ++attempt === 1
          ? [source, source.with(3, 32)]
          : [source],
    ),
  );
  await assert.rejects(data.search(), /flags/);
  assert.equal(data.rows.length, 0);
  assert.equal(data.revision, 0);
  await data.load();
  assert.equal(data.rows.length, 1);
  assert.deepEqual(await data.search(), searchRows([source]));
  assert.equal(attempt, 2);
});

test("published search packs stay lazy and independent of spatial pages", async () => {
  const pages = stopPages([source]);
  const requests = [];
  const data = createStopSource(Object.fromEntries(pages), async (path) => {
    requests.push(path);
    return Response.json(
      path === "/stops.json" ? searchRows([source]) : pages.get(path),
    );
  });
  const register = registerSource(data);
  await register.load();
  assert.deepEqual(requests, []);
  register.prepare(120, 410);
  await flush();
  assert.deepEqual(requests, ["/stops/0_0.pack"]);
  assert.equal(register.count, 1);
  assert.deepEqual(await data.page("/stops/1_1.pack"), []);
  assert.deepEqual(await data.search(), searchRows([source]));
  assert.deepEqual(requests, ["/stops/0_0.pack", "/stops.json"]);
  const broken = createStopSource({ "/stops/0_0.pack": true }, async () =>
    Response.json([]),
  );
  await assert.rejects(broken.page("/stops/0_0.pack"), /Empty stop page/);
});

test("furniture and boarding share only exact stop queries at the same revision", () => {
  const page = { rows: [decodeStop(source)], revision: 1 };
  const registry = registerSource(page);
  const local = registry.nearest(120, 410);
  assert.equal(registry.nearby(120, 410), local);
  assert.notEqual(registry.nearest(121, 410), local);
  assert.deepEqual(registry.nearest(2000, 410), []);
  assert.equal(registry.nearby(121, 410), local);
  const before = registry.nearest(120, 410);
  page.rows = [];
  page.revision++;
  const after = registry.nearest(120, 410);
  assert.notEqual(before, after);
  assert.equal(registry.nearby(120, 410), after);
  assert.deepEqual(after, []);
});
