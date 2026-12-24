import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { parseTask, readTasks } from "../tools/tasks.js";

const file = (status, more = "", body = "Done when: a picture shows it") =>
  `# Lift the bridges\nstatus: ${status}\npriority: high\narea: streets${more}\n\n${body}\n`;

test("every task in the backlog can be read", () => {
  assert(readTasks().length > 0);
});

test("a task says who works on it, how it ends and why it was dropped", () => {
  assert.equal(parseTask("a", file("ready")).title, "Lift the bridges");
  assert.throws(() => parseTask("a", file("active")), /without a branch/);
  assert.equal(parseTask("a", file("active", "\nbranch: r4/bridges")).branch, "r4/bridges");
  assert.throws(() => parseTask("a", file("ready", "", "Some day")), /Done when/);
  assert.throws(() => parseTask("a", file("dropped")), /reason/);
  assert.throws(() => parseTask("a", file("later")), /status/);
});

// A merge can be committed with its conflict still in a file that no other
// test reads.
test("no file carries a merge conflict", () => {
  const root = new URL("..", import.meta.url);
  const inside = execFileSync("git", ["rev-parse", "--is-inside-work-tree"], { cwd: root, encoding: "utf8" });
  assert.equal(inside.trim(), "true");
  let found = "";
  try { found = execFileSync("git", ["grep", "-lIE", "^(<<<<<<<|>>>>>>>) "], { cwd: root, encoding: "utf8" }); }
  catch (error) { if (error.status !== 1) throw error; }
  assert.equal(found, "");
});
