// One of the quick checks: npm run test:contracts
import { test } from "node:test";
import assert from "node:assert/strict";
import { budgetLines, collision, nearTests, reasons, releaseChecks, report } from "../tools/hand-in.js";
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

test("is ready only when everything passed on a committed state that holds the base", () => {
  const good = { commit: "0123456789", branch: "r8/x", base: "r8/christmas", files: ["a.js"], behind: 0, uncommitted: 0, table: "the table still fits", results: [{ command: "12 test files", ok: true, attempts: 1 }] };
  assert(report(good).ready);
  assert.match(report(good).text, /^Ready to merge: r8\/x 01234567/);
  for (const bad of [{ behind: 2 }, { uncommitted: 1 }, { results: [{ command: "node tools/pages-check.js", ok: false, attempts: 2 }] }]) {
    const { ready, text } = report({ ...good, ...bad });
    assert(!ready);
    assert.match(text, /^NOT READY/);
  }
  assert.match(report({ ...good, results: [{ command: "x", ok: true, attempts: 2 }] }).text, /Flaky here: x/);
});

test("a base that moved on stops a hand-in only when it touches the same files or conflicts", () => {
  const ask = (theirs, conflict) => (word) => {
    if (word === "merge-base") return ["fork"];
    if (word === "diff") return theirs;
    if (conflict) throw Error("conflict");
    return [];
  };
  assert.equal(collision("base", ["a.js"], ask(["b.js"], false)), undefined);
  assert.match(collision("base", ["a.js"], ask(["a.js"], false)), /same files: a\.js/);
  assert.match(collision("base", ["a.js"], ask(["b.js"], true)), /conflicts/);
});

test("the post says how many triangles a street has beside its limit", () => {
  const said = (street) => `$ node tools/phone-budget-check.js
above, day, moving
  triangles   240,000  limit 251,969, aim 260,000
street, day, moving
  draws           130  limit 150
  triangles ${street.padStart(9)}  limit 231,391, aim 250,000
street, night, moving
  triangles   212,000  limit none
`;
  assert.deepEqual(budgetLines(said("210,006")), ["Triangles on a phone: street, day, moving 210,006 of 231,391; street, night, moving 212,000 of none"]);
  assert.match(budgetLines(said("999,999") + "--- second attempt ---\n" + said("210,006"))[0], /moving 210,006 of/, "the second attempt counts");
  assert.deepEqual(budgetLines(said("150,000") + "Limits more than 12 % above what is drawn, --lower takes them down:\n  street, day, moving: triangles 150,000, limit 231,391\n").at(-1),
    "Limits with too much room: street, day, moving: triangles 150,000, limit 231,391");
  assert.deepEqual(budgetLines("Timed out after 180 s"), []);
});
