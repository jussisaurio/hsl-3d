// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const text = readFileSync("ARCHITECTURE.md", "utf8"), end = text.indexOf("\n## Decision");
const page = text.slice(0, end);

test("Every file and every note that the start page names exists", () => {
  assert(end > 0 && page.includes("## Start here"), "the page stands on top");
  const paths = [...page.matchAll(/`([\w./-]+\.(?:m?js|py|md|css|html))`/g)].map(([, path]) => path);
  assert(paths.length > 80);
  assert.deepEqual(paths.filter((path) => !existsSync(path)), []);
  // The last column names bold titles of the record further down.
  const notes = page.split("\n").filter((line) => /^\|.*\.test\.js`/.test(line))
    .flatMap((line) => line.split("|")[4].split(",")).map((name) => name.trim()).filter((name) => name && !name.startsWith("see "));
  assert(notes.length > 20);
  assert.deepEqual(notes.filter((name) => !text.includes("- **" + name + ".**")), []);
});

test("Every line of the index of PERFORMANCE.md leads to a section", () => {
  const all = readFileSync("PERFORMANCE.md", "utf8");
  const slug = (name) => name.toLowerCase().replace(/[^\p{L}\p{N}\- _]/gu, "").replaceAll(" ", "-");
  const there = new Set([...all.matchAll(/^#+ (.+)$/gm)].map(([, name]) => slug(name)));
  const links = [...all.matchAll(/\]\(#([^)]+)\)/g)].map(([, to]) => to);
  assert(links.length > 100);
  assert.deepEqual(links.filter((to) => !there.has(to)), []);
});
