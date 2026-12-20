import test from "node:test";
import assert from "node:assert/strict";
import {
  workerSource,
  readManifest,
  overlap,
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
  assert.deepEqual(overlap(site), { retained: [], bytes: 0 });
  const old = workerSource(site.manifest, "// old").replace(
    "const retained = [];\n",
    "",
  );
  assert.deepEqual(readManifest(old), site.manifest);
});

test("only the prior generation survives, including unseen data and no extra bootstrap", () => {
  const a = release([first, texture]),
    b = release([second]),
    c = release([third]);
  const carry = overlap(b, a);
  assert.deepEqual(carry, { retained: [first, texture], bytes: 24 });
  const published = release([second], carry.retained);
  assert.deepEqual(published.manifest.bootstrap, [shared]);
  assert.deepEqual(overlap(c, published), { retained: [second], bytes: 12 });
  assert.deepEqual(overlap(b, published), { retained: [], bytes: 0 });
  assert.deepEqual(overlap(a, published), { retained: [second], bytes: 12 });
  assert.throws(() => overlap(published, a), /fresh/);
});

test("a reused immutable URL must still identify the same regular file", () => {
  const previous = release([first], [texture]),
    current = release([second, texture]);
  current.files.get(texture).id = "replacement";
  assert.throws(() => overlap(current, previous), /changed bytes/);
  previous.files.get(first).mode = "120000";
  assert.throws(() => overlap(current, previous), /nonregular/);
  previous.files.delete(first);
  assert.throws(() => overlap(current, previous), /Missing/);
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
