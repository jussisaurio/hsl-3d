import { readFileSync, readdirSync } from "node:fs";
import { spawnSync } from "node:child_process";

// A new Node test runs offline by default. These checks require the packed
// Pages tree and belong after build:pages in the release sequence.
const packed = new Set([
  "city-assets.test.js",
  "compiled-detail.test.js",
  "compiled-sheet.test.js",
  "route-codec.test.js",
]);
const { scripts } = JSON.parse(readFileSync("package.json", "utf8"));
for (const name of packed) {
  if (!scripts["test:mobile"].includes("tests/" + name)) {
    throw Error("Packed test missing from Pages verification: " + name);
  }
}
const files = readdirSync("tests")
  .filter((name) => /\.test\.m?js$/.test(name) && !packed.has(name))
  .sort()
  .map((name) => "tests/" + name);
console.log("Offline test files", files.length);
const result = spawnSync(
  process.execPath,
  ["--experimental-sqlite", "--test", "--test-concurrency=3", ...files],
  { stdio: "inherit" },
);
if (result.error) throw result.error;
process.exitCode = result.status ?? 1;
