// What has to be run for the files you changed, before you hand in.
//   node tools/hand-in.js                 lists tests and release checks, runs nothing
//   node tools/hand-in.js --run           runs the tests and the architecture check
//   node tools/hand-in.js --run --browser also builds the pages and runs the release checks
//   --base <commit>                       compare with this, r8/christmas or main otherwise
// The changes are those since your branch left the base, and what is not committed yet.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
import { checks, prepare } from "./release-steps.js";
import { runSteps } from "./run-steps.js";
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
  "terrain-stream-check.js": /terrain|ground|surface|region|survey|tile|municipal|plots|opening|loading|title|index\.html|main\.js|world\.js/,
  "overview-ride-check.js": /overview|ride|camera|navigation|region|metro|vehicles/,
  "color-check.js": /colou?r|paint|shader|^gpu\/|palette|station|signal|landmark|monument|harbor|concourse|optics|light/,
  "phone-budget-check.js": drawn,
  "pages-check.js": /^public\/|^plots\/|plot|asset|^build-pages|^vite\.config|pages|worker|boot/,
  "refusal-check.js": /^gpu\/|^index\.html|title|device|renderer|^build-pages/,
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

async function main() {
  const { values } = parseArgs({ options: { base: { type: "string" }, run: { type: "boolean" }, browser: { type: "boolean" } } });
  const base = values.base ?? ["r8/christmas", "main"].find((name) => { try { return git("rev-parse", "--verify", "--quiet", name); } catch { return false; } });
  const files = changedFiles(base), behind = git("rev-list", "HEAD.." + base).length;
  console.log(`${files.length} files changed since ${base}${behind ? `, which has moved on by ${behind} commits: merge it before the last measurement` : ""}`);
  if (!files.length) return;
  const plan = inventory(), { direct, next } = nearTests(files, plan.offline);
  const quick = quickChecks(plan), tests = [...new Set([...quick, ...direct, ...next])].sort(), steps = releaseChecks(files);
  console.log(`\nTests: ${direct.length} name a changed file, ${next.length} a module that uses one, and the ${quick.length} quick checks. ${tests.length} files in all.`);
  for (const test of direct) console.log("  " + test);
  console.log(`\nRelease checks that these files can break: ${steps.length} of ${checks.flat().length}`);
  for (const step of steps) console.log("  " + step);
  if (files.some((file) => /\.m?js$/.test(file) && existsSync(file) && /void main\s*\(|@fragment|@compute|onBeforeCompile/.test(readFileSync(file, "utf8")) && !/^(tests|tools)\//.test(file)))
    console.log("\nA file with shaders has changed. Say so when you hand in: if a text differs, the release needs a new table.");
  if (!values.run) return console.log("\nNothing was run. Add --run, and --browser for the release checks.");
  // Tests one step at a time: others work on this machine too.
  const all = [["npm run --silent architecture"], [`node --experimental-sqlite --test --test-concurrency=2 ${tests.join(" ")}`]];
  let { failed } = await runSteps(all, { limit: 1, retry: false });
  if (values.browser && steps.length && !failed.length) {
    ({ failed } = await runSteps([[...prepare.flat(), "npm run build:pages", "npm run build", ...steps]], { limit: 1 }));
  }
  console.log(failed.length ? `\n${failed.length} failed. Not ready to hand in.` : `\nAll passed. ${values.browser ? "" : "The release checks above were not run. "}Name them and the commit when you hand in.`);
  process.exitCode = failed.length ? 1 : 0;
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
