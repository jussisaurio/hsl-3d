import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { gatePage, needsCard } from "../infrastructure/gated-page.js";

const page = readFileSync(new URL("../index.html", import.meta.url), "utf8");
// What Vite makes of the head and the last line of index.html.
const built = page.replace(/\s*<script type="module" src="\/main.js"><\/script>/, "")
  .replace("</style>", `</style>
    <script type="module" crossorigin src="/a/main.js"></script>
    <link rel="modulepreload" crossorigin href="/a/core.js">
    <link rel="modulepreload" crossorigin href="/a/three.js">`);
const gated = gatePage(built, { begin: 'started.push("files");', preload: ["/a/table.js"], first: ["/a/three.js"] });
const scriptsOf = (html) => [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((match) => match[1]).filter((script) => !script.includes("__hslTicks"));
const scripts = scriptsOf(gated);

async function visit(navigator, { search = "?webgpu", run = scripts } = {}) {
  const started = [], texts = { "#title span": {}, "#title small": {} }, loading = {};
  const body = { classList: { add() {}, remove() {}, contains: () => false }, append: ({ src, type, async }) => started.push([src, type, async]) };
  const world = {
    navigator, loading, started, console, localStorage: {}, location: { search }, innerWidth: 1440, innerHeight: 900,
    document: { body, head: { append: ({ rel, href }) => started.push([href, rel]) }, querySelector: (name) => texts[name] ?? {}, createElement: () => ({}) },
    matchMedia: () => ({ matches: false }), addEventListener(type, run) { heard[type] = run; }, setTimeout() {},
  };
  world.document.readyState = "loading";
  const heard = {};
  for (const script of run) runInNewContext(script, world);
  assert.equal(started.length, 0, "nothing starts before the card has answered");
  await new Promise((done) => setTimeout(done));
  assert(!started.some(([, type]) => type === "module"), "the canvas may not be there yet");
  heard.DOMContentLoaded?.();
  return { world, heard, started, body, loading, line: texts["#title span"].textContent, help: texts["#title small"].innerHTML };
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
  for (const name of ["Chrome", "Edge", "version 26", "Firefox"]) assert(help.includes(name) && loading.textContent.includes(name), name);
});

test("A browser with WebGPU but no card gets other advice, also when asking fails", async () => {
  for (const requestAdapter of [async () => null, async () => { throw Error("blocked"); }]) {
    const { started, help } = await visit({ gpu: { requestAdapter } });
    assert.deepEqual(started, []);
    assert.match(help, /hardware acceleration/);
  }
});

test("Until the switch only ?webgpu asks for a card, and everybody else gets the page of today", async () => {
  assert(!needsCard(page), "Taking this line out is the switch, see tasks/webgpu-renderer.md");
  assert(needsCard(page.replace("const everyone = false", "const everyone = true")));
  const { world, body, heard } = await visit({}, { search: "?view=harbor", run: scriptsOf(page) });
  assert.equal(world.hslCard, undefined);
  assert.equal(world.hslGPU, false);
  assert.equal(body.className, undefined);
  heard.error({ message: "Error creating WebGL context." });
  assert.equal(body.className, "failed");
});

test("The words for the renderer are no link to a place", async () => {
  const place = async (search) => (await visit({}, { search, run: scriptsOf(page) })).world.hslPlace;
  assert.equal(await place(""), "");
  assert.equal(await place("?webgpu"), "");
  assert.equal(await place("?webgpu&report"), "");
  assert.match(await place("?webgpu&view=harbor"), /view=harbor/);
  assert.equal(await place("?view=webgpu"), "?view=webgpu");
});
