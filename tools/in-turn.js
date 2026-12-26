// On the crew's shared computer whatever works for more than a moment takes its turn, or it
// spoils the times of whoever measures. Importing this file first does that: started without
// work.sh, slot.sh or quiet.sh, the program starts again through work.sh. Anywhere else, in
// another checkout, on another computer or in CI, it does nothing.
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

// The main checkout holds .crew/queue, a file with the path of work.sh.
export function queueOf(folder) {
  for (let at = resolve(folder); ; at = dirname(at)) {
    const git = join(at, ".git");
    if (existsSync(git)) {
      let main = at;
      try { main = readFileSync(git, "utf8").match(/^gitdir: (.*)[/\\]\.git[/\\]worktrees[/\\]/)?.[1] ?? at; } catch {} // a folder: the main checkout itself
      const file = join(main, ".crew/queue"), queue = existsSync(file) && readFileSync(file, "utf8").trim();
      return queue && existsSync(queue) ? queue : undefined;
    }
    if (dirname(at) === at) return;
  }
}
// The scripts set HSL_TURN. Older ones do not, so look at who started this as well.
export function belowQueue(pid, list) {
  const up = new Map(list.trim().split("\n").map((line) => line.match(/^\s*(\d+)\s+(\d+)\s+(.*)$/)).filter(Boolean).map(([, id, parent, command]) => [id, { parent, command }]));
  for (let at = up.get(String(pid)), n = 0; at && n < 60; at = up.get(at.parent), n++) if (/\/(work|slot|quiet)\.sh(\s|$)/.test(at.command)) return true;
  return false;
}
if (!process.env.HSL_TURN && !process.env.CI && process.argv[1]) {
  const queue = queueOf(import.meta.dirname);
  if (queue && !belowQueue(process.pid, spawnSync("ps", ["-axo", "pid=,ppid=,command="], { encoding: "utf8", maxBuffer: 1e8 }).stdout ?? "")) {
    console.error("This computer is shared, so this waits for its turn through work.sh: " + process.argv.slice(1).join(" ").slice(0, 150));
    const { status } = spawnSync(queue, [process.execPath, ...process.execArgv, ...process.argv.slice(1)], { stdio: "inherit", env: { ...process.env, HSL_TURN: "1" } });
    process.exit(status ?? 1);
  }
}
