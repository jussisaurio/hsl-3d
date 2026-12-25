import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Where the table of tools/program-tour.js waits for the build. It carries the mark that
// the page has for its shaders (shader-build.js): after any change to a shader the old
// table no longer belongs, and nobody can ship it by mistake.
const folder = ".words";
export function markOf(html) {
  const mark = html.match(/const shaders = "([0-9a-f]{8})"/)?.[1];
  if (!mark) throw Error("The page does not name its shaders");
  return mark;
}
const place = (root, mark) => join(root, folder, mark + ".json");
export function keepWords(root, mark, table) {
  mkdirSync(join(root, folder), { recursive: true });
  writeFileSync(place(root, mark), JSON.stringify(table));
  return place(root, mark);
}
export const shippedWords = (root, mark) => existsSync(place(root, mark)) ? readFileSync(place(root, mark)) : null;
