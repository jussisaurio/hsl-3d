// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { advice, allowed, findings, readKnown } from "../tools/clean-check.js";

const here = join(dirname(fileURLToPath(import.meta.url)), "..");
const long = (a, b) => `(${a}, ${b}) => { let sum = 0; for (let i = 0; i < ${a}.length; i++) sum += Math.hypot(${a}[i].x - ${b}.x, ${a}[i].z - ${b}.z) * Math.max(0.25, ${a}[i].weight); return sum / ${a}.length; }`;
// A small city without clutter. Only the root folder has files, those are cases of their own.
const clean = {
  "main.js": `import { sky } from "./presentation/sky.js";
const params = new URLSearchParams(location.search);
if (params.has("snow")) window.__snow = true;
const crowd = import("./presentation/crowd.js");
crowd.then(({ walk }) => walk(sky, window.__snow));
document.querySelector("#map").className = "calm";`,
  "presentation/sky.js": "export const sky = { uniforms: { hue: { value: 1 } }, defines: { STARS: 1 }, fragmentShader: `uniform float hue;\n#ifdef STARS\nvoid main(){gl_FragColor=vec4(hue);}\n#endif` };",
  "presentation/crowd.js": `export function walk(sky) { return ${"measure"}([sky], sky); }\nconst measure = ${long("list", "eye")};`,
  "index.html": '<div id="map"></div><script type="module" src="/main.js"></script>',
  "style.css": "@media (width > 9px) { #map.calm { color: #fffa; } }",
  "package.json": '{"scripts":{"look":"node tools/look-check.js"}}',
  "README.md": "Open `/?snow`. Run `node tools/look-check.js` or `npm run look`. See `presentation/sky.js`.",
  "tools/look-check.js": 'import { sky } from "../presentation/sky.js";\nconsole.log(sky, "#map .calm", "#ff00aa80");',
  "tests/sky.test.js": 'import { sky } from "../presentation/sky.js";\nconsole.log(sky);',
};
function cases(t, changes = {}) {
  const root = mkdtempSync(join(tmpdir(), "hsl-clean-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  for (const [file, text] of Object.entries({ ...clean, ...changes })) {
    mkdirSync(dirname(join(root, file)), { recursive: true });
    writeFileSync(join(root, file), text);
  }
  for (const words of [["init", "-q"], ["add", "-A"]]) execFileSync("git", words, { cwd: root });
  return findings(root).map(({ id }) => id);
}
const usual = ["root README.md", "root index.html", "root main.js", "root package.json", "root style.css"];

test("a clean project has no case but its files in the root", (t) => assert.deepEqual(cases(t), usual));

const plus = (file, text) => ({ [file]: clean[file] + "\n" + text });
for (const [kind, changes, wanted] of [
  ["module", { "presentation/moon.js": "console.log(1);", "tests/moon.test.js": 'import "../presentation/moon.js";' }, ["module presentation/moon.js"]],
  ["module", { "tools/forgotten-check.js": "console.log(1);" }, ["module tools/forgotten-check.js"]],
  ["export", plus("presentation/sky.js", "export const cloud = 1;"), ["export presentation/sky.js cloud"]],
  ["export", plus("presentation/crowd.js", "export const run = 1;"), ["export presentation/crowd.js run"]],
  ["tested", { ...plus("presentation/sky.js", "export const cloud = 1;"), "tests/cloud.test.js": 'import { cloud } from "../presentation/sky.js";\nconsole.log(cloud);' }, ["tested presentation/sky.js cloud"]],
  ["unused", plus("main.js", 'import { join } from "node:path";\nconst rest = 1;'), ["unused main.js join", "unused main.js rest"]],
  ["switch", plus("main.js", 'if (params.get("secret")) crowd.catch(() => {});'), ["switch main.js secret"]],
  ["global", plus("main.js", "window.__left = 1;"), ["global main.js __left"]],
  // A task that tells of a case does not make it go away.
  ["global", { ...plus("main.js", "window.__left = 1;"), "tasks/clean-up.md": "Nobody reads `__left`." }, ["global main.js __left"]],
  ["switch", { ...plus("main.js", 'if (params.get("secret")) crowd.catch(() => {});'), "tasks/clean-up.md": "Nobody names `?secret`." }, ["switch main.js secret"]],
  ["uniform", { "presentation/sky.js": clean["presentation/sky.js"].replace("uniform float hue;", "uniform float hue;\nuniform vec3 moon;") }, ["uniform presentation/sky.js moon"]],
  ["uniform", { "presentation/sky.js": clean["presentation/sky.js"].replace("uniforms: {", "uniforms: { moon: { value: 2 },") }, ["uniform presentation/sky.js moon"]],
  ["define", { "presentation/sky.js": clean["presentation/sky.js"].replace("#ifdef STARS", "#ifdef MOON\n#endif\n#ifdef STARS") }, ["define presentation/sky.js MOON"]],
  ["define", { "presentation/sky.js": clean["presentation/sky.js"].replace("#ifdef STARS", "#define MOON 1\n#ifdef STARS") }, ["define presentation/sky.js MOON"]],
  ["style", plus("style.css", ".old-panel { color: red; }"), ["style style.css old-panel"]],
  ["script", { "package.json": '{"scripts":{"look":"node tools/look-check.js","dig":"node tools/dig.js && npm run fill"}}' }, ["script package.json dig: fill", "script package.json dig: tools/dig.js"]],
  ["selector", plus("tools/look-check.js", 'console.log("#old-button");'), ["selector tools/look-check.js #old-button"]],
  ["document", plus("README.md", "`presentation/moon.js`, `node tools/moon.js` and `npm run moon`"), ["document README.md npm run moon", "document README.md presentation/moon.js", "document README.md tools/moon.js"]],
  ["double", { "presentation/sky.js": clean["presentation/sky.js"] + `\nsky.far = ${long("things", "place")};` }, ["double presentation/crowd.js measure", "double presentation/sky.js function"]],
  ["root", { "moon.json": "{}" }, ["root moon.json"]],
  // The same text, but another n: no copy.
  ["double", { "presentation/sky.js": clean["presentation/sky.js"] + `\nconst n = 2;\nsky.far = ${long("things", "place").replace("0.25", "n")};`,
    "presentation/crowd.js": clean["presentation/crowd.js"].replace("0.25", "n") + "\nconst n = 3;" }, []],
]) test(`${kind}: ${wanted.join(", ")}`, (t) => {
  assert.ok(advice[kind]);
  assert.deepEqual(cases(t, changes).filter((id) => !usual.includes(id)), wanted);
});

test("no new clutter: node tools/clean-check.js says what and what to do", () => {
  const known = readKnown(join(here, "tools/clean-known.txt")), all = findings(here);
  assert.deepEqual(all.filter(({ id }) => !known.has(id)).map(({ id, kind, more }) => `${id} ${more} -> ${advice[kind]}`), []);
  for (const reason of Object.values(allowed)) assert.ok(reason.length > 10, "an exception needs a reason");
});
