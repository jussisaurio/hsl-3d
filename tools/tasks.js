// The backlog: one file per task in tasks/. Prints the board, or fails on a
// file that breaks the format. `node tools/tasks.js [status or area]...`
import { readFileSync, readdirSync } from "node:fs";
import { pathToFileURL } from "node:url";

export const statuses = ["active", "review", "ready", "idea", "done", "dropped"];
export const priorities = ["critical", "high", "medium", "low"];
const folder = new URL("../tasks/", import.meta.url);

export function parseTask(name, text) {
  const [head, ...body] = text.split("\n\n");
  const [title, ...lines] = head.split("\n");
  const task = { name, title: title.replace(/^# /, ""), body: body.join("\n\n").trim() };
  for (const line of lines) {
    const [, key, value] = line.match(/^(\w+): (.+)$/) ?? [];
    if (!key) throw Error(`${name}: cannot read "${line}"`);
    task[key] = value;
  }
  const fail = (what) => { throw Error(`${name}: ${what}`); };
  if (!title.startsWith("# ")) fail("the first line is not a title");
  if (!statuses.includes(task.status)) fail(`status is not one of ${statuses.join(", ")}`);
  if (!priorities.includes(task.priority)) fail(`priority is not one of ${priorities.join(", ")}`);
  if (!task.area) fail("no area");
  if (["active", "review"].includes(task.status) && !task.branch) fail(`${task.status} without a branch`);
  if (!["idea", "dropped"].includes(task.status) && !/^Done when: \S/m.test(task.body)) fail('no "Done when:" line');
  if (task.status === "dropped" && !/^Dropped: \S/m.test(task.body)) fail('no "Dropped:" line with the reason');
  return task;
}

export function readTasks(at = folder) {
  return readdirSync(at).filter((file) => file.endsWith(".md") && file !== "README.md")
    .map((file) => parseTask(file.slice(0, -3), readFileSync(new URL(file, at), "utf8")))
    .sort((a, b) => statuses.indexOf(a.status) - statuses.indexOf(b.status) ||
      priorities.indexOf(a.priority) - priorities.indexOf(b.priority) || a.name.localeCompare(b.name));
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const wanted = process.argv.slice(2);
  let status;
  for (const task of readTasks()) {
    if (!wanted.every((word) => word === task.status || word === task.area || word === task.priority)) continue;
    if (task.status !== status) console.log(`\n${(status = task.status).toUpperCase()}`);
    console.log(`  ${task.priority.padEnd(8)} ${task.name.padEnd(26)} ${task.title}${task.branch ? `  [${task.branch}]` : ""}`);
  }
}
