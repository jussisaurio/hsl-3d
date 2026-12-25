import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

const root = new URL("../", import.meta.url), read = (path) => readFileSync(new URL(path, root), "utf8");

test("What runs before the app imports nothing of the app", () => {
  const seen = new Set(), own = /\/(gpu\/[^/]+|presentation\/whole-picture)\.js$/;
  (function follow(url) {
    if (seen.has(url.href)) return;
    seen.add(url.href);
    assert.match(url.pathname, own, "it would run without a context, and the bundler would move it out of the main file");
    for (const [, path] of readFileSync(url, "utf8").matchAll(/^(?:import|export)\b[^;]*?from\s*"([^"]+)"/gm)) follow(new URL(path, url));
  })(new URL("gpu/start.js", root));
  assert(seen.size > 6);
  assert.doesNotMatch(read("presentation/phone-report.js"), /\bimport\b.*["(]/, "the report starts before the app as well");
});

test("Nothing the opening loads waits at its top level, or the bundler cuts it into 140 files", () => {
  const files = ["renderer.js", "main.js", "device.js", "lit-shader.js", ...readdirSync(new URL("gpu/", root)).filter((name) => name.endsWith(".js")).map((name) => "gpu/" + name)];
  for (const path of files) assert.doesNotMatch(read(path), /^(?:(?:export )?(?:const|let|var) .*= )?await\b/m, path);
});
