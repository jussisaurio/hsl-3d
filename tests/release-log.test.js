import { test } from "node:test";
import assert from "node:assert/strict";
import { judge } from "../tools/release-log.js";
import { carries, dayOf, table } from "../tools/crew-day.js";
import { lint } from "../tools/script-lint.js";

test("tells a flaky check from one that was wrong and from a fault of the app", () => {
  const run = (command, commit, ok, attempts = 1, seconds = 4) => ({ command, commit, ok, attempts, seconds });
  const rows = judge([
    run("a", "1", false, 2), run("a", "1", true), run("a", "2", true, 2),
    run("b", "1", false, 2), run("b", "2", true), run("c", "1", false, 2), run("c", "3", true), run("d", "1", false, 2),
  ], (from, to) => to === "2");
  const row = (name) => rows.find(({ command }) => command === name);
  assert.deepEqual([row("a").flaky, row("a").second, row("a").rate], [1, 1, 2 / 3]);
  assert.equal(row("b").check, 1);
  assert.equal(row("c").app, 1);
  assert.equal(row("d").open, 1);
});

test("adds up who measured and who waited, from the posts of the machine", () => {
  const minute = 6e4, posts = [
    { at: 0, body: "Quiet, please: sharp is measuring. Waiting: lead, plain" },
    { at: 4 * minute, body: "The machine is free. Next: lead, plain" },
    { at: 10 * minute, body: "Quiet, please: lead is measuring. Waiting: plain" },
    { at: 11 * minute, body: "NOT QUIET: engine measured nothing. In the way: bake" },
    { at: 12 * minute, body: "The machine is free." },
  ];
  const day = dayOf(posts);
  assert.deepEqual({ ...day.quiet }, { sharp: 4, lead: 2 });
  assert.deepEqual({ ...day.waited }, { lead: 10, plain: 12 });
  assert.equal(day.idle, 6);
  assert.equal(day.refused, 1);
  assert.match(table(day), /lead +2 +10/);
});

test("finds in a script what has stopped somebody before", () => {
  const found = (text) => lint(text).map(({ rule }) => rule);
  assert.deepEqual(found("RELEASE=1 node tools/a.js"), ["RELEASE"]);
  assert.deepEqual(found("tail -f /dev/null; for i in 1 2; do echo; done"), ["endless"]);
  assert.deepEqual(found("while true; do sleep 1; done"), ["endless"]);
  assert.deepEqual(found("while true; do sleep 1; [ -e done ] && break; done"), []);
  assert.deepEqual(found("while pgrep -f real5.sh; do sleep 3; done"), ["unbounded"]);
  assert.deepEqual(found("grep -r x --include=*.js ."), ["glob"]);
  assert.deepEqual(found("grep -r x --include='*.js' . # RELEASE=1 is not for us"), []);
  assert.deepEqual(found("npx vite --port 5300"), ["port"]);
});

test("a computer that measures half the time carries half the people", () => {
  const day = { people: 20, jobMinutes: 120, span: 60, quiet: 0 };
  assert.equal(carries(day), 40);
  assert.equal(carries({ ...day, quiet: 30 }), 20);
  assert.equal(carries({ ...day, jobMinutes: 0 }), 0);
});
