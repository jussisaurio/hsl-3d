import { execFileSync } from "node:child_process";
// What a release must prove. Steps in one lane share a port or depend on the
// step before. Each Node test runs once, in the offline suite. Timing lives
// in `performance`, which needs a quiet machine and does not block a release.
export const prepare = [
  ["node compile-entrances.js", "node compile-walker.js"],
];
// HSL_TESTED names the commit on which the offline suite has just passed. The same
// commit without changes is not tested a second time.
const git = (...words) => execFileSync("git", words, { encoding: "utf8" }).trim();
export const tested = (hash = process.env.HSL_TESTED, ask = git) => !!hash && ask("rev-parse", "HEAD") === hash && !ask("status", "--porcelain");
export const build = [
  ...tested() ? [] : [["npm run test:offline"]],
  ["npm run build:pages", "npm run build"],
];
const browser = (name) => "node tools/" + name;
export const checks = [
  [
    "npm run test:packed",
    ...["opening-budget", "window-records", "regional-pack", "fleet-buffers", "harbor"]
      .map((name) => `node tests/${name}.test.js --pages`),
    browser("crowd-profile.js --check"),
    browser("display-check.js"),
  ],
  // Port 4198
  [browser("route-pages-check.js"), browser("replay-pages-check.js")],
  // Port 4196
  [browser("grove-transition.js"), browser("tile-grid-check.js"), browser("tile-store-check.js")],
  // Port 4197
  [browser("terrain-stream-check.js"), browser("overview-ride-check.js")],
  // Any free port. In two parts, because together they load eight cities at once
  [browser("color-check.js --station"), browser("color-check.js --landmarks --signals --harbor"), browser("phone-budget-check.js")],
  [browser("pages-check.js")],
  // Without WebGPU, when the graphics card goes away, and when a tile fails halfway. Any free port
  [browser("refusal-check.js"), browser("lost-card-check.js"), browser("kept-check.js"), browser("tile-recovery-check.js")],
];
const profile = (name) => `node tools/release-profile.js ${name}`;
export const performance = [[
  "npm run build",
  ...["power", "desktop", "throttled", "night", "day", "compactStreet", "desktopStreet"].map(profile),
  browser("regional-profile.js"),
  browser("sustained-profile.js --desktop --allocation-budget"),
  browser("sustained-profile.js --allocation-budget"),
  "node perf-lab.js --mirror-pair --short",
  browser("track-benchmark.js --check"),
  "npm run build:pages",
  ...["--webkit", "", "--pan", "--constrained", "--constrained --pan", "--http2 --worker-cache --pages-cache"]
    .map((flags) => browser("mobile-profile.js " + flags).trim()),
]];
