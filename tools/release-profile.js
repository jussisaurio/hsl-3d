import assert from "node:assert/strict";
import { execFileSync, fork } from "node:child_process";
import { mkdtempSync, rmSync, symlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { collectTimings, qualify } from "../release-timing.js";

const profiles = {
  power: [4, "power-check.js"],
  desktop: [
    4,
    "trackpad-profile.js",
    "--stress",
    "--deep",
    "--monitor",
    "desktop",
  ],
  throttled: [
    4,
    "trackpad-profile.js",
    "--stress",
    "--deep",
    "--monitor",
    "--slow",
    "throttled",
  ],
  night: [12, "ride-profile.js"],
  day: [12, "ride-profile.js", "--day"],
  compactStreet: [2, "sustained-profile.js"],
  desktopStreet: [2, "sustained-profile.js", "--desktop"],
};
const name = process.argv[2];
assert(Object.hasOwn(profiles, name));
const [count, script, ...args] = profiles[name];
const pages = process.argv.includes("--pages");
if (pages) {
  assert(script !== "power-check.js", "Pages comparison requires a ride, street or trackpad profile");
  args.push("--pages");
}

function git(...args) {
  return execFileSync("git", args, { encoding: "utf8" }).trim();
}

function buildControl(dir) {
  const parent = process.env.HSL_PAGES_PARENT ?? git("rev-parse", "origin/gh-pages");
  assert(/^[0-9a-f]{40}$/.test(parent), "Missing Pages control");
  const subject = git("log", "-1", "--format=%s", parent);
  const hash = /^Deploy ([0-9a-f]{7,40})$/.exec(subject)?.[1];
  assert(hash, "Cannot identify deployed source");
  const revision = git("rev-parse", "--verify", hash + "^{commit}");
  git("merge-base", "--is-ancestor", revision, "HEAD");
  assert(
    !git("diff", "--name-only", revision, "HEAD", "--", "package-lock.json"),
    "Control requires different dependencies",
  );
  if (pages) {
    console.log("Comparing packaged Pages artifacts against", parent, revision);
    const archive = join(dir, "pages.tar");
    execFileSync("git", ["archive", "-o", archive, parent]);
    execFileSync("tar", ["-xf", archive, "-C", dir]);
    rmSync(archive);
    return dir;
  }
  console.log("Building deployed source", revision);
  const archive = join(dir, "source.tar");
  execFileSync("git", ["archive", "-o", archive, revision]);
  execFileSync("tar", ["-xf", archive, "-C", dir]);
  symlinkSync(resolve("node_modules"), join(dir, "node_modules"), "dir");
  execFileSync(
    process.execPath,
    ["node_modules/vite/bin/vite.js", "build", "--logLevel", "error"],
    { cwd: dir, stdio: "inherit" },
  );
  return join(dir, "dist");
}

// Meter the actual qualifying runs. Never substitute a later diagnostic
// comparison for a failed release or repeat a child that exited nonzero.
if (name === "desktopStreet" && process.argv.length === 3 &&
    process.env.HSL_METER_STREET === "1") {
  execFileSync("sh", ["gpu-profile.sh", "--compare", name], {
    stdio: "inherit",
    env: { ...process.env, HSL_METER_STREET: "0" },
  });
} else if (process.argv[3] === "--sample") {
  assert(process.send);
  const dir = process.argv[4];
  process.argv = [process.execPath, resolve(import.meta.dirname,script), "--gate", ...args];
  const result = await collectTimings(dir, () => import("./" + script));
  process.send(result);
} else {
  let scratch, control, trial = 0;
  const energy = process.argv.includes("--energy");
  if (energy) assert((script === "trackpad-profile.js" || script === "sustained-profile.js") && process.argv.includes("--compare") && process.env.HSL_GPU_TRACE_DIR);
  async function run(reference) {
    if (reference && !control) {
      scratch = mkdtempSync(join(tmpdir(), "hsl-control-"));
      control = buildControl(scratch);
    }
    console.log("Release profile", name, reference ? "deployed" : "candidate");
    const report = await new Promise((resolve, reject) => {
      const child = fork(import.meta.filename, [
        name,
        "--sample",
        reference ? control : pages ? "dist-pages" : "dist",
        ...(pages ? ["--pages"] : []),
      ], energy && script === "sustained-profile.js" ? {
        env: { ...process.env, HSL_STREET_TRIAL: name+"-"+(++trial)+"-"+(reference?"control":"candidate") }
      } : {});
      let report;
      child.once("message", (data) => {
        report = data;
      });
      child.once("error", reject);
      child.once("close", (code, signal) => {
        if (code === 0 && report) resolve(report);
        else
          reject(
            Error(
              name + " failed or missing measurements: " + (signal ?? code),
            ),
          );
      });
    });
    if (energy && script === "trackpad-profile.js") {
      // Read only after Chrome closes, before the next trial replaces the CSV.
      const { trackpadEnergy } = await import("../gpu-residency.js");
      trackpadEnergy(process.env.HSL_GPU_TRACE_DIR, name, ++trial, reference);
    }
    return report;
  }
  try {
    await qualify(run, count, console.log, pages || process.argv.includes("--compare"));
  } finally {
    if (scratch) rmSync(scratch, { recursive: true, force: true });
  }
}
