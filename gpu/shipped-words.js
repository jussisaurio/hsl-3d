import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The table of tools/program-tour.js, as it lies in the repository and goes into the
// build. Each program in it is found by its own GLSL. So a table from before a change
// is still right, only what has changed is missing and translated by each visitor.
const place = (root) => join(root, "gpu", "words-table.json");
// Another translator writes other WGSL for the same text.
const translator = (root) => ["wgsl.js", "dusk-once.js"].reduce((hash, name) => hash.update(readFileSync(join(root, "gpu", name))), createHash("sha256")).digest("hex").slice(0, 8);
// The mark that the page has for its shaders, see shader-build.js.
export function markOf(html) {
  const mark = html.match(/const shaders = "([0-9a-f]{8})"/)?.[1];
  if (!mark) throw Error("The page does not name its shaders");
  return mark;
}
export function keepWords(root, mark, table) {
  writeFileSync(place(root), JSON.stringify({ mark, translator: translator(root), ...table }));
  return place(root);
}
export function shippedWords(root, mark) {
  const bytes = readFileSync(place(root)), made = JSON.parse(bytes);
  return { bytes, current: made.mark === mark, usable: made.translator === translator(root) };
}
