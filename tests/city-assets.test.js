// Confirm that the actual Pages build registers all optional city assets
// for immutable caching without making them part of the opening transfer.
import assert from "node:assert/strict";
import { readFileSync as read } from "node:fs";
import { parse } from "node:path";

const sw = read("dist-pages/sw.js", "utf8");
const manifest = (name) =>
  JSON.parse(sw.split("const " + name + " = ")[1].split(";\n")[0]);
const paths = manifest("paths");
const opening = new Set(manifest("bootstrap"));
const archive = JSON.parse(read("history/photos.json"));
const sources = [
  "pulse-map.webp",
  "reach/network.pack",
  "reach/shore.pack",
  ...archive.map(({name}) => "history/archive/" + name + ".jpg"),
];
for (const source of sources) {
  const {name, ext} = parse(source);
  const bytes = read(source);
  const found = paths.filter(path =>
    path.startsWith("assets/" + name + "-") &&
    path.endsWith(ext) &&
    read("dist-pages/" + path).equals(bytes));
  assert.equal(found.length, 1, source);
  assert(!opening.has(found[0]), source);
}
assert(archive.length >= 14);
console.log("Verified", sources.length, "optional city assets outside startup");
