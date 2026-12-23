import { test } from "node:test";
import assert from "node:assert/strict";
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { join, dirname } from "node:path";
import { tmpdir } from "node:os";
import { inventory } from "../tools/test-plan.js";
import { build, checks, performance, prepare } from "../tools/release-steps.js";
import { runSteps } from "../tools/run-steps.js";

test("discover colocated tests without executing tools or walking generated output", (t) => {
  const root = mkdtempSync(join(tmpdir(), "hsl-test-plan-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  for (const path of [
    "weather.test.mjs",
    "tests/tabs.test.js",
    "feature/nested/test_example.py",
    "feature/nested/demo.test.cjs",
    "tests/survey_test.py",
    "tests/packed/new.test.js",
    "tools/forecast-check.js",
    "tools/journey-worker-check.js",
    "tools/new-profile.js",
    "node_modules/sample.test.js",
    "dist-pages/app.test.mjs",
    "feature/.venv/test_bad.py",
    "feature/node_modules/demo.test.js",
    "journey-check.js",
    "tools/opening-cache-check.js",
  ]) {
    const file = join(root, path);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(
      file,
      'throw Error("inventory must never execute this file")',
    );
  }
  symlinkSync(root, join(root, "loop"), "dir");
  assert.deepEqual(inventory(root), {
    offline: [
      "feature/nested/demo.test.cjs",
      "tests/tabs.test.js",
      "weather.test.mjs",
    ],
    packed: ["tests/packed/new.test.js"],
    python: ["feature/nested/test_example.py", "tests/survey_test.py"],
    browser: ["tools/forecast-check.js"],
    network: ["tools/journey-worker-check.js"],
    performance: ["tools/new-profile.js"],
  });
});

test("development contracts are covered by release discovery and packed tests follow the build", () => {
  const { scripts } = JSON.parse(readFileSync("package.json", "utf8"));
  const plan = inventory();
  const contracts = scripts["test:contracts"]
    .split(/\s+/)
    .filter((file) => /\.test\.[cm]?js$/.test(file));
  assert(contracts.length);
  assert.equal(contracts.length, new Set(contracts).size);
  for (const path of contracts)
    assert(
      plan.offline.includes(path),
      "Contract missing from offline release suite: " + path,
    );
  for (const path of plan.packed) assert(!plan.offline.includes(path));
  const builds = build.flat(), later = checks.flat();
  assert(builds.includes("npm run test:offline"));
  assert(builds.includes("npm run build:pages"));
  assert(later.includes("npm run test:packed"));
  assert(!builds.includes("npm run test:packed"));
  const release = readFileSync("deploy-pages.sh", "utf8");
  assert(release.includes("check:release"));
});

test("a release runs each check once and leaves timing out", () => {
  const steps = [prepare, build, checks].flat(2);
  assert.equal(steps.length, new Set(steps).size);
  const plan = inventory();
  for (const step of steps)
    for (const path of plan.offline) assert.notEqual(step, "node " + path, "already in the offline suite");
  for (const step of steps) assert(!performance.flat().includes(step) || step.startsWith("npm run build"), step);
});

test("steps all finish, and a retry is reported", async () => {
  const seen = [], lines = [];
  const run = async (command) => {
    seen.push(command);
    const again = seen.filter((name) => name === command).length > 1;
    return { ok: command === "good" || (command === "flaky" && again), output: "", seconds: 0 };
  };
  const { failed, flaky, results } = await runSteps([["bad", "good"], ["flaky"]], { run, log: (line) => lines.push(line) });
  assert.deepEqual(failed.map((step) => step.command), ["bad"]);
  assert.deepEqual(flaky.map((step) => step.command), ["flaky"]);
  assert.equal(results.length, 3);
  assert(lines.some((line) => line.startsWith("flaky")));
});
