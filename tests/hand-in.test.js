// One of the quick checks: npm run test:contracts
import { test } from "node:test";
import assert from "node:assert/strict";
import { nearTests, reasons, releaseChecks } from "../tools/hand-in.js";
import { checks } from "../tools/release-steps.js";

const has = (file, check) => releaseChecks([file]).some((step) => step.includes(check));

test("every release check says which files can break it, and no line is left over", () => {
  assert.doesNotThrow(() => releaseChecks([]));
  for (const name of Object.keys(reasons)) assert(checks.flat().some((step) => step.includes(name)), name + " is no release check any more");
});

test("names the check that found a fault in the night of 26 December", () => {
  assert(has("plots/9324-4742.json", "pages-check"), "a yard file that the live site did not have");
  assert(has("simulation/foot-traffic.js", "crowd-profile"), "people who come a few at a time");
  assert(has("metro-stations.json", "test:packed"), "a new line in the index of routes");
  assert(has("survey-view.js", "phone-budget"), "more triangles than a phone may draw");
  assert(!has("street-population.js", "grove-transition"), "a street is no tree");
  assert.deepEqual(releaseChecks(["tasks/sea-cost.md", "tests/air.test.js"]), []);
});

test("finds tests that name a file, and those that name a module which uses it", () => {
  const links = { "a.test.js": ["a.js"], "b.test.js": ["b.js"], "b.js": ["a.js"], "c.test.js": ["c.js"] };
  const look = (file) => new Set(links[file] ?? []);
  assert.deepEqual(nearTests(["a.js"], ["a.test.js", "b.test.js", "c.test.js"], look), { direct: ["a.test.js"], next: ["b.test.js"] });
  assert.deepEqual(nearTests(["c.test.js"], ["c.test.js"], look).direct, ["c.test.js"], "a changed test runs itself");
});
