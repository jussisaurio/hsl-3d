// Moves everything that only prepares data into bake/: bake-*, compile-*, fit-*,
// bake.js and all Python of the root. Repairs imports, paths and every mention.
// For one use, see tasks/architecture-review.md, and gone with the commit it makes.
//   node tools/move-bakes.js            says what it would do
//   node tools/move-bakes.js --write    does it, checks itself, commits nothing
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { parseAst } from "vite";

const git = (...args) => execFileSync("git", args, { encoding: "utf8", maxBuffer: 1 << 28 });
const writing = process.argv.includes("--write"), own = "tools/move-bakes.js", guard = "tests/bake-folder.test.js";
if (writing && git("status", "--porcelain", "--untracked-files=no").trim()) throw Error("Commit first, this rewrites many files");
const tracked = git("ls-files").trim().split("\n");
const belongs = (f) => !f.includes("/") && (/^(bake|compile|fit)-.*\.(m?js|cjs|py)$|\.py$/.test(f) || f === "bake.js" || f === "city_decode.cjs");
const moved = new Map(tracked.filter(belongs).map((f) => [f, "bake/" + f]));
if (!moved.size) throw Error("Nothing left to move");
const place = (f) => moved.get(f) ?? f;
const isCode = (f) => /\.(m?js|cjs)$/.test(f);
const texts = tracked.filter((f) => f !== own && !/^public\//.test(f) && /\.(m?js|cjs|py|md|json|html|sh|toml|ya?ml|css)$/.test(f) && f !== "package-lock.json");

// Import specifiers and other paths that begin at the file they stand in.
const steps = /((?:\bfrom|\bimport)\s*\(?\s*|new URL\(\s*)(["'`])(\.{1,2}\/[^"'`]*)\2/g;
const nameList = [...moved.keys()].sort((a, b) => b.length - a.length).map((f) => f.replace(/[.]/g, "\\.")).join("|");
const mention = new RegExp(`(?<![\\w./-])(${nameList})(?![\\w-]|\\.\\w)`, "g");
const command = new RegExp(`(\\b(?:node|uv run|python3?) (?:-\\S+ )*)(${nameList})(?![\\w-])`, "g");
const linked = new RegExp(`(\\]\\()(?:\\./)?(${nameList})(?=[)#])`, "g");

function rewrite(f, text) {
  const at = dirname(f), to = dirname(place(f)), inside = moved.has(f);
  if (isCode(f)) {
    text = text.replace(steps, (all, before, quote, path) => {
      const [, plain, rest] = /^([^?$]*)(.*)$/s.exec(path), slash = plain.endsWith("/") ? "/" : "";
      const target = join(at, plain).replace(/\/$/, "");
      if (!inside && !moved.has(target)) return all;
      const next = relative(to, place(target)).replaceAll("\\", "/");
      return before + quote + (next.startsWith(".") ? next : "./" + next) + slash + rest + quote;
    });
    // A path in a variable begins at the root of the project, as before.
    if (inside) text = text.replace(/new URL\((\w+), import\.meta\.url\)/g, 'new URL($1, new URL("../", import.meta.url))');
    text = text.replaceAll('process.cwd() + "/compile-detail.js"', 'process.cwd() + "/bake/compile-detail.js"');
  }
  if (f.endsWith(".py")) {
    if (inside) text = text.replaceAll("Path(__file__).parent", "Path(__file__).parent.parent").replaceAll("Path(__file__).with_name(", "Path(__file__).parent.with_name(");
    else text = text.replaceAll("sys.path.insert(0, str(Path(__file__).resolve().parents[1]))", 'sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "bake"))').replaceAll("PYTHONPATH=.", "PYTHONPATH=bake");
  }
  if (f === "tools/corridors/README.md") text = text.replace('PYTHONPATH="$PWD:', 'PYTHONPATH="$PWD/bake:');
  // The start page says in words where the bakes lie.
  if (f === "ARCHITECTURE.md") text = text.replace("the older and larger part, and the bake scripts |", "the older and larger part |\n| `bake/` | What prepares data: `bake-*`, `compile-*`, `fit-*` and the Python for the city's own models. Run them from the root. The record below names them without the folder |").replace("Scripts called `bake-*` turn", "The scripts in `bake/` turn");
  if (f.endsWith(".md") && at === ".") text = text.replace(linked, "$1bake/$2");
  // Rewriting what nobody runs would only meet the open branches: the long record
  // of ARCHITECTURE.md stays as it is, and a comment in the app keeps the bare
  // name, unless it is a command. A search still finds both.
  if (f === "ARCHITECTURE.md") {
    const cut = text.indexOf("\n## Decision");
    return text.slice(0, cut).replace(mention, "bake/$1") + text.slice(cut);
  }
  const cut = isCode(f) && !inside && !/^(tests|tools)\//.test(f) && f !== "build-pages.js" ? 0 : text.length;
  return text.slice(0, cut).replace(mention, "bake/$1") + text.slice(cut).replace(command, "$1bake/$2");
}
// Local paths of the code that lead nowhere, as "file: path".
function lost(files, read, there) {
  const bad = [];
  for (const f of files.filter(isCode))
    for (const [, before, , path] of read(f).matchAll(steps)) {
      if (/[$?`]/.test(path) || (before.startsWith("new URL") && !/\.\w+$/.test(path))) continue;
      const target = join(dirname(f), path);
      if (!there(target)) bad.push(f.replace(/^bake\//, "") + ": " + target.replace(/^bake\//, ""));
    }
  return bad.sort();
}

// The app must not need any of them.
const seen = new Set();
(function follow(f) {
  if (seen.has(f) || !isCode(f) || !tracked.includes(f)) return;
  if (moved.has(f)) throw Error("The app itself loads " + f);
  seen.add(f);
  for (const [, , , path] of readFileSync(f, "utf8").matchAll(steps)) follow(join(dirname(f), path.split("?")[0]));
})("main.js");

const old = new Map(texts.map((f) => [f, readFileSync(f, "utf8")]));
const next = new Map(texts.map((f) => [f, rewrite(f, old.get(f))]));
const changed = texts.filter((f) => next.get(f) !== old.get(f));
const before = lost(texts, (f) => old.get(f), existsSync);
console.log(`${moved.size} files move, ${changed.length} change, ${changed.filter((f) => !moved.has(f)).length} of them stay where they are`);
if (!writing) {
  for (const f of changed.filter((f) => !moved.has(f))) console.log("  " + f);
  console.log("Nothing written. Add --write.");
} else {
  mkdirSync("bake", { recursive: true });
  for (const [f, to] of moved) git("mv", f, to);
  for (const f of changed) writeFileSync(place(f), next.get(f));
  writeFileSync(guard, `import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";

test("What only prepares data lies in bake/, and the root holds the app", () => {
  const files = execFileSync("git", ["ls-files"], { encoding: "utf8", maxBuffer: 1 << 28 }).split("\\n");
  assert.deepEqual(files.filter((f) => !f.includes("/") && /^(bake|compile|fit)[-.].*js$|\\.py$/.test(f)), [], "move it into bake/");
});
`);
  rmSync(own);
  git("add", "-A", "bake", own, guard, ...changed.map(place));
  // Now look at the result, not at the plan.
  const now = texts.map(place), read = (f) => readFileSync(f, "utf8");
  for (const f of now.filter(isCode)) if (/\.m?js$/.test(f)) parseAst(read(f));
  const after = lost(now, read, existsSync), fresh = after.filter((line) => !before.includes(line));
  if (fresh.length) throw Error("Paths that lead nowhere now:\n" + fresh.join("\n"));
  execFileSync("python3", ["-c", "import ast,sys\nfor f in sys.argv[1:]: ast.parse(open(f).read(), f)", ...now.filter((f) => f.endsWith(".py"))], { stdio: "inherit" });
  console.log("Moved and staged. Next: npm run architecture, the tests, then commit.");
}
