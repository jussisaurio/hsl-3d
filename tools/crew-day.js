// Where the time of the crew went: who measured, who waited, for what, and which release
// checks failed for nothing. Counted from the forum, the queue's runs.tsv and the release logs.
//   node tools/crew-day.js [--hours 24] [--runs <folder of quiet.sh>/runs.tsv] [--people 22] [--post]
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, realpathSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
import { inRepository, judge, readRuns } from "./release-log.js";

const names = (text) => text ? text.split(", ") : [];
export function dayOf(posts) {
  const day = { quiet: {}, waited: {}, idle: 0, refused: 0, span: posts.length ? (posts.at(-1).at - posts[0].at) / 6e4 : 0 };
  let last;
  for (const { at, body } of posts) {
    if (body.startsWith("NOT QUIET")) { day.refused++; continue; }
    const quiet = body.match(/^Quiet, please: (.+?) is measuring\.(?: Waiting: (.*))?$/), free = body.match(/^The machine is free\.(?: Next: (.*))?$/);
    if (!quiet && !free) continue;
    if (last) {
      const minutes = (at - last.at) / 6e4;
      for (const name of last.waiting) day.waited[name] = (day.waited[name] ?? 0) + minutes;
      if (last.who) day.quiet[last.who] = (day.quiet[last.who] ?? 0) + minutes;
      else if (last.waiting.length) day.idle += minutes;
    }
    last = { at, who: quiet?.[1], waiting: names(quiet ? quiet[2] : free[1]) };
  }
  return day;
}
// How many people one computer carries: eight jobs at a time (tools/machine/turn.sh), of which
// half may be in use on average, or waiting grows quickly. Only while nobody measures.
export function carries({ people, jobMinutes, span, quiet }) {
  if (!people || !jobMinutes || span <= 0) return 0;
  return Math.floor(4 * Math.max(0, 1 - quiet / span) / (jobMinutes / span / people));
}
const sum = (values) => Object.values(values).reduce((a, b) => a + b, 0), hours = (minutes) => (minutes / 60).toFixed(1);
export function table(day) {
  const everybody = [...new Set([...Object.keys(day.quiet), ...Object.keys(day.waited)])];
  const rows = everybody.map((name) => [name, day.quiet[name] ?? 0, day.waited[name] ?? 0]).sort((a, b) => b[1] + b[2] - a[1] - a[2]).slice(0, 12);
  return "name          measured min   queued min\n" + rows.map(([name, a, b]) => name.padEnd(14) + a.toFixed(0).padStart(12) + b.toFixed(0).padStart(13)).join("\n");
}
// The log of work.sh, slot.sh and quiet.sh, see tools/machine/turn.sh.
export function fromRuns(text, since) {
  const all = {};
  for (const line of text.split("\n")) {
    const [at, tool, , waited, ran, code] = line.split("\t");
    if (!(Date.parse(at) > since)) continue;
    const row = all[tool] ??= { runs: 0, waited: 0, ran: 0, ended: 0, unquiet: 0 };
    row.runs++; row.waited += waited / 60; row.ran += ran / 60;
    if (code === "124" || code === "137") row.ended++;
    if (code === "75" && tool === "quiet") row.unquiet++;
  }
  return all;
}

if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href) {
  const { values } = parseArgs({ options: { hours: { type: "string", default: "24" }, runs: { type: "string" }, people: { type: "string" }, post: { type: "boolean" } } });
  const since = Date.now() - values.hours * 36e5, here = join(dirname(fileURLToPath(import.meta.url)), "..");
  const shared = execFileSync("git", ["-C", here, "rev-parse", "--path-format=absolute", "--git-common-dir"], { encoding: "utf8" }).trim();
  const { DatabaseSync } = await import("node:sqlite");
  const db = new DatabaseSync(join(dirname(shared), ".crew/forum.db"), { readOnly: true });
  const day = dayOf(db.prepare("SELECT at, body FROM posts WHERE author = 'machine' AND at > ? ORDER BY id").all(since));
  const releases = db.prepare("SELECT count(*) AS n FROM posts WHERE kind = 'release' AND at > ?").get(since).n;
  const steps = readRuns().filter(({ at }) => at > since), checks = judge(steps, inRepository);
  const wrong = checks.reduce((n, row) => n + row.second + row.flaky + row.check, 0), real = checks.reduce((n, row) => n + row.app, 0);
  const lines = [
    `Last ${values.hours} hours. ${releases} releases. Quiet turns ${hours(sum(day.quiet))} h, people in the queue ${hours(sum(day.waited))} h together, ${hours(day.idle)} h in which somebody queued and nobody measured, ${day.refused} turns refused because it was not quiet.`,
    `Release checks: ${wrong} times a check was flaky or wrong, ${real} times the app had changed before it passed.`,
    "[code]" + table(day) + "[/code]",
  ];
  const bad = checks.filter(({ second, flaky, check }) => second + flaky + check);
  if (bad.length) lines.push("Checks that cost time: " + bad.map(({ command, second, flaky, check, runs }) => `${command.replace(/^node tools\//, "")} (${second + flaky + check} of ${runs})`).join(", ") + ".");
  if (values.runs && existsSync(values.runs)) {
    const rows = Object.entries(fromRuns(readFileSync(values.runs, "utf8"), since));
    // The log is younger than the forum: count both from its first line.
    const first = Math.max(since, Date.parse(readFileSync(values.runs, "utf8").split("\t", 1)[0])), span = (Date.now() - first) / 6e4;
    const people = +values.people || db.prepare("SELECT count(DISTINCT author) AS n FROM posts WHERE at > ? AND kind <> 'commit' AND author NOT IN ('machine', 'lead')").get(first).n;
    const quiet = sum(dayOf(db.prepare("SELECT at, body FROM posts WHERE author = 'machine' AND at > ? ORDER BY id").all(first)).quiet);
    const jobMinutes = rows.reduce((n, [tool, row]) => n + (tool === "quiet" ? 0 : row.ran), 0);
    lines.push(`This Mac carries about ${carries({ people, jobMinutes, span, quiet })} people as things go now, and ${carries({ people, jobMinutes, span, quiet: quiet / 2 })} with half the quiet turns. Counted with ${people} at work over ${hours(span)} h.`);
    if (rows.length) lines.push("Builds, tests and pictures: " + rows.map(([tool, row]) => `${tool} ${row.runs} runs, waited ${hours(row.waited)} h, ran ${hours(row.ran)} h, ${row.ended} ended at their limit`).join(". ") + ".");
  }
  const text = lines.join("\n");
  console.log(text);
  if (values.post) console.log(execFileSync(process.execPath, [join(here, "tools/crew.js"), "say", text, "--title", "The day in numbers, " + new Date().toISOString().slice(0, 10), "--kind", "finding", "--as", "foreman"], { encoding: "utf8" }));
}
