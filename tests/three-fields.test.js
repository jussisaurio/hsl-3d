// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { checkedWith, threeFields, threeOnFields } from "../infrastructure/three-fields.js";

const path = fileURLToPath(new URL("./three.module.js", import.meta.resolve("three")));
const source = await readFile(path, "utf8");
// One function of the file, with its new table.
const part = (code, name) => code.slice(code.indexOf(`function ${name}(`), code.indexOf("\n}\n", code.indexOf(`function ${name}(`)) + 2);

test("the version of Three is the one that was looked at", async () => {
  const { version } = JSON.parse(await readFile(new URL("../package.json", import.meta.resolve("three")), "utf8"));
  assert.equal(version, checkedWith);
});

test("the build and the development server change the same file, others stay", async () => {
  const plugin = threeFields(), built = plugin.transform(source, path).code;
  assert.notEqual(built, source);
  assert.equal(plugin.transform("x", "/x/three/build/three.core.js"), undefined);
  let load;
  plugin.config().optimizeDeps.esbuildOptions.plugins[0].setup({ onLoad: (_, call) => { load = call; } });
  assert.equal((await load({ path })).contents, built);
});

test("a Three with other words stops the build", () => {
  assert.throws(() => threeOnFields(source.replace("const buffers = new WeakMap();", "const buffers = new Map();")), /Three has changed/);
  assert.throws(() => threeOnFields(source.replace("function WebGLProperties() {", "function Properties() {")), /Three has changed/);
});

test("an attribute is sent once, again when it changes, and anew after it was let go", () => {
  const calls = [], gl = new Proxy({}, { get: (_, name) => name === "createBuffer" ? () => ({}) : /^[a-z]/.test(name) ? () => { calls.push(name); } : name });
  const attributes = new Function(part(threeOnFields(source), "WebGLAttributes") + "\nreturn WebGLAttributes;")()(gl);
  const data = { isInterleavedBuffer: true, version: 0, array: new Float32Array(8), usage: 1, updateRanges: [], onUploadCallback() {} };
  const one = { isInterleavedBufferAttribute: true, data }, other = { isInterleavedBufferAttribute: true, data };
  const sent = () => calls.splice(0).filter((name) => /Data$/.test(name)).join();
  attributes.update(one, 1); attributes.update(other, 1);
  assert.equal(sent(), "bufferData");
  assert.equal(attributes.get(one), attributes.get(other));
  data.version++; attributes.update(other, 1); attributes.update(one, 1);
  assert.equal(sent(), "bufferSubData");
  attributes.remove(one);
  assert.equal(attributes.get(other), undefined);
  attributes.update(one, 1);
  assert.equal(sent(), "bufferData");
});
