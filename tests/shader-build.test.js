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
  build("const src = `uniform float a;\n    void main(){\n  gl_FragColor=vec4(a);\n}`;"),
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
