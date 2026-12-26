// The queue for builds, pictures and measurements on one Mac (tools/machine), in a folder of its own.
import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import { chmodSync, copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const skip = process.platform !== "darwin" || spawnSync("timeout", ["--version"]).status !== 0;
const settings = { ...process.env, CREW_NAME: "tester", GRACE: "0", IDLE: "0", DRAIN: "90", LIMIT: "60", STRANGER: "1000" };
for (const name of ["RELEASE", "QUIET_RUN", "CREW_ROOT"]) delete settings[name];
let root;
const start = (tool, args, env = {}) => {
  const child = spawn(join(root, tool), args, { env: { ...settings, ...env } }), started = Date.now();
  let said = "";
  for (const stream of [child.stdout, child.stderr]) stream.on("data", (part) => { said += part; });
  return { child, done: new Promise((end) => child.on("close", (code) => end({ code, said, seconds: (Date.now() - started) / 1000 }))) };
};
const run = (...all) => start(...all).done;
const lines = () => readFileSync(join(root, "runs.tsv"), "utf8").trim().split("\n").map((line) => line.split("\t"));
const pause = (ms) => new Promise((end) => setTimeout(end, ms));
// These tests run on a machine that is often fully loaded: they wait for signs, not for times.
const until = async (sign) => { for (let n = 0; !sign(); n++) { assert(n < 1200, "waited a minute for " + sign); await pause(50); } };
const working = () => readdirSync(join(root, "busy")).length > 0;
const job = (env) => {
  const go = join(root, "go"), end = () => writeFileSync(go, "");
  rmSync(go, { force: true });
  return { ...start("work.sh", ["sh", "-c", `n=0; while [ ! -e ${go} ] && [ $n -lt 600 ]; do sleep 0.2; n=$((n+1)); done`], env), end };
};

before(() => {
  if (skip) return;
  root = mkdtempSync(join(tmpdir(), "hsl-queue-"));
  mkdirSync(join(root, "swarm/bin"), { recursive: true });
  for (const [from, to] of [["turn.sh", "turn.sh"], ["work.sh", "work.sh"], ["quiet.sh", "quiet.sh"], ["slot.sh", "swarm/bin/slot.sh"]]) {
    copyFileSync(new URL("../tools/machine/" + from, import.meta.url), join(root, to));
    chmodSync(join(root, to), 0o755);
  }
  // The test must not hang on how full the disk is: these scripts see a df of their own.
  mkdirSync(join(root, "bin"));
  writeFileSync(join(root, "bin/df"), '#!/bin/sh\necho head\necho "disk 900 800 ${DISK_FREE:-50} 90%"\n', { mode: 0o755 });
  settings.PATH = join(root, "bin") + ":" + process.env.PATH;
  copyFileSync(new URL("../tools/script-lint.js", import.meta.url), join(root, "script-lint.js"));
});
after(() => { if (root) rmSync(root, { recursive: true, force: true }); });

test("ends a command at its limit, says what to do, frees the place and notes the run", { skip }, async () => {
  const { code, said, seconds } = await run("work.sh", ["sleep", "20"], { LIMIT: "1" });
  assert.equal(code, 124);
  assert(seconds < 8, "took " + seconds);
  assert.match(said, /ENDED after 1 s.*LIMIT=/s);
  assert.deepEqual(readdirSync(join(root, "busy")), []);
  const [, tool, who, , ran, exit, , command] = lines().at(-1);
  assert.deepEqual([tool, who, exit, command], ["work", "tester", "124", "sleep 20"]);
  assert(+ran >= 1);
});

test("refuses work when the disk is nearly full, and says how much is left", { skip }, async () => {
  const { code, said } = await run("work.sh", ["true"], { DISK_FREE: "4" });
  assert.equal(code, 28);
  assert.match(said, /Only 4 GB free/);
});

test("hands on the exit code of what it ran", { skip }, async () => {
  assert.equal((await run("work.sh", ["sh", "-c", "exit 3"])).code, 3);
  assert.equal((await run("swarm/bin/slot.sh", ["render", "4", "sh", "-c", "exit 4"])).code, 4);
});

test("a measurement that gets no quiet machine fails and does not run", { skip }, async () => {
  const other = job();
  await until(working);
  const { code, said } = await run("quiet.sh", [root, "touch measured"], { DRAIN: "3" });
  assert.equal(code, 75);
  assert.match(said, /NOT QUIET, nothing was measured. In the way: sh -c/);
  assert(!existsSync(join(root, "measured")));
  assert(!existsSync(join(root, "quiet.want")), "others may go on");
  other.end();
  assert.equal((await other.done).code, 0);
});

test("RELEASE=1 outside quiet.sh waits like everybody, and a holder that died frees its place", { skip }, async () => {
  const holder = spawn("sleep", ["3"]);
  mkdirSync(join(root, "quiet.lock"));
  writeFileSync(join(root, "quiet.lock/pid"), String(holder.pid));
  writeFileSync(join(root, "quiet.want"), "");
  const { code, said, seconds } = await run("work.sh", ["true"], { RELEASE: "1" });
  assert.equal(code, 0);
  assert.match(said, /RELEASE=1 counts only inside quiet.sh/);
  assert(seconds > 2, "waited only " + seconds);
  assert(!existsSync(join(root, "quiet.want")));
  rmSync(join(root, "quiet.lock"), { recursive: true });
});

test("measures, and refuses more than two commands", { skip }, async () => {
  assert.equal((await run("quiet.sh", [root, "true", "true", "true"])).code, 64);
  rmSync(join(root, "quiet.done"), { force: true });
  const { code, said } = await run("quiet.sh", [root, "echo $RELEASE$QUIET_RUN; " + join(root, "work.sh") + " echo inside; sleep 6", "true"]);
  assert.equal(code, 0, said);
  const [first, second] = lines().slice(-2);
  assert(+second[3] < +first[4], "the time of the first command counts as waiting of the second");
  assert.match(said, /quiet after/);
  assert.match(said, /^11$/m);
  assert.match(said, /inside/);
});

test("does not start a script that waits for ever", { skip }, async () => {
  writeFileSync(join(root, "bad.sh"), "cd " + root + "\ntouch started\nwhile true; do sleep 1; done\n");
  for (const [tool, args] of [["work.sh", ["bash", join(root, "bad.sh")]], ["quiet.sh", [root, "bash " + join(root, "bad.sh")]]]) {
    const { code, said } = await run(tool, args);
    assert.equal(code, 65);
    assert.match(said, /bad\.sh:3 +endless.*NOT STARTED/s);
  }
  assert(!existsSync(join(root, "started")));
});

test("times do not count when somebody works past the queue", { skip }, async () => {
  rmSync(join(root, "quiet.done"), { force: true });
  const busy = "const end = Date.now() + 180000; while (Date.now() < end);";
  // Its parent ends at once, so that no wrapper stands above it when these tests run in the queue.
  const stranger = +spawnSync("sh", ["-c", `"$0" -e "$1" >/dev/null 2>&1 & echo $!`, process.execPath, busy], { encoding: "utf8" }).stdout;
  const { code, said } = await run("quiet.sh", [root, "sleep 12"], { STRANGER: "1", LOOK: "1" });
  try { process.kill(stranger); } catch {}
  assert.equal(code, 76, said);
  assert.match(said, /DISTURBED, do not use these times.*node/);
  assert.deepEqual(lines().at(-1).slice(3, 6), ["0", "0", "76"], "it is noted, and its times are counted once");
});

// Starts a second command beside a running one and says whether it waited for the first to end.
const waited = async (second) => {
  const first = job();
  await until(working);
  let over = false;
  const other = second();
  other.done.then(() => { over = true; });
  await pause(3000);
  const held = !over;
  first.end();
  assert.equal((await first.done).code, 0);
  assert.equal((await other.done).code, 0);
  return held;
};

test("no more than so many jobs at a time", { skip }, async () => {
  assert(await waited(() => start("swarm/bin/slot.sh", ["render", "6", "true"], { MOST: "1" })));
});

test("fewer at a time while a measurement waits for a long job", { skip }, async () => {
  const measurer = spawn("sleep", ["100"]);
  writeFileSync(join(root, "quiet.soon"), String(measurer.pid));
  assert(await waited(() => start("work.sh", ["true"], { FEW: "1" })));
  measurer.kill();
  rmSync(join(root, "quiet.soon"));
});

test("a build may take longer than other work, and LIMIT has an upper end", { skip }, () => {
  const limit = (command, env = {}) => { const { LIMIT, ...rest } = settings; return +spawnSync("bash", ["-c", `S="$0"; . "$0/turn.sh"; limit "$1"`, root, command], { encoding: "utf8", env: { ...rest, ...env } }).stdout; };
  assert.equal(limit("npm run build:pages"), 900);
  assert.equal(limit("node --test tests/a.test.js"), 300);
  assert.equal(limit("node tools/make-words.js --lanes 4"), 1200);
  assert.equal(limit("node a.js", { LIMIT: "9999" }), 1800);
});

test("a measurement lets a job with a long limit finish, whatever its name", { skip }, async () => {
  rmSync(join(root, "quiet.done"), { force: true });
  const other = job({ LIMIT: "400" });
  await until(working);
  const measuring = start("quiet.sh", [root, "true"]);
  await until(() => existsSync(join(root, "quiet.soon")));
  const short = await run("work.sh", ["true"]);
  assert(!existsSync(join(root, "quiet.want")), "a short job has to run before the turn begins");
  assert.equal(short.code, 0);
  other.end();
  assert.equal((await other.done).code, 0);
  assert.equal((await measuring.done).code, 0);
});
