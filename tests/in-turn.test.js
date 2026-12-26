// One of the quick checks: npm run test:contracts
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { chmodSync, copyFileSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { belowQueue } from "../tools/in-turn.js";

test("only tools, tests and build scripts wait for a turn, never the page", () => {
  const users = execFileSync("git", ["grep", "-l", "in-turn.js", "--", "*.js", "*.mjs", "*.html"], { encoding: "utf8" }).trim().split("\n");
  assert.deepEqual(users.filter((file) => !/^(tools|tests)\/|^bake[-.]|^build-pages\.js$/.test(file)), []);
  for (const file of ["tools/browser.js", "tools/run-tests.js", "tools/architecture.js", "build-pages.js"]) assert(users.includes(file), file);
});

test("a program started past the queue goes through it, and runs at once where there is none", (t) => {
  const root = realpathSync(mkdtempSync(join(tmpdir(), "hsl-turn-")));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  for (const folder of [".git", ".crew", "tools", "copy/tools"]) mkdirSync(join(root, folder), { recursive: true });
  writeFileSync(join(root, "copy/.git"), `gitdir: ${root}/.git/worktrees/copy\n`);
  writeFileSync(join(root, "wait.sh"), "#!/bin/sh\necho queued\nexec \"$@\"\n");
  chmodSync(join(root, "wait.sh"), 0o755);
  const { HSL_TURN, CI, NODE_TEST_CONTEXT, ...env } = process.env;
  for (const at of ["", "copy"]) {
    copyFileSync(new URL("../tools/in-turn.js", import.meta.url), join(root, at, "tools/in-turn.mjs"));
    writeFileSync(join(root, at, "job.mjs"), 'import "./tools/in-turn.mjs";\nconsole.log("ran", process.argv[2]);\nprocess.exit(3);\n');
  }
  const run = (at, more) => spawnSync(process.execPath, [join(root, at, "job.mjs"), "x"], { encoding: "utf8", env: { ...env, ...more } });
  const plain = run("");
  assert.equal(plain.stdout, "ran x\n", "a checkout without the crew's folder");
  writeFileSync(join(root, ".crew/queue"), join(root, "wait.sh") + "\n");
  const past = !belowQueue(process.pid, execFileSync("ps", ["-axo", "pid=,ppid=,command="], { encoding: "utf8", maxBuffer: 1e8 }));
  for (const at of ["", "copy"]) {
    const { stdout, stderr, status } = run(at);
    assert.equal(stdout, past ? "queued\nran x\n" : "ran x\n");
    if (past) assert.match(stderr, /waits for its turn/);
    assert.equal(status, 3);
  }
  assert.equal(run("", { HSL_TURN: "1" }).stdout, "ran x\n");
  assert.equal(run("", { CI: "1" }).stdout, "ran x\n");
});

test("knows its own ancestors", () => {
  const list = "1 0 launchd\n10 1 /bin/bash /tmp/s/work.sh node a.js\n11 10 node a.js\n20 1 zsh\n21 20 node b.js";
  assert.equal(belowQueue(11, list), true);
  assert.equal(belowQueue(21, list), false);
});
