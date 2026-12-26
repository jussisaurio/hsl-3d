import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { tunnelCabin, underSea } from "../metro-cabin.js";

// The metro takes the shaders of all cabins and changes a few places in them.
// When one of those is worded anew the metro has no inside any more, and with
// it no seat: only a warning in the console tells.
const source = ["vehicles.js", "interior-finish.js"].map((name) => readFileSync(new URL("../" + name, import.meta.url), "utf8")).join("\n");
for (const [name, text] of [["as written", source], ["without spaces, as in the build", source.replace(/\s*([^\w\s])\s*/g, "$1")]])
  test("the cabin of the metro finds its places in the shaders " + name, () => {
    const body = { vertexShader: text, fragmentShader: text, uniforms: {} }, glass = { vertexShader: text, fragmentShader: text, uniforms: {} };
    tunnelCabin(body, glass);
    assert.match(body.fragmentShader, /mix\(1\.55,\.\d+,outside\)/);
    assert.match(body.fragmentShader, /tunnelRun\.y>0\.\?tunnelSweep\(p,cn\)/);
    assert.notEqual(underSea(text), text);
  });
