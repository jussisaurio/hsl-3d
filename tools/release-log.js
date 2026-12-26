// What the checks of a release have cost and found, counted from the logs that
// tools/run-steps.js leaves in the temporary folder.
//   node tools/release-log.js [--hours 24]
// Flaky: passed on the second attempt, or later on the same commit. Otherwise the next
// good run says why it failed: its commits changed the check itself, or only the app.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, statSync, realpathSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
import { checks } from "./release-steps.js";

const git = (...words) => execFileSync("git", words, { encoding: "utf8", maxBuffer: 1e8, stdio: ["ignore", "pipe", "ignore"] }).trim();
const fileOf = (command) => command.match(/(?:tools|tests)\/[\w./-]+\.m?js/)?.[0] ?? (command.includes("test:packed") ? "tests/packed" : "");
// Where main stood at a time, for logs that do not name their commit.
function standing() {
  try {
    const moves = git("reflog", "show", "main", "--format=%H %gd", "--date=unix").split("\n").map((line) => { const [hash, at] = line.split(" "); return { hash, at: +at.match(/\d+/)[0] * 1000 }; });
    return (at) => moves.find((move) => move.at <= at)?.hash;
  } catch { return () => undefined; }
}

export function readRuns(folder = tmpdir(), at = standing()) {
  const wanted = new Set(checks.flat()), runs = [];
  for (const name of readdirSync(folder).filter((name) => name.startsWith("hsl-steps-"))) {
    const dir = join(folder, name), lines = join(dir, "steps.jsonl");
    if (existsSync(lines)) {
      runs.push(...readFileSync(lines, "utf8").trim().split("\n").filter(Boolean).map((line) => JSON.parse(line)).filter(({ command }) => wanted.has(command)));
      continue;
    }
    for (const log of readdirSync(dir)) {
      const text = readFileSync(join(dir, log), "utf8"), command = text.slice(2, text.indexOf("\n")), time = statSync(join(dir, log)).mtimeMs;
      if (!wanted.has(command)) continue;
      const [, second] = text.split("--- second attempt ---");
      runs.push({ at: time, commit: at(time), command, attempts: second === undefined ? 1 : 2, ok: second === undefined || !/Node\.js v\d|^not ok|Timed out after|costs more than it may/m.test(second) });
    }
  }
  return runs.sort((a, b) => a.at - b.at);
}

export function judge(runs, changed) {
  const table = new Map();
  for (const [index, run] of runs.entries()) {
    const row = table.get(run.command) ?? { command: run.command, runs: 0, second: 0, flaky: 0, check: 0, app: 0, open: 0, seconds: [] };
    table.set(run.command, row);
    row.runs++;
    if (run.seconds) row.seconds.push(run.seconds);
    if (run.ok && run.attempts > 1) row.second++;
    if (run.ok) continue;
    const good = runs.slice(index + 1).find(({ command, ok }) => ok && command === run.command);
    if (!good || !run.commit || !good.commit) row.open++;
    else if (good.commit === run.commit) row.flaky++;
    else row[changed(run.commit, good.commit, fileOf(run.command)) ? "check" : "app"]++;
  }
  for (const row of table.values()) {
    row.rate = (row.second + row.flaky) / row.runs;
    row.seconds = row.seconds.sort((a, b) => a - b)[row.seconds.length >> 1];
  }
  return [...table.values()].sort((a, b) => b.second + b.flaky + b.check - (a.second + a.flaky + a.check) || b.app - a.app);
}
export const inRepository = (from, to, file) => { try { return !!file && !!git("log", "--format=%h", `${from}..${to}`, "--", file); } catch { return false; } };

if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href) {
  const { values } = parseArgs({ options: { hours: { type: "string", default: "24" } } });
  const runs = readRuns().filter(({ at }) => at > Date.now() - values.hours * 36e5), rows = judge(runs, inRepository);
  console.log("runs  second try  flaky  check changed  app changed  no good run yet  seconds  check");
  for (const row of rows) console.log([row.runs, row.second, row.flaky, row.check, row.app, row.open, row.seconds ?? "-"].map((value, i) => String(value).padStart([4, 12, 7, 15, 13, 17, 9][i])).join("") + "  " + row.command);
  const flaky = rows.filter(({ rate, runs, second, flaky }) => second + flaky && rate >= .05 && runs > 3);
  console.log(flaky.length ? "\nFlaky, repair these before anything else in the release:\n" + flaky.map(({ command, rate }) => `  ${(rate * 100).toFixed(0)} %  ${command}`).join("\n") : "\nNo check is flaky.");
}
