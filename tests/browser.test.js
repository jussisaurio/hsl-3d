import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { testBrowser } from "../tools/browser.js";

test("another installed build does when Playwright's own is missing, the newest first", () => {
  const home = mkdtempSync(join(tmpdir(), "hsl-browsers-")), path = (build) => join(home, "chromium-" + build, "chrome", "Chrome");
  try {
    assert.throws(() => testBrowser(path(1300)), /npx playwright install chromium/);
    for (const build of [998, 1254]) {
      mkdirSync(join(path(build), ".."), { recursive: true });
      writeFileSync(path(build), "");
    }
    // Without a window it draws in software, so it must not be taken.
    mkdirSync(join(home, "chromium_headless_shell-1400"));
    assert.equal(testBrowser(path(1300)), path(1254));
    assert.equal(testBrowser(path(998)), path(998));
  } finally {
    rmSync(home, { recursive: true });
  }
});

test("every tool starts its browser through tools/browser.js", () => {
  const files = execFileSync("git", ["ls-files", "*.js", "*.mjs"], { encoding: "utf8" }).trim().split("\n");
  const own = files.filter((file) => !/^(tools|tests)\/browser(\.test)?\.js$/.test(file) &&
    /["']playwright(-core)?["']|channel: ?["']chrome["']/.test(readFileSync(file, "utf8")));
  assert.deepEqual(own, []);
});
