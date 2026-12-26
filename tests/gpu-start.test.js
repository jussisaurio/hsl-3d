import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

const root = new URL("../", import.meta.url), read = (path) => readFileSync(new URL(path, root), "utf8");

test("What runs before the app imports nothing of the app", () => {
  const seen = new Set(), own = /\/(gpu\/[^/]+|presentation\/whole-picture)\.js$/;
  (function follow(url) {
    if (seen.has(url.href)) return;
    seen.add(url.href);
    assert.match(url.pathname, own, "it would run without a context, and the bundler would move it out of the main file");
    for (const [, path] of readFileSync(url, "utf8").matchAll(/^(?:import|export)\b[^;]*?from\s*"([^"]+)"/gm)) follow(new URL(path, url));
  })(new URL("gpu/start.js", root));
  assert(seen.size > 6);
  // The report starts before the app as well, and the page only asks for it with ?report.
  // It may bring its timers, which have to be there before the card is opened. They import
  // nothing, and nobody else may, or every visitor would load them.
  const timers = "gpu/call-times.js", inner = /\bimport\b.*["(]/;
  // The parts of the report may import each other, and nothing else.
  const parts = [timers, "gpu/pass-name.js", "gpu/city-counts.js", "presentation/phone-report.js", "presentation/city-twice.js", "presentation/parts-tour.js"];
  for (const path of parts) {
    const text = read(path).replace(/^import .* from "([^"]+)";$/gm, (line, from) => parts.includes(new URL(from, new URL(path, root)).pathname.slice(root.pathname.length)) ? "" : line);
    assert.doesNotMatch(text.replace('import("./parts-tour.js")', ""), inner, path);
  }
  assert(!seen.has(new URL(timers, root).href));
  const others = ["", "gpu/", "presentation/", "infrastructure/", "application/", "domain/", "simulation/"].flatMap((folder) => readdirSync(new URL(folder, root)).filter((name) => /\.m?js$/.test(name)).map((name) => folder + name));
  assert.deepEqual(others.filter((path) => read(path).includes("call-times.js")), ["presentation/phone-report.js"]);
});

test("Nothing the opening loads waits at its top level, or the bundler cuts it into 140 files", () => {
  const files = ["renderer.js", "main.js", "device.js", "lit-shader.js", ...readdirSync(new URL("gpu/", root)).filter((name) => name.endsWith(".js")).map((name) => "gpu/" + name)];
  for (const path of files) assert.doesNotMatch(read(path), /^(?:(?:export )?(?:const|let|var) .*= )?await\b/m, path);
});
