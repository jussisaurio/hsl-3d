import { spawnSync } from "node:child_process";
import { inventory } from "./test-plan.js";

const plan = inventory();
const [group, format] = process.argv.slice(2);
function run(command, args) {
  const result = spawnSync(command, args, { stdio: "inherit" });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}
if (group === "inventory") {
  if (format === "--json") console.log(JSON.stringify(plan, null, 2));
  else
    for (const [name, files] of Object.entries(plan))
      console.log(name, files.length);
} else {
  if (!["offline", "packed", "python"].includes(group) || !plan[group].length)
    throw Error("Unknown or empty test group: " + group);
  console.log(group, "test files", plan[group].length);
  if (group === "python") {
    for (const path of plan.python) run("python3", [path]);
  } else {
    // Packed geometry comparisons can each hold the city in memory.
    const concurrency = group === "packed" ? 1 : 3;
    run(process.execPath, [
      "--experimental-sqlite",
      "--test",
      "--test-concurrency=" + concurrency,
      ...plan[group],
    ]);
  }
}
