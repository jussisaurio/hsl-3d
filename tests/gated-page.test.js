import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { gatePage } from "../infrastructure/gated-page.js";

const page = readFileSync(new URL("../index.html", import.meta.url), "utf8");
// What Vite makes of the head and the last line of index.html.
const built = page.replace(/\s*<script type="module" src="\/main.js"><\/script>/, "")
  .replace("</style>", `</style>
    <script type="module" crossorigin src="/a/main.js"></script>
    <link rel="modulepreload" crossorigin href="/a/core.js">
    <link rel="modulepreload" crossorigin href="/a/three.js">`);
const gated = gatePage(built, { begin: 'started.push("files");', preload: ["/a/table.js"], first: ["/a/three.js"] });
const scripts = [...gated.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((match) => match[1]);

async function visit(navigator) {
  const started = [], texts = { "#title span": {}, "#title small": {} }, loading = {};
  const body = { classList: { add() {}, remove() {}, contains: () => false }, append: ({ src, type, async }) => started.push([src, type, async]) };
  const world = {
    navigator, loading, started, console, localStorage: {}, location: { search: "" }, innerWidth: 1440, innerHeight: 900,
    document: { body, head: { append: ({ rel, href }) => started.push([href, rel]) }, querySelector: (name) => texts[name] ?? {}, createElement: () => ({}) },
    matchMedia: () => ({ matches: false }), addEventListener() {}, setTimeout() {},
  };
  runInNewContext(scripts[0], world);
  runInNewContext(scripts[1], world);
  assert.equal(started.length, 0, "nothing starts before the card has answered");
  await new Promise((done) => setTimeout(done));
  return { started, body, loading, line: texts["#title span"].textContent, help: texts["#title small"].innerHTML };
}

test("The release page names no module that a browser would fetch by itself", () => {
  assert.doesNotMatch(gated, /<script type="module"|<link rel="modulepreload"/);
});

test("With a graphics card the city starts, the renderer first", async () => {
  const { started, body } = await visit({ gpu: { requestAdapter: async () => ({}) } });
  assert.deepEqual(started, [
    ["/a/table.js", "modulepreload"], ["/a/core.js", "modulepreload"], ["/a/three.js", "modulepreload"], "files",
    ["/a/three.js", "module", false], ["/a/main.js", "module", false],
  ]);
  assert.equal(body.className, undefined);
});

test("Without WebGPU the title says who has it and downloads nothing", async () => {
  const { started, body, line, help, loading } = await visit({});
  assert.deepEqual(started, []);
  assert.equal(body.className, "failed");
  assert.match(line, /WebGPU/);
  for (const name of ["Chrome", "Edge", "Safari 26", "Firefox"]) assert(help.includes(name) && loading.textContent.includes(name), name);
});

test("A browser with WebGPU but no card gets other advice, also when asking fails", async () => {
  for (const requestAdapter of [async () => null, async () => { throw Error("blocked"); }]) {
    const { started, help } = await visit({ gpu: { requestAdapter } });
    assert.deepEqual(started, []);
    assert.match(help, /hardware acceleration/);
  }
});
