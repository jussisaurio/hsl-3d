import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("What the page waits for before the app starts imports nothing of the app", () => {
  const seen = new Set(), own = /\/(gpu\/[^/]+|presentation\/whole-picture)\.js$/;
  (function follow(url) {
    if (seen.has(url.href)) return;
    seen.add(url.href);
    assert.match(url.pathname, own, "renderer.js would wait for the app, and the app for renderer.js");
    for (const [, path] of readFileSync(url, "utf8").matchAll(/^(?:import|export)\b[^;]*?from\s*"([^"]+)"/gm)) follow(new URL(path, url));
  })(new URL("../gpu/start.js", import.meta.url));
  assert(seen.size > 6);
});

test("A module that waits at its top level loads nothing by itself, or the bundler cuts up the app", () => {
  const text = readFileSync(new URL("../renderer.js", import.meta.url), "utf8");
  assert.match(text, /^\s*own = await start\(\)/m);
  assert.doesNotMatch(text, /\bimport\(/, "put it into gpu/door.js");
});
