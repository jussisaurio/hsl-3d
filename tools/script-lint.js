// Finds in shell scripts what has cost others hours, before they run.
//   node tools/script-lint.js <script or folder>...
// Exit code 1 when something is found. `# lint: ok` at the end of a line lets it pass.
import { readFileSync, readdirSync, statSync, realpathSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const rules = [
  ["RELEASE", /(^|[\s;&(])(export\s+)?RELEASE=1\b/, "RELEASE=1 goes past the queue and spoils the times of others. Leave it out: quiet.sh sets it for its own commands."],
  ["endless", /tail\s+-f\s+\/dev\/null|sleep\s+infinity/, "This never ends. Wait for the thing itself, with a limit: timeout 600 bash -c 'until test -e FILE; do sleep 2; done'"],
  ["glob", /--(include|exclude)(-dir)?=[^'"\s]*[*?]/, "zsh stops when a pattern matches no file. Quote it: --include='*.js'"],
  ["port", /--port[= ]5300\b/, "Port 5300 is the forum's. Take another one, or 0 for any."],
];
const strip = (line) => line.replace(/(^|\s)#.*$/, "$1");
export function lint(text) {
  const found = [], lines = text.split("\n");
  lines.forEach((full, index) => {
    if (/#\s*lint: ok/.test(full)) return;
    const line = strip(full);
    for (const [rule, pattern, advice] of rules) if (pattern.test(line)) found.push({ line: index + 1, rule, advice });
    const loop = line.match(/\b(while|until)\s+(.*?);?\s*do\b/);
    if (!loop) return;
    // The body: from here to the first line that closes the loop.
    const end = lines.findIndex((other, at) => at >= index && /\bdone\b/.test(strip(other)));
    const body = lines.slice(index, end < 0 ? undefined : end + 1).map(strip).join("\n");
    if (/\btimeout\b/.test(line) || /\b(break|exit|return)\b/.test(body)) return;
    if (/^(true|:|\[ 1 \])$/.test(loop[2].trim())) found.push({ line: index + 1, rule: "endless", advice: "A loop without an end. Count the rounds: for i in $(seq 300); do ... && break; sleep 2; done" });
    else if (/\bsleep\b/.test(body) && !/-lt|-le|-gt|\bread\b/.test(loop[2])) found.push({ line: index + 1, rule: "unbounded", advice: "This waits for ever if the thing never comes. Count the rounds: for i in $(seq 300); do ... && break; sleep 2; done" });
  });
  return found;
}

if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href) {
  const files = process.argv.slice(2).flatMap((path) => statSync(path).isDirectory() ? readdirSync(path).filter((name) => name.endsWith(".sh")).map((name) => join(path, name)) : [path]);
  let count = 0;
  for (const file of files) for (const { line, rule, advice } of lint(readFileSync(file, "utf8"))) { count++; console.log(`${file}:${line}  ${rule}  ${advice}`); }
  console.log(count ? `${count} found in ${files.length} scripts` : `${files.length} scripts, nothing found`);
  process.exitCode = count ? 1 : 0;
}
