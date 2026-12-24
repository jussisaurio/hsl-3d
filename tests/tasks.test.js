import test from "node:test";
import assert from "node:assert/strict";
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
