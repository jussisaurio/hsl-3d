import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parseAst } from "vite";
import { loadingLab } from "../loading-lab.js";
import { recipeReport } from "../tools/recipe-trace.js";

test("recipe probes parse and stay separate from frame timing probes", () => {
  const lab = loadingLab({ recipes: true });
  for (const name of ["gpu/context", "gpu/word-table"]) {
    const source = readFileSync(new URL("../" + name + ".js", import.meta.url), "utf8");
    const code = lab.transform(source, "/" + name + ".js");
    parseAst(code);
    assert.doesNotMatch(code, /mipTrace/);
    if (name === "gpu/context") assert.match(code, /gl.recipeTrace/);
    else assert.match(code, /row, key/);
  }
  assert.equal(lab.transform("", "/main.js"), undefined);
});

const states = [{ multisample: { count: 4 } }, { multisample: { count: 1 } }];
const list = [
  ["a", [], "f", 0, 0, 1],
  ["a", [], "f", 1, 1, 1],
  ["alias", [], "f", 1, 2, 1],
  ["a", ["color"], "p", 0, 0, 1],
];
const table = { mark: "example", pipelines: { states, list } };
const row = (i, start, end, extra = {}) => {
  const [key, ints, kinds, state] = list[i];
  return { key, ints, kinds, recipe: states[state], started: start, ended: end, sources: [[i, 0]], ...extra };
};

test("the same key with a different state or vertex and sampler types is a separate build", () => {
  const trace = [
    row(0, 0, 30, { requested: 10, drawn: 40 }),
    row(1, 10, 40, { sources: [[1, 0], [2, 1]] }),
    row(3, 20, 50, { requested: 60 }),
  ];
  const result = recipeReport(trace, table, 40);
  assert.equal(result.opening, 3);
  assert.equal(result.unused, 1);
  assert.equal(result.busy, 40);
  assert.deepEqual(result.entries.map(e => e.state), [0, 1, 0]);
  assert.deepEqual(result.entries[1].sources, [[1, 0], [2, 1]]);
  assert(Math.abs(result.unusedShare - (5 + 10 / 3 + 5)) < 1e-8);
  assert(Math.abs(result.entries.reduce((n, e) => n + e.share, 0) - 40) < 1e-8);
});

test("exclude idle time, count in-flight work to the cutoff and distinguish an unlisted demand", () => {
  const recipe = { different: true };
  const report = recipeReport([
    row(0, 1, 4, { sources: [[0, 1]] }),
    row(1, 9, undefined, { sources: [], recipe, requested: 8 }),
    row(3, undefined, undefined),
  ], table, 12);
  assert.equal(report.busy, 6);
  assert.equal(report.unusedShare, 0);
  assert.equal(report.entries[0].opening, false);
  assert.equal(report.entries[1].recipe, recipe);
  assert.equal(report.entries[2].share, 0);
});

test("a missing probe or a mismatched packed row fails loudly", () => {
  assert.throws(() => recipeReport(undefined, table, 10), /No recipe probes/);
  assert.throws(() => recipeReport([row(1, 0, 1, { recipe: states[0] })], table, 10), /row 1/);
});
