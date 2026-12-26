import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { ShaderChunk } from "three";
import { rendererShaders } from "../renderer-shaders.js";
import assert from "node:assert/strict";
import { parseAst } from "rollup/parseAst";
import { resolve } from "node:path";
import { shaderBuild } from "../shader-build.js";

function build(code, file = "world.js") {
  return (
    shaderBuild().transform.call({ parse: parseAst }, code, resolve(file))
      ?.code ?? code
  );
}
const sample =
  "const src = `uniform float x;\n // remove\n#ifdef FOG\n${fog}\n// remove\n#endif\n// ${keep}\nvoid main(){} // inline\n`;";
assert.equal(build(sample), sample.replaceAll(/ *\/\/ remove/g, ""));
assert.equal(
  build(
    "const src = `uniform float a;\n    void main(){\n  gl_FragColor=vec4(a);\n}`;",
  ),
  "const src = `uniform float a;\nvoid main(){\ngl_FragColor=vec4(a);\n}`;",
);
assert.equal(build(sample, "node_modules/other.js"), sample);
for (const src of [
  sample.replace("uniform float", "text"),
  sample.replace("= ", "= String.raw"),
  sample.replace("// remove", "// @license original"),
  sample.replace("#ifdef", "/* #ifdef"),
  sample.replace("x;", "x;\\"),
])
  assert.equal(build(src), src);

// A quoted word in a comment keeps no comments.
assert.equal(
  build("const src = `uniform float a;\n // \\`a\\` is one\nfloat b=a;`;"),
  "const src = `uniform float a;\n\nfloat b=a;`;",
);

// The page's shader mark changes with the shaders and with nothing else.
function mark(...codes) {
  const plugin = shaderBuild();
  codes.forEach((code, i) =>
    plugin.transform.call({ parse: parseAst }, code, resolve(`part${i}.js`)));
  return plugin.transformIndexHtml("__SHADERS__");
}
assert.match(mark(sample), /^[0-9a-f]{8}$/);
assert.equal(mark(sample), mark(sample.replace("const src", "// moved\nconst text")));
assert.notEqual(mark(sample), mark(sample.replace("float x", "float y")));
// A text may move to another file or another place in its own.
const other = sample.replace("const src", "const next").replace("float x", "float y");
assert.equal(mark(sample + other), mark(sample, other));
assert.equal(mark(sample, other), mark(other, sample));
// Every single change still counts: a text more, one less, one of two copies, or a value
// that now goes in somewhere else.
assert.notEqual(mark(sample, other), mark(sample));
assert.notEqual(mark(sample, sample), mark(sample));
assert.notEqual(mark(sample, sample), mark(sample, other));
assert.notEqual(mark("const s = `float a=${x}1.;`;"), mark("const s = `float a=1.${x};`;"));
// Three lies elsewhere in a copy of the project, and the mark stays the same.
const elsewhere = (folder) => {
  const plugin = shaderBuild();
  for (const [id, code] of [[resolve("part.js"), sample], [folder + "/node_modules/three/build/three.module.js", sample.replace("float x", "float z")]])
    plugin.transform.call({ parse: parseAst }, code, id);
  return plugin.transformIndexHtml("__SHADERS__");
};
assert.equal(elsewhere("/a"), elsewhere("/a/much/longer/path/that/ends/in/another/place/with/many/letters/more/than/this/project/has/itself/z"));
// The first picture is the title, which must not wait for the style sheet.
assert.equal(shaderBuild().transformIndexHtml(
  '<head>\n  <link rel="stylesheet" crossorigin href="/a.css">\n</head><div id="title"></div><!-- styles --><main>'),
  '<head>\n</head><div id="title"></div><link rel="stylesheet" crossorigin href="/a.css"><main>');

assert.equal(shaderBuild().transformIndexHtml(
  '<style>\n  /* Two\n     lines */\n  p { color: red }\n</style>\n<script>\n  // Why.\n  open("https://a.b/c"); // stays\n</script>'),
  '<style>\n  p { color: red }\n</style>\n<script>\n  open("https://a.b/c"); // stays\n</script>');

// Build against the installed Three.js, including renderer-injected chunks.
// A material referenced from a lazy module must keep its complete shaders.
const renderer = fileURLToPath(import.meta.resolve("three"));
const source = readFileSync(renderer, "utf8");
const shaderTable = (modules) => {
  const plugin = rendererShaders();
  const context = { parse: parseAst };
  for (const [i, code] of modules.entries())
    plugin.moduleParsed.call(context, { id: "app-" + i + ".js", code });
  const result = plugin.renderChunk.call(context, source, {
    modules: { [renderer]: {} },
  });
  const vars = new Map();
  for (const node of parseAst(result.code).body)
    if (node.type === "VariableDeclaration")
      for (const entry of node.declarations)
        vars.set(entry.id.name, entry.init);
  const chunks = Object.fromEntries(
    vars
      .get("ShaderChunk")
      .properties.map((p) => [p.key.name, vars.get(p.value.name).value]),
  );
  for (const [key, body] of Object.entries(chunks)) {
    if (body.startsWith("#error")) continue;
    assert.equal(body, ShaderChunk[key]);
    for (const [, name] of body.matchAll(/#include\s*<([\w]+)>/g))
      assert.equal(chunks[name], ShaderChunk[name], key + " includes " + name);
  }
  return chunks;
};
const simple = shaderTable([
  "/** new THREE.MeshStandardMaterial() */ new THREE.MeshBasicMaterial()",
]);
for (const name of [
  "meshbasic_frag",
  "meshbasic_vert",
  "colorspace_pars_fragment",
  "tonemapping_pars_fragment",
  "depth_vert",
  "cube_frag",
])
  assert.equal(simple[name], ShaderChunk[name]);
assert.match(simple.meshphysical_frag, /^#error/);
assert.match(simple.lights_physical_pars_fragment, /^#error/);
const standard = shaderTable([
  "import('./late.js')",
  "import {MeshStandardMaterial as P} from 'three'; new P()",
]);
assert.equal(standard.meshphysical_frag, ShaderChunk.meshphysical_frag);
assert.equal(
  standard.lights_physical_pars_fragment,
  ShaderChunk.lights_physical_pars_fragment,
);
const custom = shaderTable([
  "const body = '#include <lights_phong_pars_fragment>'",
  "const shader = ShaderLib['toon']",
]);
assert.equal(
  custom.lights_phong_pars_fragment,
  ShaderChunk.lights_phong_pars_fragment,
);
assert.equal(custom.meshtoon_vert, ShaderChunk.meshtoon_vert);
assert.match(custom.meshphysical_frag, /^#error/);

const complete = shaderTable([
  "import {MeshLambertMaterial, MeshMatcapMaterial, MeshNormalMaterial, MeshPhongMaterial, MeshPhysicalMaterial, MeshToonMaterial, ShadowMaterial} from 'three';",
]);
assert.deepEqual(complete, ShaderChunk);
