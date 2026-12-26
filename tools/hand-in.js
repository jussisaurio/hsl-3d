// The one command before a hand-in: is the base merged, which tests and release checks can
// your files break, run them, and print the text for the hand-in.
//   node tools/hand-in.js [--sees "what a visitor sees"] [--weak "what is weak"]
//   node tools/hand-in.js --list           only says what it would run
//   node tools/hand-in.js --show <commit>  for whoever merges: the result for that commit
//   --base <commit>                        compare with this, r8/christmas or main otherwise
// Exit code 0 means ready to merge.
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync, realpathSync } from "node:fs";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
import { checks, prepare } from "./release-steps.js";
import { execute, runSteps } from "./run-steps.js";
import { inventory, quickChecks } from "./test-plan.js";

// Which release checks can fail because of which files. Each check of
// release-steps.js needs a line here, tests/hand-in.test.js looks after that.
const drawn = /^(?!tests\/|tools\/|tasks\/|backend\/|bake).*\.(m?js|bin|json)$/;
export const reasons = {
  "test:packed": /route|metro-stations|^public\/|codec|pack|compile|window-records/,
  "opening-budget.test.js": /^index\.html|^build-pages|^vite\.config|(^|\/)(main|world|boot-assets|opening[^/]*|start|detail-index|asset-index|asset-url)\.js$/,
  "window-records.test.js": /window|detail-index|municipal|facade|pack/,
  "regional-pack.test.js": /region/,
  "fleet-buffers.test.js": /fleet|vehicle|coach|cabin|carriage|metro-model|metro-mesh|train|tram|bus|fingerprints|car-model|pedestrian/,
  "harbor.test.js": /harbor|harbour|surface|terrain|jetty|ferry/,
  "crowd-profile.js": /crowd|walk|pedestrian|foot-traffic|street-population|passengers|folk|mirror|from-above|visibility/,
  "display-check.js": /pacing|energy|renderer|optics|main\.js/,
  "route-pages-check.js": /route|metro-stations|^build-pages|asset-|data-/,
  "replay-pages-check.js": /replay|recor|ride|feed|asset-|^build-pages/,
  "grove-transition.js": /(?<!s)tree|vegetation|grove|crown|canopy|branch|trunk|leaf/,
  "tile-grid-check.js": /tile|municipal|survey|facade|textures|packed|early|bitmap/,
  "tile-store-check.js": /tile|municipal|survey|packet|asset-index/,
  "terrain-stream-check.js": /terrain|ground|surface|region|survey|tile|municipal|plots|opening|loading|title|index\.html|main\.js|world\.js/,
  "overview-ride-check.js": /overview|ride|camera|navigation|region|metro|vehicles/,
  "color-check.js": /colou?r|paint|shader|^gpu\/|palette|station|signal|landmark|monument|harbor|concourse|optics|light/,
  "phone-budget-check.js": drawn,
  "pages-check.js": /^public\/|^plots\/|plot|asset|^build-pages|^vite\.config|pages|worker|boot/,
  "refusal-check.js": /^gpu\/|^index\.html|title|device|renderer|^build-pages/,
  "kept-check.js": /^gpu\/|kept-draws|aerial-cache|survey-view|behind-houses|lit-shader|material|monument|landmark|harbor|moorings|vegetation|church/,
  "lost-card-check.js": /^gpu\/|renderer|optics|main\.js|device|suspension|dispose/,
  "tile-recovery-check.js": /tile|municipal|survey|plots|early|uploads|world\.js/,
};
const nameOf = (step) => Object.keys(reasons).find((name) => step.includes(name));
export function releaseChecks(files) {
  const steps = checks.flat(), without = steps.filter((step) => !nameOf(step));
  if (without.length) throw Error("tools/hand-in.js does not know what touches: " + without.join(", "));
  return steps.filter((step) => files.some((file) => reasons[nameOf(step)].test(file)));
}

// A test is near a file when it names it, or names a module that does.
// Any quoted path counts, so workers and data files are found as well.
export function mentions(file, root = ".") {
  const found = new Set(), text = readFileSync(join(root, file), "utf8");
  for (const [, , path] of text.matchAll(/(["'`])([\w./-]+\.\w+)\1/g))
    for (const target of [join(dirname(file), path), join(path)])
      if (!target.startsWith("..") && target !== file && existsSync(join(root, target))) found.add(target);
  return found;
}
export function nearTests(files, tests, look = mentions) {
  const changed = new Set(files), seen = new Map(), at = (file) => {
    if (!seen.has(file)) seen.set(file, /\.m?js$/.test(file) ? look(file) : new Set());
    return seen.get(file);
  };
  const direct = [], next = [];
  for (const test of tests) {
    const named = [...at(test)];
    if (changed.has(test) || named.some((file) => changed.has(file))) direct.push(test);
    else if (named.some((file) => [...at(file)].some((other) => changed.has(other)))) next.push(test);
  }
  return { direct, next };
}

const git = (...words) => execFileSync("git", words, { encoding: "utf8", maxBuffer: 1e8 }).split("\n").filter(Boolean);
export function changedFiles(base) {
  const [fork] = git("merge-base", base, "HEAD");
  return [...new Set([...git("diff", "--name-only", fork), ...git("ls-files", "--others", "--exclude-standard")])].sort();
}

// What tools/phone-budget-check.js counted: the triangles of a street beside their limit, and the
// limits that leave so much room that the next change could fill it unseen.
export function budgetLines(said) {
  // After a second attempt both are in the text, the last one counts.
  said = said.split("--- second attempt ---").at(-1);
  const street = [], loose = said.split(/^Limits more than .*$/m)[1]?.match(/^  \S.*$/gm) ?? [];
  let scene = "";
  for (const line of said.split("\n")) {
    const row = line.match(/^  triangles +([\d,]+) +limit (none|[\d,]*\d)/);
    if (row && scene.startsWith("street")) street.push(`${scene} ${row[1]} of ${row[2]}`);
    else if (/^\S/.test(line)) scene = line.trim();
  }
  return [...street.length ? ["Triangles on a phone: " + street.join("; ")] : [], ...loose.length ? ["Limits with too much room: " + loose.map((line) => line.trim()).join("; ")] : []];
}

// What is written into the post, from the results alone. Lines with ... are for a person.
export function report({ commit, branch, base, files, behind, uncommitted, results, opening, budget = [], table, sees, weak }) {
  const failed = results.filter(({ ok }) => !ok), flaky = results.filter(({ ok, attempts }) => ok && attempts > 1);
  const wrong = [
    ...uncommitted ? [`${uncommitted} files are not committed`] : [],
    ...behind ? [`${base} has moved on by ${behind} commits, merge it`] : [],
    ...failed.map(({ command }) => "failed: " + command),
  ];
  const text = [
    `${wrong.length ? "NOT READY" : "Ready to merge"}: ${branch} ${commit.slice(0, 8)}, on ${base}, ${files.length} files.`,
    ...wrong.map((line) => "  " + line),
    "What a visitor sees: " + (sees ?? "..."),
    "What is weak or not seen: " + (weak ?? "..."),
    `Run: ${results.map(({ command, ok, attempts }) => command + (ok ? attempts > 1 ? " (second attempt)" : "" : " FAILED")).join(", ")}.`,
    ...opening ? [opening] : [],
    ...budget,
    `Shaders: ${table}`,
  ];
  if (flaky.length) text.push("Flaky here: " + flaky.map(({ command }) => command).join(", "));
  return { ready: !wrong.length, text: text.join("\n") };
}

// A base that has moved on matters when it touches the same files or does not merge.
// Otherwise nobody would ever be ready while others hand in as well.
export function collision(base, files, ask = git) {
  const [fork] = ask("merge-base", base, "HEAD"), theirs = new Set(ask("diff", "--name-only", fork, base));
  const both = files.filter((file) => theirs.has(file));
  if (both.length) return "changes the same files: " + both.slice(0, 5).join(", ");
  try { ask("merge-tree", "--write-tree", "HEAD", base); } catch { return "does not merge without conflicts"; }
}

async function main() {
  const { values } = parseArgs({ options: { base: { type: "string" }, list: { type: "boolean" }, show: { type: "string" }, sees: { type: "string" }, weak: { type: "string" } } });
  const common = git("rev-parse", "--path-format=absolute", "--git-common-dir")[0], folder = join(dirname(common), ".crew/hand-ins");
  if (values.show) {
    const file = join(folder, git("rev-parse", values.show)[0] + ".txt");
    if (!existsSync(file)) { console.log("Nobody ran tools/hand-in.js on this commit"); process.exitCode = 1; return; }
    const text = readFileSync(file, "utf8");
    console.log(text);
    process.exitCode = text.startsWith("Ready") ? 0 : 1;
    return;
  }
  const base = values.base ?? ["r8/christmas", "main"].find((name) => { try { return git("rev-parse", "--verify", "--quiet", name); } catch { return false; } });
  const commit = git("rev-parse", "HEAD")[0], branch = git("rev-parse", "--abbrev-ref", "HEAD")[0];
  const files = changedFiles(base), behind = git("rev-list", "HEAD.." + base).length, uncommitted = git("status", "--porcelain").length;
  if (!files.length) return console.log("Nothing has changed since " + base);
  const plan = inventory(), { direct, next } = nearTests(files, plan.offline), scripts = files.filter((file) => file.endsWith(".sh") && existsSync(file));
  const tests = [...new Set([...quickChecks(plan), ...direct, ...next])].sort(), steps = releaseChecks(files);
  const app = steps.length > 0 || files.some((file) => drawn.test(file) || file === "index.html");
  console.log(`${files.length} files since ${base}. ${tests.length} test files, ${direct.length} of them name a changed file:`);
  for (const test of direct) console.log("  " + test);
  console.log(`Release checks they can break, ${steps.length} of ${checks.flat().length}:`);
  for (const step of steps) console.log("  " + step);
  if (values.list) return;
  // The cheap and certain first, so that one hears of them at once.
  const clash = behind && collision(base, files);
  if (clash || uncommitted) {
    console.log(`\nSTOP. ${uncommitted ? uncommitted + " files are not committed. " : ""}${clash ? `${base} has moved on and ${clash}. git merge ${base}` : ""}`);
    process.exitCode = 1;
    return;
  }
  // The rest needs the machine. .crew/queue names the script that hands out turns.
  const queue = join(dirname(common), ".crew/queue");
  if (!process.env.HSL_QUEUED && !process.env.HSL_TURN && existsSync(queue)) {
    console.log("\nNow in the queue for builds and tests.");
    process.exitCode = spawnSync(readFileSync(queue, "utf8").trim(), ["node", "tools/hand-in.js", ...process.argv.slice(2)], { stdio: "inherit", env: { ...process.env, HSL_QUEUED: "1" } }).status ?? 1;
    return;
  }
  // Tests and checks one step at a time: others work on this machine too.
  // On a busy machine all quick checks together need more than the four minutes of a release step.
  // One check alone needs a minute at most. Two browsers that hung on 26 December held up the crew for ten.
  const patience = (command) => /^node tools\//.test(command) ? 180000 : 600000;
  const run = async (lane, retry = false) => (await runSteps([lane], { limit: 1, retry, run: (command, env) => execute(command, env, patience(command)), log: (line) => line.startsWith("\nFAILED") || console.log(line.slice(0, 120)) })).results, results = [];
  const quick = ["npm run --silent architecture", ...["tools/clean-check.js"].filter((file) => existsSync(file)).map((file) => "node " + file),
    // Reads the whole backlog, which no import leads to.
    "node --test tests/tasks.test.js",
    ...scripts.length ? ["node tools/script-lint.js " + scripts.join(" ")] : []];
  results.push(...await run(quick));
  const command = `node --experimental-sqlite --test --test-concurrency=2 ${tests.join(" ")}`;
  results.push(...(await run([command])).map((result) => ({ ...result, command: tests.length + " test files" })));
  let opening, table = "no file of the app changed";
  if (app && results.every(({ ok }) => ok)) {
    const [built] = await run(["npm run build:pages"]), said = readFileSync(built.file, "utf8");
    results.push(built);
    opening = said.match(/^Opening JavaScript.*$/m)?.[0];
    table = /Some shaders have changed|gpu\/wgsl\.js has changed/.test(said) ? "a text changed, the release needs a new table" : "the table still fits";
    if (built.ok && steps.length) results.push(...await run([...prepare.flat(), "npm run build", ...steps], true));
  }
  const counted = results.find(({ command, file }) => file && command.includes("phone-budget-check")), budget = counted ? budgetLines(readFileSync(counted.file, "utf8")) : [];
  // Whoever goes on working in the folder meanwhile has tested something else.
  if (git("rev-parse", "HEAD")[0] !== commit || git("status", "--porcelain").length) results.push({ command: "the folder stayed as it was during the run", ok: false, attempts: 1 });
  const { ready, text } = report({ commit, branch, base, files, behind: clash ? behind : 0, uncommitted, results, opening, budget, table, sees: values.sees, weak: values.weak });
  for (const { ok, file, command } of results) if (!ok && file) console.log(`\n${command}\n${readFileSync(file, "utf8").split("\n").slice(1).filter((line) => /^not ok|rror|ENDED|Timed out|FAIL|:\d+ /.test(line)).slice(0, 12).join("\n")}\n  all of it: ${file}`);
  mkdirSync(folder, { recursive: true });
  writeFileSync(join(folder, commit + ".txt"), text + "\n");
  console.log("\n" + text);
  process.exitCode = ready ? 0 : 1;
}
if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href) await main();
