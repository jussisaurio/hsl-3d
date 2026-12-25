import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { Script, createContext } from "node:vm";
import { cardFirst, gatePage, needsCard } from "../infrastructure/gated-page.js";

const page = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const after = page.replace("const everyone = false", "const everyone = true");
// What Vite makes of index.html, and then the gate.
const built = (html) => gatePage(html.replace(/\s*<script type="module" src="\/main.js"><\/script>/, "")
  .replace("</style>", `</style>
    <script type="module" crossorigin src="/a/main.js"></script>
    <link rel="modulepreload" crossorigin href="/a/core.js">`), { start: "/a/start.js", report: "/a/report.js", first: ["/a/three.js"] });
// The vm cannot load modules, so the page asks a function for them.
const scriptsOf = (html) => [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((match) => match[1].replaceAll("import(", "load("))
  .filter((script) => !script.includes("__hslTicks"));

async function visit(html, { gpu, search = "", begin = async () => {} } = {}) {
  const started = [], heard = {}, texts = { "#title span": {}, "#title small": {} }, loading = {};
  const body = { classList: { add() {}, remove() {}, contains: () => false }, append: ({ src, href, async }) => started.push(src ? [src, async] : href) };
  const world = createContext({
    navigator: { gpu }, loading, console: { error() {}, warn() {} }, localStorage: {}, location: { search }, innerWidth: 1440, innerHeight: 900, performance,
    document: { body, querySelector: (name) => texts[name] ?? {}, createElement: () => ({}) },
    matchMedia: () => ({ matches: false }), addEventListener(type, run) { heard[type] = run; }, setTimeout() {},
    load: async (path) => { started.push(path); return { begin: async () => { await begin(); started.push("card open"); }, showReport: () => started.push("report shown") }; },
  });
  for (const script of scriptsOf(html)) new Script(script).runInContext(world);
  const atOnce = [...started];
  await new Promise((done) => setTimeout(done, 5));
  return { world, heard, atOnce, started, body, loading, line: texts["#title span"].textContent, help: texts["#title small"].innerHTML };
}
const card = { requestAdapter: async () => ({}) };
const app = [["/a/three.js", false], ["/a/main.js", false]];

test("Whoever does not ask for WebGPU waits for nothing, and nobody asks for a card", async () => {
  assert(!needsCard(page), "Taking this line out is the switch, see tasks/webgpu-renderer.md");
  const { world, atOnce, started, body, heard } = await visit(built(page), { gpu: card, search: "?view=harbor" });
  assert.deepEqual(atOnce, app);
  assert.deepEqual(started, app);
  assert.equal(world.hslCard, undefined);
  assert.match(built(page), /<link rel="modulepreload" crossorigin href="\/a\/core.js">/, "the browser finds it early");
  assert.equal(body.className, undefined);
  heard.error({ message: "Error creating WebGL context." });
  assert.equal(body.className, "failed");
});

test("With ?webgpu the card is open before the app starts", async () => {
  const { atOnce, started } = await visit(built(page), { gpu: card, search: "?webgpu" });
  assert.deepEqual(atOnce, []);
  assert.deepEqual(started, ["/a/start.js", "card open", ...app]);
});

test("The report comes before anything that can fail", async () => {
  const { started } = await visit(built(page), { gpu: card, search: "?webgpu&report", begin: () => new Promise(() => {}) });
  assert.deepEqual(started, ["/a/report.js", "report shown", "/a/start.js"]);
  assert.deepEqual((await visit(built(page), { search: "?report" })).started, ["/a/report.js", ...app, "report shown"]);
});

test("After the switch everybody gets WebGPU, and nothing starts before the card has answered", async () => {
  assert(needsCard(after));
  const html = built(after), { atOnce, started } = await visit(html, { gpu: card });
  assert.doesNotMatch(html, /<script type="module"|<link rel="modulepreload"/);
  assert.deepEqual(atOnce, []);
  assert.deepEqual(started, ["/a/core.js", "/a/start.js", "card open", ...app]);
});

test("Without WebGPU the title says who has it and downloads nothing", async () => {
  const { started, body, line, help, loading } = await visit(built(after));
  assert.deepEqual(started, []);
  assert.equal(body.className, "failed");
  assert.match(line, /WebGPU/);
  for (const name of ["Chrome", "Edge", "Safari", "version 26", "Firefox"]) assert(help.includes(name) && loading.textContent.includes(name), name);
});

test("A browser with WebGPU but no card gets other advice, also when asking fails", async () => {
  for (const requestAdapter of [async () => null, async () => { throw Error("blocked"); }]) {
    const { started, help } = await visit(built(after), { gpu: { requestAdapter } });
    assert.deepEqual(started, []);
    assert.match(help, /hardware acceleration/);
  }
});

test("The words for the renderer are no link to a place", async () => {
  const place = async (search) => (await visit(page, { search })).world.hslPlace;
  assert.equal(await place(""), "");
  assert.equal(await place("?webgpu"), "");
  assert.equal(await place("?webgpu&report"), "");
  assert.match(await place("?webgpu&view=harbor"), /view=harbor/);
  assert.equal(await place("?view=webgpu"), "?view=webgpu");
});

test("A release takes the two files from the checkout that is built, wherever the build was started", () => {
  const asked = [], plugin = cardFirst();
  plugin.configResolved({ base: "/", root: "/another/checkout", command: "build" });
  plugin.buildStart.call({ emitFile: ({ id }) => asked.push(id) });
  assert.deepEqual(asked, ["/another/checkout/gpu/start.js", "/another/checkout/presentation/phone-report.js"]);
});
