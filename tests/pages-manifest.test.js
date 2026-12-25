// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import {
  workerSource,
  readManifest,
  planRetention,
} from "../infrastructure/pages-manifest.js";
const shared = "assets/three-L0iWqGT8.js";
const first = "assets/game-A1A1A1A1.js",
  second = "assets/game-A2A2A2A2.js";
const third = "assets/game-A3A3A3A3.js";
const texture = "data/002ad9e3ba125833f97de25b.webp";
function release(features, retained = []) {
  const paths = [shared, ...features];
  const files = new Map(
    [...paths, ...retained].map((path) => [
      path,
      { mode: "100644", id: path, size: 12 },
    ]),
  );
  const source = workerSource(
    { paths, bootstrap: [shared], retained },
    "// application",
  );
  return { manifest: readManifest(source), files };
}
test("a cold build has no overlap and reads the legacy worker format", () => {
  const site = release([first]);
  assert.deepEqual(planRetention(site), {
    retained: [],
    bytes: 0,
    generations: [],
  });
  const old = workerSource(site.manifest, "// old").replace(
    "const retained = [];\n",
    "",
  );
  assert.deepEqual(readManifest(old), site.manifest);
});

test("legacy retained assets survive a second upgrade without extra bootstrap", () => {
  const a = release([first, texture]),
    b = release([second]),
    c = release([third]);
  const carry = planRetention(b, a);
  assert.deepEqual(carry, {
    retained: [first, texture],
    bytes: 24,
    generations: [2],
  });
  const published = release([second], carry.retained);
  assert.deepEqual(published.manifest.bootstrap, [shared]);
  assert.deepEqual(planRetention(c, published).retained, [
    second,
    first,
    texture,
  ]);
  assert.deepEqual(planRetention(b, published).retained, [first, texture]);
  assert.deepEqual(planRetention(a, published).retained, [second]);
  assert.throws(() => planRetention(published, a), /fresh/);
});

test("a reused immutable URL must still identify the same regular file", () => {
  const previous = release([first], [texture]),
    current = release([second, texture]);
  current.files.get(texture).id = "replacement";
  assert.throws(() => planRetention(current, previous), /changed bytes/);
  previous.files.get(first).mode = "120000";
  assert.throws(() => planRetention(current, previous), /nonregular/);
  previous.files.delete(first);
  assert.throws(() => planRetention(current, previous), /Missing/);
});

test("malformed manifests cannot retain arbitrary files or preload retired entries", () => {
  for (const bad of [
    "/index.html",
    "sw.js",
    "assets/../.env",
    "data/stops.json",
    "assets/script.js",
    "https://other.invalid/main-A1A1A1A1.js",
    shared,
  ])
    assert.throws(() => release([bad]));
  assert.throws(() => readManifest("not a manifest"));
  assert.throws(() =>
    readManifest(
      workerSource(
        { paths: [shared], bootstrap: [first], retained: [first] },
        "",
      ),
    ),
  );
});

test("older releases remain complete or age out together, even across a shared build", () => {
  const oldest = release([first, texture]);
  const publish = (next, previous, policy) => {
    const plan = planRetention(next, previous, policy);
    const site = release(next.manifest.paths.slice(1), plan.retained);
    site.manifest = readManifest(
      workerSource({ ...site.manifest, ...plan }, "// worker"),
    );
    return site;
  };
  const middle = publish(release([second, texture]), oldest);
  const recent = publish(release([third]), middle);
  assert.deepEqual(recent.manifest.retained, [second, texture, first]);
  assert.deepEqual(recent.manifest.generations, [2, 1]);
  const same = publish(release([third]), recent, { depth: 2, bytes: 100 });
  assert.deepEqual(same.manifest.generations, [0, 2]);
  assert.deepEqual(same.manifest.retained, [second, texture]);
  const rollback = publish(release([first]), recent);
  assert.deepEqual(rollback.manifest.retained, [third, second, texture]);
  assert.deepEqual(rollback.manifest.bootstrap, [shared]);
});

test("a budget never splits a generation or drops the immediate parent", () => {
  const parent = release([second], [first, texture]);
  const current = release([third]);
  const plan = (bytes) => planRetention(current, parent, { depth: 3, bytes });
  assert.deepEqual(plan(0).retained, [second]);
  assert.deepEqual(plan(35).retained, [second]);
  assert.deepEqual(plan(36).retained, [second, first, texture]);
  assert.equal(plan(36).bytes, 36);
  for (const generations of [[1], [-1, 3], [2.5], ["2"], null]) {
    assert.throws(
      () =>
        readManifest(
          workerSource({ ...parent.manifest, generations }, "// worker"),
        ),
      /generation/,
    );
  }
});

test("every retained version keeps its entire dependency set through repeated releases and rollbacks", () => {
  const versions = [
    [first, texture],
    [second],
    [third, texture],
    [second, first],
    [first],
    [],
    [third],
    [texture, second],
    [second],
    [third],
  ];
  for (const bytes of [0, 24, 36, Infinity]) {
    let previous;
    const history = [];
    for (const paths of versions) {
      const current = release(paths);
      const plan = planRetention(current, previous, { depth: 4, bytes });
      assert(plan.generations.length <= 4);
      if (previous) assert(plan.generations.length >= 1);
      const expected = new Set(
        history.slice(0, plan.generations.length).flat(),
      );
      for (const path of paths) expected.delete(path);
      assert.deepEqual(new Set(plan.retained), expected);
      if (plan.generations.length > 1) assert(plan.bytes <= bytes);
      previous = release(paths, plan.retained);
      previous.manifest = readManifest(
        workerSource({ ...previous.manifest, ...plan }, "// worker"),
      );
      history.unshift(paths);
    }
  }
});
