import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Work in source archives too. Avoid generated output, dependencies,
// developer environments and symlinks to other projects.
const ignored = new Set([
  "node_modules",
  "dist",
  "dist-pages",
  "previews",
  "__pycache__",
]);
const network = new Set([
  "tools/alerts-worker-check.js",
  "tools/journey-worker-check.js",
  "tools/cab-radio-live.js",
  "tools/hfp-verify.js",
]);
const browser = new Set([
  "tools/gl-proof.js",
  "tools/grove-transition.js",
  "tools/stop-visibility.js",
  "tools/street-audit.js",
  "tools/tile-compare.js",
]);
const profiles = new Set([
  "perf-lab.js",
  "tools/display-clock.js",
  "tools/idle-compare.js",
  "tools/cold-pan.js",
  "tools/ride-stalls.js",
]);

// Classify entry points, never import one to discover its dependencies.
// Browser checks can require a built site, a fixture or a live endpoint.
// Inventory is read-only. Only the three test groups have batch runners.
export function suiteFor(path) {
  if (/\.test\.[cm]?js$/.test(path))
    return path.startsWith("tests/packed/") ? "packed" : "offline";
  if (/(?:^|\/)test_[^/]+\.py$|_test\.py$/.test(path)) return "python";
  if (network.has(path)) return "network";
  if (
    profiles.has(path) ||
    /^tools\/.*-(profile|benchmark|cost)\.m?js$/.test(path)
  )
    return "performance";
  if (
    browser.has(path) ||
    (path !== "tools/opening-cache-check.js" &&
      /^(tools\/(?:[^/]+-)?check|[^/]+\/check)\.m?js$/.test(path))
  )
    return "browser";
}

export function inventory(root = ".") {
  const groups = {
    offline: [],
    packed: [],
    python: [],
    browser: [],
    network: [],
    performance: [],
  };
  function scan(dir) {
    for (const entry of readdirSync(join(root, dir), { withFileTypes: true })) {
      const { name } = entry;
      if (name.startsWith(".") || ignored.has(name)) continue;
      const path = dir ? dir + "/" + name : name;
      if (entry.isDirectory()) scan(path);
      else if (entry.isFile()) {
        const suite = suiteFor(path);
        if (suite) groups[suite].push(path);
      }
    }
  }
  scan("");
  for (const files of Object.values(groups)) files.sort();
  return groups;
}

// The quick checks say so in their first line, so that there is no list which
// everybody edits. Returns the paths of `plan.offline` that carry the mark.
export const quickMark = "// One of the quick checks: npm run test:contracts";
export const quickChecks = (plan, root = ".") =>
  plan.offline.filter((path) => readFileSync(join(root, path), "utf8").split("\n", 1)[0].trimEnd() === quickMark);
