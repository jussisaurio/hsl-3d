// Builds the pages for a release, and makes the table of WGSL first if a shader has
// changed since the last one. Nobody has to think of the table any more.
//   node tools/make-words.js [--lanes 4]
// With the shaders of the last table this is `node build-pages.js` and nothing else.
// Otherwise every view of tools/program-tour.js is visited, several at a time, and those
// that fail once more alone. The records stay in a folder for these shaders, so a second
// start goes on where the first one stopped. It ends with dist-pages and a new
// gpu/words-table.json and gpu/opening-words.json. A failure leaves both old files.
import "./in-turn.js";
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, realpathSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { markOf, shippedWords } from "../gpu/shipped-words.js";
import { buildVersion, versionOf } from "./stage.js";

const { values: { lanes } } = parseArgs({ options: { lanes: { type: "string", default: "4" } } });
const start = Date.now(), table = "gpu/words-table.json", before = readFileSync(table);
const opening = "gpu/opening-words.json", previousOpening = readFileSync(opening);
const say = (text) => console.log(`${((Date.now() - start) / 1000).toFixed(0).padStart(4)} s  ${text}`);

function run(args, limit = 0) {
  return new Promise((done) => {
    const child = spawn(process.execPath, args, { stdio: ["ignore", "pipe", "pipe"] });
    let text = "";
    for (const stream of [child.stdout, child.stderr]) stream.on("data", (part) => { text += part; });
    // The tour closes its browser when it is asked to end, a stuck one has to go.
    const timers = limit ? [setTimeout(() => child.kill("SIGTERM"), limit), setTimeout(() => child.kill("SIGKILL"), limit + 5000)] : [];
    child.on("close", (code) => { timers.forEach(clearTimeout); done({ ok: code === 0, text }); });
  });
}
async function must(what, args) {
  const { ok, text } = await run(args);
  if (!ok) throw Error(`${what} failed:\n${text.slice(-3000)}`);
  say(what);
  return text;
}
// build-pages.js finishes the folder even when the opening is too heavy. The table does
// not depend on that, so it is made all the same, and the refusal comes at the end.
let heavy;
async function pages() {
  const { ok, text } = await run(["build-pages.js"]);
  heavy = text.match(/^Error: (Opening JavaScript exceeded.*)/m)?.[1];
  if (!ok && !heavy) throw Error("The pages were not built:\n" + text.slice(-3000));
  say("pages built" + (heavy ? ", but refused: " + heavy : ""));
}

try {
  await make();
} catch (error) {
  writeFileSync(table, before);
  writeFileSync(opening, previousOpening);
  console.error(`FAILED after ${((Date.now() - start) / 1000).toFixed(0)} s, the old table stays. ${error.message}`);
  process.exit(1);
}
if (heavy) console.error("FAILED, but the table is right. " + heavy);
process.exit(heavy ? 1 : 0);

async function make() {
  // A table of another translator cannot go into a build, so there is none to look at.
  if (shippedWords(".", "").usable) {
    await pages();
    if (shippedWords(".", markOf(readFileSync("dist-pages/index.html", "utf8"))).current) return say("The table fits these shaders");
  }
  const builds = join(realpathSync(tmpdir()), "hsl-words"), built = await buildVersion(versionOf("."), builds);
  const out = join(builds, markOf(readFileSync(join(built, "index.html"), "utf8")));
  mkdirSync(out, { recursive: true });
  say("The shaders have changed. Records go to " + out);
  const tour = (...args) => ["tools/program-tour.js", "--out", out, ...args];
  const names = (await must("list of views", tour("--list"))).trim().split("\n"), open = () => names.filter((name) => !existsSync(join(out, name + ".done")));
  const said = new Map();
  for (const width of [Number(lanes), 2, 1]) {
    // The two that wait for what the page prepares take longest.
    const list = open().sort((a, b) => b.endsWith("beside") - a.endsWith("beside"));
    await Promise.all(Array.from({ length: width }, async () => {
      for (let name; name = list.shift();) {
        const { ok, text } = await run(tour("--keep", builds, "--steps", "--only", "=" + name), 170000);
        said.set(name, text);
        say(`${name} ${ok ? "visited" : "failed"}, ${list.length} left`);
      }
    }));
  }
  if (open().length) throw Error(open().map((name) => `${name}:\n${said.get(name)?.slice(-600)}`).join("\n"));
  await must("table written", tour("--no-visit", "--ship"));
  // The rough houses of the first second exist only in a release.
  for (let turn = 0; ; turn++) {
    await pages();
    const text = await must("release visited", tour("--built", "dist-pages", "--compile", "--ship"));
    const lacks = text.split("\n").filter((line) => /the table lacks (?!nothing)/.test(line));
    if (!lacks.length) {
      say(text.trim().split("\n").slice(-2).join(". "));
      await must("opening recorded", ["tools/record-opening.js"]);
      return pages();
    }
    if (turn === 2) throw Error("The release still lacks programs:\n" + lacks.join("\n"));
  }
}
