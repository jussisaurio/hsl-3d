import assert from "node:assert/strict";
import { test } from "node:test";
import { translate } from "../gpu/wgsl.js";
import { keyOf, packRecipes, packWords, readWords, splitWords } from "../gpu/word-table.js";
import { createWords, onPhone, slowPhone } from "../gpu/words.js";

const head = "#version 300 es\nprecision highp float;\n";
const vertex = head + "in vec4 kind;in vec3 position;uniform mat4 view;uniform vec2 far[3];uniform bool on;out float n;void main(){n=on?kind.x:far[1].y;gl_Position=view*vec4(position,1.);gl_PointSize=2.;}";
const fragment = head + "in float n;uniform sampler2D image;out vec4 a;void main(){a=texture(image,vec2(n))*vec4(gl_PointCoord,1.,1.);}";
const other = fragment.replace("1.,1.);}", "1.,.5);}");
const entry = (f, points = false) => [keyOf(vertex, f, points), translate(vertex, f, { points })];
const table = JSON.parse(JSON.stringify(packWords(new Map([entry(fragment), entry(other), entry(fragment, true)]))));
const forbidden = () => { throw Error("No worker expected"); };
// Answers like the worker, a moment later.
const helper = (jobs = []) => {
  const worker = { jobs, addEventListener() {}, terminate() { worker.ended = true; }, postMessage(job) { jobs.push(job); queueMicrotask(() => worker.onmessage?.({ data: { key: job.key, words: translate(job.vertex, job.fragment, job) } })); } };
  return worker;
};

test("the table gives back what the translator said, and holds equal functions once", () => {
  const read = readWords(table);
  assert.equal(read.keys.length, 3);
  for (const [key, words] of [entry(fragment), entry(other), entry(fragment, true)]) assert.deepEqual(read.get(key), words);
  assert.equal(new Set(table.parts).size, table.parts.length);
  assert.equal(read.get("nobody"), undefined);
});

test("the key knows the two texts apart, and points", () => {
  const keys = [keyOf("ab", "c"), keyOf("a", "bc"), keyOf("c", "ab"), keyOf("ab", "c", true)];
  assert.equal(new Set(keys).size, 4);
});

test("a listed program needs neither worker nor translator", async () => {
  const words = createWords({ table: Promise.resolve(table), spawn: forbidden });
  const said = await words.for(vertex, fragment, { ints: new Set(["kind"]) });
  assert.deepEqual(said, translate(vertex, fragment, { ints: ["kind"] }));
  assert.match(said.vertex, /kind_a0:vec4<u32>/);
  // Who asks without whole numbers gets the other text.
  assert.match(words.now(vertex, fragment).vertex, /kind_a0:vec4<f32>/);
  assert.equal(words.missing.size, 0);
});

test("a missing program is reported once and comes from the worker once", async () => {
  const worker = helper(), told = [];
  const words = createWords({ table: { parts: [], table: {} }, spawn: () => worker, onMissing: ({ key }) => told.push(key) });
  const [a, b] = await Promise.all([words.for(vertex, fragment), words.for(vertex, fragment, { ints: ["kind"] })]);
  await words.for(vertex, fragment);
  assert.equal(a.fragment, b.fragment);
  assert.equal(worker.jobs.length, 1);
  assert.deepEqual(told, [keyOf(vertex, fragment)]);
});

test("without a table or a worker the page translates by itself", async () => {
  const quiet = console.warn;
  console.warn = () => {};
  try {
    const words = createWords({ table: Promise.reject(Error("offline")), spawn: forbidden });
    assert.deepEqual(await words.for(vertex, fragment), translate(vertex, fragment));
    assert.deepEqual(await words.for(vertex, other), translate(vertex, other));
  } finally { console.warn = quiet; }
});

test("a worker that breaks down leaves nobody waiting", async () => {
  const worker = { addEventListener() {}, terminate() {}, postMessage() { queueMicrotask(() => worker.onerror({ message: "gone", preventDefault() {} })); } };
  const words = createWords({ spawn: () => worker });
  assert.deepEqual(await words.for(vertex, fragment), translate(vertex, fragment));
});

test("a program that cannot be translated is refused, not lost", async () => {
  const worker = helper();
  worker.postMessage = ({ key }) => queueMicrotask(() => worker.onmessage({ data: { key, fault: "Unknown name x" } }));
  const words = createWords({ spawn: () => worker });
  await assert.rejects(words.for(vertex, "nonsense"), /Unknown name x/);
});

test("texts that mean the same give the same object, so that a pipeline can be shared", async () => {
  const idle = fragment.replace("in float n;", "#define NOBODY_ASKS 1\nin float n;");
  const words = createWords({ table: packWords(new Map([entry(fragment), entry(idle)])), spawn: forbidden });
  assert.notEqual(keyOf(vertex, fragment), keyOf(vertex, idle));
  const first = await words.for(vertex, idle, { ints: new Set(["kind"]) });
  assert.equal(words.now(vertex, fragment, { ints: ["kind"] }), first);
  // Who came before the table keeps what the page made.
  const early = createWords({ table: packWords(new Map([entry(fragment)])), spawn: forbidden }), made = early.now(vertex, fragment);
  assert.equal(await early.for(vertex, fragment), made);
});

test("the table brings the pipelines along, each state once", async () => {
  const state = { primitive: { topology: "triangle-list" } }, [key] = entry(fragment);
  const recipes = [{ key, ints: ["kind"], kinds: "f", recipe: state }, { key, ints: [], kinds: "f", recipe: { ...state } }];
  const pipelines = packRecipes(recipes);
  assert.equal(pipelines.states.length, 1);
  assert.deepEqual(await createWords({ table: { ...table, pipelines }, spawn: forbidden }).recipes(), recipes.map((one) => ({ ...one, group: 0, use: 1 })));
  const mixed = packRecipes([{ ...recipes[0], use: 2 }, { ...recipes[1], use: 3 }]), uses = async (plain) => (await createWords({ table: { ...table, pipelines: mixed }, spawn: forbidden, plain }).recipes()).map(({ use }) => use);
  assert.deepEqual(await uses(true), [2, 3]);
  assert.deepEqual(await uses(false), [3]);
  assert.deepEqual(await createWords({ table, spawn: forbidden }).recipes(), []);
  assert.deepEqual(await createWords({ spawn: forbidden }).recipes(), []);
});

test("the table and the app agree on touch screens and slow phones", async () => {
  const kept = Object.getOwnPropertyDescriptor(globalThis, "navigator");
  let n = 0;
  for (const matches of [true, false]) for (const pace of ["", "0.5", "0.6", "0.9"]) for (const deviceMemory of [undefined, 2, 8]) {
    globalThis.matchMedia = (query) => ({ matches: matches && query === "(pointer: coarse) and (hover: none)" });
    globalThis.localStorage = { "hsl3d-pace": pace };
    Object.defineProperty(globalThis, "navigator", { value: { deviceMemory }, configurable: true });
    const { plainTouch, touchScreen } = await import("../device.js?" + n++);
    assert.equal(onPhone(), touchScreen);
    assert.equal(touchScreen, matches);
    assert.equal(slowPhone(), plainTouch, `${matches} ${pace} ${deviceMemory}`);
  }
  delete globalThis.matchMedia;
  delete globalThis.localStorage;
  Object.defineProperty(globalThis, "navigator", kept);
});

test("a phone is offered the pipelines of the first minute only", async () => {
  const pipelines = { states: [{}], list: [0, 1, 2].map((group) => ["k" + group, [], "", 0, group, 1]) };
  const keys = async (few) => (await createWords({ table: { parts: [], table: {}, pipelines }, few, spawn() {} }).recipes()).map(({ key }) => key);
  assert.deepEqual(await keys(false), ["k0", "k1", "k2"]);
  assert.deepEqual(await keys(true), ["k0"]);
});

test("a phone that lost its card gets the pipelines for one sample, for a day", () => {
  const phone = (ago) => slowPhone({ matchMedia: () => ({ matches: true }), navigator: {}, localStorage: { "hsl3d-pace": "1", ...(ago === undefined ? {} : { "hsl-less": String(Date.now() - ago) }) } });
  assert.equal(phone(), false);
  assert.equal(phone(60000), true);
  assert.equal(phone(90000000), false);
});

test("what only dusk needs is fetched when the first program of dusk is asked for", async () => {
  const dusk = fragment.replace("void main(){", "void litMain_dusk_k(){a=vec4(n);}void main(){litMain_dusk_k();"), [day] = entry(fragment), [late] = entry(dusk);
  const pipelines = packRecipes([day, late].map((key) => ({ key, ints: [], kinds: "f", recipe: {}, group: key === late ? 1 : 0 })));
  const [first, second] = JSON.parse(JSON.stringify(splitWords({ mark: "m", ...packWords(new Map([entry(fragment), entry(other), entry(dusk)])), pipelines })));
  assert.deepEqual([first.mark, first.late, Object.keys(second.table)], ["m", [late], [late]]);
  assert.ok(!first.parts.some((part) => part.includes("dusk")));
  let fetched = 0;
  const words = createWords({ table: first, rest: async () => { fetched++; return second; }, spawn: forbidden });
  let followed;
  const later = words.lateRecipes().then((list) => { followed = list.map(({ key }) => key); });
  assert.deepEqual((await words.recipes()).map(({ key }) => key), [day]);
  assert.deepEqual(await words.for(vertex, fragment), entry(fragment)[1]);
  assert.deepEqual(await words.for(vertex, other), entry(other)[1]);
  assert.deepEqual([fetched, followed, words.missing.size], [0, undefined, 0]);
  // Two at once are one fetch.
  const [a, b] = await Promise.all([words.for(vertex, dusk), words.at(late)]);
  await later;
  assert.deepEqual(a, entry(dusk)[1]);
  assert.equal(a, b);
  assert.deepEqual([fetched, followed, words.missing.size], [1, [late], 0]);
  assert.deepEqual(await words.for(vertex, fragment), entry(fragment)[1]);
  const phone = createWords({ table: first, rest: async () => second, spawn: forbidden, few: true });
  await phone.at(late);
  assert.deepEqual(await phone.lateRecipes(), []);
});

test("without the file of dusk the worker translates", async () => {
  const quiet = console.warn, worker = helper(), dusk = fragment.replace("void main(){", "void litMain_dusk_k(){a=vec4(n);}void main(){litMain_dusk_k();");
  console.warn = () => {};
  try {
    const [first] = splitWords(packWords(new Map([entry(fragment), entry(dusk)])));
    const words = createWords({ table: first, rest: () => Promise.reject(Error("offline")), spawn: () => worker });
    assert.deepEqual(await words.for(vertex, dusk), entry(dusk)[1]);
    assert.equal(worker.jobs.length, 1);
  } finally { console.warn = quiet; }
});

test("the flight goes first, and a phone still queues the full first minute", async () => {
  const pipelines = { states: [{}], list: [0, 0, 1, 2, 2].map((group, i) => ["k" + i, [], "", 0, group, 3]) };
  const table = { parts: [], table: {}, pipelines, opening: { phone: ["k1", "k4"], desktop: ["k1", "k3"] } };
  const plan = async (options) => (await createWords({ table, ...options }).recipes()).map(({ key, group }) => [key, group]);
  const first = [["k1", 0], ["k4", 0], ["k0", 1]];
  assert.deepEqual(await plan({ flyover: true, few: true }), first);
  assert.deepEqual(await plan({ flyover: true }), [["k1", 0], ["k3", 0], ["k0", 1], ["k2", 1], ["k4", 2]]);
  const normal = [["k0", 0], ["k1", 0]];
  assert.deepEqual(await plan({ few: true }), normal);
  assert.deepEqual(await plan({ few: true, flyover: true, plain: true }), normal);
  assert.deepEqual(await plan({ few: true, flyover: true, table: { ...table, opening: undefined } }), normal);
});
