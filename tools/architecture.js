// Source-level inventory. The release gate measures actual output chunks.
import "./in-turn.js";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { parseAst } from "vite";

const graph = new Map(),
  workers = new Set(),
  violations = [];
const allowedLayers = new Map([
  ["domain", ["domain"]],
  ["simulation", ["simulation", "domain"]],
  ["application", ["application", "simulation", "domain"]],
]);
function scan(file) {
  if (graph.has(file)) return;
  const source = readFileSync(file, "utf8");
  const edges = [];
  graph.set(file, edges);
  function visit(node) {
    if (!node || typeof node !== "object") return;
    let kind, specifier;
    switch (node.type) {
      case "ImportDeclaration":
      case "ExportNamedDeclaration":
      case "ExportAllDeclaration":
        kind = "static";
        specifier = node.source;
        break;
      case "ImportExpression":
        kind = "lazy";
        specifier = node.source;
        break;
      case "NewExpression":
        if (node.callee.name === "Worker") {
          kind = "worker";
          specifier = node.arguments[0]?.arguments?.[0];
        }
    }
    const name = specifier?.value;
    if (kind && name) {
      const layer = file.split("/")[0];
      const allowed = allowedLayers.get(layer);
      if (allowed) {
        const target = name.startsWith(".") && join(dirname(file), name);
        if (!target || !allowed.some(owner => target.startsWith(owner + "/")))
          violations.push(file + " imports outside " + layer + ": " + name);
      }
    }
    if (kind && name?.startsWith(".") && /\.m?js$/.test(name)) {
      const target = join(dirname(file), name);
      edges.push({ target, kind });
      if (kind === "worker") workers.add(target);
      scan(target);
    }
    for (const child of Object.values(node)) visit(child);
  }
  visit(parseAst(source));
}
function reachable(root, kinds = ["static"]) {
  const seen = new Set();
  function add(file) {
    if (seen.has(file)) return;
    seen.add(file);
    for (const { kind, target } of graph.get(file))
      if (kinds.includes(kind)) add(target);
  }
  add(root);
  return seen;
}
const page = "main.js",
  api = "journey-worker.js";
scan(page);
scan(api);
scan("pages-sw.js");
const eager = reachable(page),
  browser = reachable(page, ["static", "lazy"]);
const closures = new Map(
  Array.from(graph.keys(), (file) => [file, reachable(file)]),
);
const components = new Set();
for (const [file, deps] of closures) {
  const cycle = [...deps].filter((dep) => closures.get(dep).has(file));
  if (cycle.length > 1) components.add(cycle.sort().join(", "));
}
console.log({
  modules: graph.size,
  browser: browser.size,
  eager: eager.size,
  workers: workers.size,
  backend: reachable(api).size,
});
for (const component of components)
  violations.push("Static import cycle: " + component);
// The page can construct fallback shells. Only the cabin worker builds
// interiors, and only the exterior worker builds the other street actors.
for (const [root, forbidden] of [
  [page, ["cabin-model.js"]],
  ["exterior.worker.js", ["cabin-model.js", "carriage-atlas.js"]],
  ["cabin.worker.js", ["landmark-meshes.js", "car-model.js", "pedestrian-model.js"]],
]) {
  for (const file of forbidden)
    if (closures.get(root)?.has(file))
      violations.push(root + " eagerly imports " + file);
}
// Landmarks are modelled by tools/bake-monuments.js and shipped ready made.
if (graph.has("monument-kit.js")) violations.push("monument-kit.js reaches the browser");
for (const root of ["feed.js", "path.js", api, ...workers]) {
  const deps = reachable(root, ["static", "lazy"]);
  for (const scene of [page, "world.js", "vehicles.js"]) {
    if (deps.has(scene))
      violations.push(root + " imports " + scene + " transitively");
  }
}
for (const file of browser) {
  if (file === api || workers.has(file))
    violations.push("Worker entry imported in page: " + file);
}
if (violations.length) throw Error(violations.join("\n"));
const counts = [...graph].map(([file, edges]) => [file, edges.length]);
console.table(
  counts
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([file, imports]) => ({ file, imports })),
);
for (const file of process.argv.slice(2)) console.log(file, graph.get(file));
