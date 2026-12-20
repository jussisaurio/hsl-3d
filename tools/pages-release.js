import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import {
  planRetention,
  readManifest,
  workerSource,
} from "../infrastructure/pages-manifest.js";

// Work exclusively in a disposable index. Reuse verified blobs directly,
// without copying previous bundles into dist-pages or the working tree.
const [input, parent] = process.argv.slice(2);
const work = mkdtempSync(join(tmpdir(), "hsl-pages-index-"));
const env = { ...process.env, GIT_INDEX_FILE: join(work, "index") };
function git(args, input) {
  return execFileSync("git", args, {
    env,
    input,
    encoding: "utf8",
    maxBuffer: 16 * 1024 * 1024,
  });
}
function inspect(ref) {
  if (!/^[a-f0-9]{40}$/.test(ref))
    throw Error("Expected a pinned Pages revision");
  const files = new Map();
  for (const line of git(["ls-tree", "-rlz", ref]).split("\0")) {
    if (!line) continue;
    const [meta, path] = line.split("\t");
    const [mode, type, id, size] = meta.split(/\s+/);
    if (type !== "blob" || mode !== "100644")
      throw Error("Unexpected Pages entry " + path);
    files.set(path, { mode, id, size: Number(size) });
  }
  const manifest = readManifest(git(["show", ref + ":sw.js"]));
  const expected = new Set([
    "index.html",
    "credits.html",
    ".nojekyll",
    "sw.js",
    ...manifest.paths,
    ...manifest.retained,
  ]);
  for (const path of files.keys())
    if (!expected.delete(path)) throw Error("Unlisted Pages entry " + path);
  if (expected.size)
    throw Error("Missing Pages entry " + expected.values().next().value);
  return { files, manifest };
}

function stageBuild() {
  git(["read-tree", "--empty"]);
  git(["--work-tree=" + resolve("dist-pages"), "add", "-f", "-A", "--", "."]);
  const empty = git(["hash-object", "-w", "--stdin"], "").trim();
  git([
    "update-index",
    "--add",
    "--cacheinfo",
    "100644," + empty + ",.nojekyll",
  ]);
  return git(["write-tree"]).trim();
}

try {
  const candidate = input === "--build" ? stageBuild() : input;
  const current = inspect(candidate);
  const previous = parent && inspect(parent);
  const { retained, bytes, generations } = planRetention(current, previous);
  const source = readFileSync(
    new URL("../pages-sw.js", import.meta.url),
    "utf8",
  );
  const worker = workerSource(
    { ...current.manifest, retained, generations },
    source,
  );
  const sw = git(["hash-object", "-w", "--stdin"], worker).trim();
  const updates = retained.map(
    (path) => "100644 " + previous.files.get(path).id + "\t" + path,
  );
  updates.push("100644 " + sw + "\tsw.js");
  git(["read-tree", candidate]);
  git(["update-index", "-z", "--index-info"], updates.join("\0") + "\0");
  const tree = git(["write-tree"]).trim();
  const published = inspect(tree);
  for (const path of retained)
    if (published.files.get(path).id !== previous.files.get(path).id)
      throw Error("Previous asset lost " + path);
  const total = [...published.files.values()].reduce(
    (sum, file) => sum + file.size,
    0,
  );
  console.error(
    "Pages overlap",
    generations.length,
    "prior releases,",
    retained.length,
    "files,",
    bytes,
    "bytes retained,",
    total,
    "bytes total",
  );
  console.log(tree);
} finally {
  rmSync(work, { recursive: true, force: true });
}
