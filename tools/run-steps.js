import { execFileSync, spawn } from "node:child_process";
import { appendFileSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

// Steps run outside the terminal's process group. Turn an interrupt into an
// ordinary exit so their cleanup still runs.
for (const [signal, code] of [["SIGINT", 130], ["SIGTERM", 143]]) process.once(signal, () => process.exit(code));

// The slowest step takes about 70 seconds. A hung browser never ends.
export function execute(command, env, limit = 240000) {
  return new Promise((resolve) => {
    const start = Date.now(), chunks = [];
    // Its own process group, so a stuck browser goes down with the step.
    const child = spawn("sh", ["-c", command], { env: { ...process.env, ...env }, detached: true });
    const stop = () => { try { process.kill(-child.pid, "SIGKILL"); } catch {} };
    const timer = setTimeout(() => {
      chunks.push(Buffer.from(`\nTimed out after ${limit / 1000} s\n`));
      stop();
    }, limit);
    process.once("exit", stop);
    child.stdout.on("data", (data) => chunks.push(data));
    child.stderr.on("data", (data) => chunks.push(data));
    child.on("close", (code) => {
      clearTimeout(timer);
      process.off("exit", stop);
      resolve({ ok: code === 0, output: Buffer.concat(chunks).toString(), seconds: (Date.now() - start) / 1000 });
    });
  });
}

// Run lanes side by side and the steps inside a lane in order. Finish every
// step, so one run reports every problem. A step that only passes the second
// time is named in the report. Nothing passes silently on a retry.
export async function runSteps(lanes, { limit = 3, retry = true, env, log = console.log, run = execute } = {}) {
  const logs = mkdtempSync(join(tmpdir(), "hsl-steps-"));
  const results = [], queue = [...lanes];
  let commit = "";
  try { commit = execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim(); } catch {}
  async function step(command) {
    let result = await run(command, env), attempts = 1;
    if (!result.ok && retry) {
      const first = result;
      result = await run(command, env);
      result.output = first.output + "\n--- second attempt ---\n" + result.output;
      attempts = 2;
    }
    const file = join(logs, results.length + ".log");
    writeFileSync(file, "$ " + command + "\n" + result.output);
    // tools/release-log.js counts from these which checks fail for nothing.
    appendFileSync(join(logs, "steps.jsonl"), JSON.stringify({ at: Date.now(), commit, command, ok: result.ok, attempts, seconds: Math.round(result.seconds) }) + "\n");
    results.push({ command, attempts, ok: result.ok, file });
    log(`${result.ok ? (attempts > 1 ? "flaky" : "ok   ") : "FAIL "} ${result.seconds.toFixed(0).padStart(4)}s  ${command}`);
  }
  await Promise.all(Array.from({ length: Math.min(limit, queue.length) }, async () => {
    while (queue.length) for (const command of queue.shift()) await step(command);
  }));
  const failed = results.filter((result) => !result.ok);
  for (const { command, file } of failed) log("\nFAILED " + command + "\n  " + file);
  return { failed, flaky: results.filter((result) => result.ok && result.attempts > 1), results };
}
