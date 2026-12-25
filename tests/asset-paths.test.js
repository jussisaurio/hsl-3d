import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

// A release lies in a folder and its files have other names. The fetch of the
// browser finds "/metro.bin" while we work and nothing on the live site.
test("what the app loads by its path goes through asset-url.js", () => {
  const files = execFileSync("git", ["ls-files", "*.js"], { encoding: "utf8" }).split("\n")
    .filter((f) => f && !/^(tools|tests|public)\/|^bake|-lab\.js$/.test(f));
  const bare = files.filter((f) => {
    const text = readFileSync(f, "utf8");
    return /(^|[^\w.])fetch\(\s*["'`]\//m.test(text) && !/assetFetch as fetch|asset-index\.js/.test(text);
  });
  assert.deepEqual(bare, []);
});
