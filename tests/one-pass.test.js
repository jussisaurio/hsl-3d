import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import test from "node:test";

// Three draws a transparent material with two sides twice, first the backs and then
// the fronts, and looks for its program anew each time, in every picture. Where that
// is not wanted the material says `forceSinglePass`. Snow banks are thick, so
// their backs have to come first.
const thick = new Set(["snow-banks.js"]);
test("nothing transparent is drawn twice by accident", () => {
  const files = [".", "presentation"].flatMap((folder) => readdirSync(folder).filter((name) => name.endsWith(".js")).map((name) => (folder === "." ? "" : folder + "/") + name));
  const twice = files.filter((file) => {
    const text = readFileSync(file, "utf8");
    // Shaders are left out, then each list of settings stands by itself.
    return [...text.replace(/`[^`]*`/g, "``").matchAll(/new T\.\w*Material\(\{([\s\S]*?)\n? *\}\)/g)]
      .some(([, how]) => /transparent: true/.test(how) && /DoubleSide/.test(how) && !/forceSinglePass: true/.test(how));
  });
  assert.deepEqual(twice.filter((file) => !thick.has(file)), []);
});
