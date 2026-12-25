// Three's WebGL backend resolves GLSL includes by name at runtime, which
// keeps even the unused physical lighting library in a tree-shaken build.
// Specialize the renderer only after Rollup has visited the entire graph
// (including dynamic imports). Never edit the installed library.
import { ShaderChunk } from "three";
import { fileURLToPath } from "node:url";

const renderer = fileURLToPath(import.meta.resolve("three"));
const core = fileURLToPath(
  new URL("./three.core.js", import.meta.resolve("three")),
);
const materials = {
  MeshLambertMaterial: "meshlambert",
  MeshMatcapMaterial: "meshmatcap",
  MeshNormalMaterial: "meshnormal",
  MeshPhongMaterial: "meshphong",
  MeshStandardMaterial: "meshphysical",
  MeshPhysicalMaterial: "meshphysical",
  MeshToonMaterial: "meshtoon",
  ShadowMaterial: "shadow",
};
const library = new Map(
  Object.entries(materials).map(([name, shader]) => [
    name.replace(/^Mesh|Material$/g, "").toLowerCase(),
    shader,
  ]),
);

function includes(code, roots) {
  for (const [, name] of code.matchAll(/#include\s*<([\w]+)>/g))
    roots.add(name);
}

export function rendererShaders() {
  const needed = new Set();
  return {
    name: "hsl-webgl-materials",
    apply: "build",
    buildStart() {
      needed.clear();
    },
    moduleParsed({ id, code }) {
      if (!code || id === renderer || id === core || id.includes("/three/src/")) return;
      includes(code, needed);
      // The RoundedBoxGeometry documentation demonstrates a Standard
      // material. Only real imports, identifiers and string lookups count.

      const direct = code.includes("ShaderLib");
      function inspect(node) {
        if (!node || typeof node !== "object") return;
        const key =
          node.type === "Identifier"
            ? node.name
            : node.type === "Literal"
              ? node.value
              : null;
        if (typeof key === "string") {
          if (Object.hasOwn(ShaderChunk, key)) needed.add(key);
          const shader = Object.hasOwn(materials, key)
            ? materials[key]
            : direct && library.get(key);
          if (shader) {
            needed.add(shader + "_vert");
            needed.add(shader + "_frag");
          }
        }
        for (const child of Object.values(node)) inspect(child);
      }
      if (
        /ShaderChunk|ShaderLib/.test(code) ||
        Object.keys(materials).some((name) => code.includes(name))
      )
        inspect(this.parse(code));
    },
    renderChunk(code, chunk) {
      if (!Object.hasOwn(chunk.modules, renderer)) return;
      const declarations = new Map();
      for (const statement of this.parse(code).body) {
        if (statement.type === "VariableDeclaration")
          for (const d of statement.declarations)
            declarations.set(d.id.name, d.init);
      }
      const table = declarations.get("ShaderChunk");
      if (table?.type !== "ObjectExpression")
        throw Error("Check Three shader table after renderer upgrade");
      const bindings = new Map();
      for (const entry of table.properties) {
        const name = entry.key.name;
        const literal = declarations.get(entry.value.name);
        if (literal?.type !== "Literal" || literal.value !== ShaderChunk[name])
          throw Error("Unexpected Three shader binding " + name);
        bindings.set(name, literal);
      }
      const candidates = new Set();
      for (const shader of Object.values(materials)) {
        candidates.add(shader + "_vert");
        candidates.add(shader + "_frag");
      }
      const live = new Set(needed);
      for (const name of bindings.keys())
        if (/_(vert|frag)$/.test(name) && !candidates.has(name)) live.add(name);
      // WebGLProgram also prepends these outside the material sources.
      live.add("tonemapping_pars_fragment");
      live.add("colorspace_pars_fragment");
      for (const set of [candidates, live])
        for (const key of set)
          if (ShaderChunk[key]) includes(ShaderChunk[key], set);
      const edits = [];
      for (const name of candidates) {
        if (live.has(name)) continue;
        const literal = bindings.get(name);
        if (!literal) throw Error("Missing renderer shader " + name);
        edits.push(literal);
      }
      // Leave an explicit compile diagnostic if an unsupported dynamic lookup
      // ever reaches a removed shader. Retain every other byte of the module.
      for (const { start, end } of edits.sort((a, b) => b.start - a.start))
        code =
          code.slice(0, start) +
          '"#error Unbundled Three material"' +
          code.slice(end);
      return { code, map: null };
    },
  };
}
