import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { Script, createContext } from "node:vm";
import { cardFirst, gatePage } from "../infrastructure/gated-page.js";

const page = readFileSync(new URL("../index.html", import.meta.url), "utf8");
// What Vite makes of index.html, and then the gate.
const built = (html) => gatePage(html.replace(/\s*<script type="module" src="\/main.js"><\/script>/, "")
  .replace("</style>", `</style>
    <script type="module" crossorigin src="/a/main.js"></script>
    <link rel="modulepreload" crossorigin href="/a/core.js">`), { start: "/a/start.js", report: "/a/report.js", first: ["/a/three.js"] });
// The vm cannot load modules, so the page asks a function for them.
const scriptsOf = (html) => [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((match) => match[1].replaceAll("import(", "load("))
  .filter((script) => !script.includes("__hslTicks"));

async function visit(html, { gpu, search = "", begin = async () => {}, report = async () => {} } = {}) {
  const started = [], heard = {}, texts = { "#title span": {}, "#title small": {} }, loading = {};
  const body = { classList: { add() {}, remove() {}, contains: () => false }, append: ({ src, href, async }) => started.push(src ? [src, async] : href) };
  const world = createContext({
    navigator: { gpu }, loading, console: { error() {}, warn() {} }, localStorage: {}, location: { search }, innerWidth: 1440, innerHeight: 900, performance,
    document: { body, querySelector: (name) => texts[name] ?? {}, createElement: () => ({}) },
    matchMedia: () => ({ matches: false }), addEventListener(type, run) { heard[type] = run; }, setTimeout() {},
    load: async (path) => { if (path === "/a/report.js") await report(); started.push(path); return { begin: async () => { await begin(); started.push("card open"); }, showReport: () => started.push("report shown") }; },
  });
  for (const script of scriptsOf(html)) new Script(script).runInContext(world);
  const atOnce = [...started];
  await new Promise((done) => setTimeout(done, 5));
  return { world, heard, atOnce, started, body, loading, line: texts["#title span"].textContent, help: texts["#title small"].innerHTML };
}
const card = { requestAdapter: async () => ({}) };
const app = [["/a/three.js", false], ["/a/main.js", false]];

test("The report comes before anything that can fail", async () => {
  const { started } = await visit(built(page), { gpu: card, search: "?report", begin: () => new Promise(() => {}) });
  assert.deepEqual(started, ["/a/report.js", "report shown", "/a/core.js", "/a/start.js"]);
});

test("The card opens only when the report is there to count, or cannot come", async () => {
  const slow = await visit(built(page), { gpu: card, search: "?report", report: () => new Promise((done) => setTimeout(done, 2)) });
  assert.deepEqual(slow.started, ["/a/core.js", "/a/report.js", "report shown", "/a/start.js", "card open", ...app]);
  const none = await visit(built(page), { gpu: card, search: "?report", report: async () => { throw Error("offline"); } });
  assert.deepEqual(none.started, ["/a/core.js", "/a/start.js", "card open", ...app]);
});

test("Nothing starts before the card has answered, and it is open before the app starts", async () => {
  const html = built(page), { atOnce, started } = await visit(html, { gpu: card });
  assert.doesNotMatch(html, /<script type="module"|<link rel="modulepreload"/);
  assert.deepEqual(atOnce, []);
  assert.deepEqual(started, ["/a/core.js", "/a/start.js", "card open", ...app]);
});

test("Without WebGPU the title says who has it and downloads nothing", async () => {
  const { started, body, line, help, loading } = await visit(built(page));
  assert.deepEqual(started, []);
  assert.equal(body.className, "failed");
  assert.match(line, /WebGPU/);
  for (const name of ["Chrome", "Edge", "Safari", "version 26", "Firefox"]) assert(help.includes(name) && loading.textContent.includes(name), name);
});

test("A browser with WebGPU but no card gets other advice, also when asking fails", async () => {
  for (const requestAdapter of [async () => null, async () => { throw Error("blocked"); }]) {
    const { started, help } = await visit(built(page), { gpu: { requestAdapter } });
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

test("A release in which the report or the start loads the renderer too early is refused", () => {
  const chunk = (fileName, moduleIds, exports = [], imports = []) => ({ type: "chunk", fileName, name: fileName, facadeModuleId: moduleIds[0], moduleIds, exports, imports });
  const bundle = (helper) => Object.fromEntries([
    chunk("three.js", ["/x/renderer.js"]), chunk("core.js", ["/x/three.core.js"]),
    chunk("start.js", ["/x/gpu/start.js"], ["begin"]), chunk("report.js", ["/x/presentation/phone-report.js"], ["showReport"], [helper]),
  ].map((own) => [own.fileName, own]));
  const plugin = cardFirst();
  plugin.configResolved({ base: "/", root: new URL("..", import.meta.url).pathname, command: "build" });
  const html = built(page).replace(/hslCard=/, "hslCard=");
  assert.throws(() => plugin.transformIndexHtml.handler(html, { bundle: bundle("three.js") }), /phone-report.js loads the renderer/);
  let said = "";
  try { plugin.transformIndexHtml.handler(html, { bundle: bundle("core.js") }); } catch (error) { said = error.message; }
  assert.doesNotMatch(said, /loads the renderer/);
});
