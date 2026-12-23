import { build, checks, performance, prepare } from "./release-steps.js";
import { runSteps } from "./run-steps.js";

const timing = process.argv.includes("--performance");
const start = Date.now();
let failed = [], flaky = [];
// Timed steps run one at a time. Their first run after a shader change also
// fills the system's shader cache, which the retry then uses.
const stages = timing ? [[performance, 1]] : [[prepare, 1], [build, 2], [checks, 3]];
for (const [lanes, limit] of stages) {
  const result = await runSteps(lanes, { limit });
  failed.push(...result.failed);
  flaky.push(...result.flaky);
  // Browser checks need the build. Timed steps are independent.
  if (failed.length) break;
}
if (flaky.length) console.log("\nPassed on the second attempt:\n  " + flaky.map((step) => step.command).join("\n  "));
console.log(`\n${failed.length ? failed.length + " failed" : "All passed"} in ${((Date.now() - start) / 60000).toFixed(1)} min`);
process.exitCode = failed.length ? 1 : 0;
