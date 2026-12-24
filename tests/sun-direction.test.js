import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";

// Shadows of moving things are drawn by their own shaders. Three of them kept
// the numbers of a sun that had long moved, and pointed 126 degrees off.
test("no shader holds a sun direction of its own", () => {
  const files = execFileSync("git", ["ls-files", "*.js"], { encoding: "utf8" }).split("\n")
    .filter((name) => name && !/^(tests|tools|beat)\//.test(name));
  assert(files.length > 200);
  for (const name of files)
    assert.doesNotMatch(readFileSync(name, "utf8"), /vec2\(\s*-?0?\.72\s*,\s*-?0?\.54\s*\)/, name);
});
