// What a release must prove. Steps in one lane share a port or depend on the
// step before. Each Node test runs once, in the offline suite. Timing lives
// in `performance`, which needs a quiet machine and does not block a release.
export const prepare = [
  ["node compile-entrances.js", "node compile-walker.js"],
];
export const build = [
  ["npm run test:offline"],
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
  [browser("grove-transition.js"), browser("tile-grid-check.js")],
  // Port 4197
<<<<<<< HEAD
  [...["station", "landmarks", "signals", "harbor"].map((name) => browser("color-check.js --" + name)), browser("terrain-stream-check.js")],
  [browser("survey-batch-check.js"), browser("canvas-check.js"), browser("overview-ride-check.js"), browser("pages-check.js")],
  // Without WebGPU, and when the graphics card goes away. Any free port
  [browser("refusal-check.js"), browser("lost-card-check.js")],
||||||| dbb1cee2
  [...["station", "landmarks", "signals", "harbor"].map((name) => browser("color-check.js --" + name)), browser("terrain-stream-check.js")],
  [browser("survey-batch-check.js"), browser("canvas-check.js"), browser("overview-ride-check.js"), browser("pages-check.js")],
=======
  // color-check.js and overview-ride-check.js are out until they can judge a
  // picture of WebGPU, see tasks/checks-on-webgpu.md.
  [browser("terrain-stream-check.js")],
  [browser("survey-batch-check.js"), browser("canvas-check.js"), browser("pages-check.js")],
>>>>>>> r8/christmas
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
