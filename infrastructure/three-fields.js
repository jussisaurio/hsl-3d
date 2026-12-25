import { readFile } from "node:fs/promises";

// Three keeps what the card holds of an attribute, a material or a picture in a WeakMap,
// and asks it for every attribute in sight, several times a picture. Each answer lies
// somewhere else in memory. The page has one renderer, so the answer can lie on the
// object itself. Every place has to be there exactly once, or the build stops.
export const checkedWith = "0.187.0";
const kept = (name) => `{
	has: ( o ) => o.${name} !== undefined,
	get: ( o ) => o.${name},
	set: ( o, v ) => { o.${name} = v; },
	delete: ( o ) => { o.${name} = undefined; }
}`;
// The function, how its table is made, and the name of the field.
const tables = [
  ["function WebGLAttributes( gl ) {", "const buffers = new WeakMap();", "__cardBuffer"],
  ["function WebGLObjects( gl, geometries, attributes, bindingStates, info ) {", "let updateMap = new WeakMap();", "__cardFrame"],
  ["function WebGLProperties() {", "let properties = new WeakMap();", "__cardProperties"],
];
export function threeOnFields(code) {
  for (const [owner, made, field] of tables) {
    const from = code.indexOf(owner), at = code.indexOf(made, from);
    if (from < 0 || at < 0 || code.indexOf(owner, from + 1) >= 0 || code.slice(from + owner.length, at).trim())
      throw Error(`Three has changed: look at ${owner} again, and at infrastructure/three-fields.js`);
    code = code.slice(0, at) + made.replace("new WeakMap()", kept(field)) + code.slice(at + made.length);
  }
  return code;
}
const file = /\/three\/build\/three\.module\.js$/;
export const threeFields = () => ({
  name: "three-fields",
  enforce: "pre",
  // The development server packs Three on its own, before any plugin sees it.
  config: () => ({ optimizeDeps: { esbuildOptions: { plugins: [{
    name: "three-fields",
    setup: (build) => build.onLoad({ filter: file }, async ({ path }) => ({ contents: threeOnFields(await readFile(path, "utf8")), loader: "js" })),
  }] } } }),
  transform: (code, id) => file.test(id) ? { code: threeOnFields(code), map: null } : undefined,
});
