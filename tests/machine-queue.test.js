// The queue for builds, pictures and measurements on one Mac (tools/machine), in a folder of its own.
import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import { chmodSync, copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const skip = process.platform !== "darwin" || spawnSync("timeout", ["--version"]).status !== 0;
const settings = { ...process.env, CREW_NAME: "tester", GRACE: "0", IDLE: "0", DRAIN: "3", LIMIT: "60", STRANGER: "1000" };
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

before(() => {
  if (skip) return;
  root = mkdtempSync(join(tmpdir(), "hsl-queue-"));
  mkdirSync(join(root, "swarm/bin"), { recursive: true });
  for (const [from, to] of [["turn.sh", "turn.sh"], ["work.sh", "work.sh"], ["quiet.sh", "quiet.sh"], ["slot.sh", "swarm/bin/slot.sh"]]) {
    copyFileSync(new URL("../tools/machine/" + from, import.meta.url), join(root, to));
    chmodSync(join(root, to), 0o755);
  }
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

test("hands on the exit code of what it ran", { skip }, async () => {
  assert.equal((await run("work.sh", ["sh", "-c", "exit 3"])).code, 3);
  assert.equal((await run("swarm/bin/slot.sh", ["render", "4", "sh", "-c", "exit 4"])).code, 4);
});

test("a measurement that gets no quiet machine fails and does not run", { skip }, async () => {
  const other = start("work.sh", ["sleep", "8"]);
  while (!readdirSync(join(root, "busy")).length) await pause(50);
  const { code, said } = await run("quiet.sh", [root, "touch measured"]);
  assert.equal(code, 75);
  assert.match(said, /NOT QUIET, nothing was measured. In the way: sleep 8/);
  assert(!existsSync(join(root, "measured")));
  assert(!existsSync(join(root, "quiet.want")), "others may go on");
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
  const { code, said } = await run("quiet.sh", [root, "echo $RELEASE$QUIET_RUN; " + join(root, "work.sh") + " echo inside; sleep 2", "true"]);
  assert.equal(code, 0, said);
  assert(+lines().at(-1)[3] <= 1, "the second command waited for nobody");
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
  const busy = "const end = Date.now() + 25000; while (Date.now() < end);";
  // Its parent ends at once, so that no wrapper stands above it when these tests run in the queue.
  const stranger = +spawnSync("sh", ["-c", `"$0" -e "$1" >/dev/null 2>&1 & echo $!`, process.execPath, busy], { encoding: "utf8" }).stdout;
  const { code, said } = await run("quiet.sh", [root, "sleep 12"], { STRANGER: "1", LOOK: "1" });
  try { process.kill(stranger); } catch {}
  assert.equal(code, 76, said);
  assert.match(said, /DISTURBED, do not use these times.*node/);
});

test("no more than so many jobs at a time", { skip }, async () => {
  const first = start("work.sh", ["sleep", "3"], { MOST: "1" });
  while (!readdirSync(join(root, "busy")).length) await pause(50);
  const { code, seconds } = await run("swarm/bin/slot.sh", ["render", "6", "true"], { MOST: "1" });
  assert.equal(code, 0);
  assert(seconds > 1.5, "started beside the other after " + seconds);
  assert.equal((await first.done).code, 0);
});

test("fewer at a time while a measurement waits for a long job", { skip }, async () => {
  const waiting = spawn("sleep", ["4"]);
  writeFileSync(join(root, "quiet.soon"), String(waiting.pid));
  const first = start("work.sh", ["sleep", "2"]);
  while (!readdirSync(join(root, "busy")).length) await pause(50);
  const { code, seconds } = await run("work.sh", ["true"], { FEW: "1" });
  assert.equal(code, 0);
  assert(seconds > 1, "started beside the other after " + seconds);
  assert.equal((await first.done).code, 0);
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
  const other = start("work.sh", ["sleep", "7"], { LIMIT: "400" });
  while (!readdirSync(join(root, "busy")).length) await pause(50);
  const measuring = start("quiet.sh", [root, "true"]);
  while (!existsSync(join(root, "quiet.soon"))) await pause(50);
  const short = await run("work.sh", ["true"]);
  assert(!existsSync(join(root, "quiet.want")), "a short job has to run before the turn begins");
  assert.equal(short.code, 0);
  assert.equal((await other.done).code, 0);
  assert.equal((await measuring.done).code, 0, "it waited longer than DRAIN allows for short jobs");
});
