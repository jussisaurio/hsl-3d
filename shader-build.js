import { createHash } from "node:crypto";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const folders = [root, root + "/presentation"];
const shader =
  /\b(?:(?:vec[234]|float)\s*(?:\(|\s+\w+\s*[;=,(])|uniform\s+\w+\s+\w+|gl_Position\s*=|gl_FragColor\s*=)/;

const uncommented = (raw) =>
  raw.replace(/\n[ \t]*\/\/[^\r\n]*(?=\r?\n)/g, "\n");

// Strip whole comment lines and indentation within literal segments.
// Keep newlines for shader diagnostics and preprocessor directives.
// The page also learns which shaders it carries, because browsers have to
// link new ones once. index.html shows its title again for them.
export function shaderBuild() {
  const sources = new Map();
  return {
    name: "hsl-shader-comments",
    enforce: "pre",
    apply: "build",
    transformIndexHtml(html) {
      const hash = createHash("sha256");
      for (const id of [...sources.keys()].sort()) hash.update(sources.get(id));
      // Vite puts the style sheet in the head, where the first picture would
      // wait for it. The title only needs what the page itself carries.
      const sheet = html.match(/\n *<link rel="stylesheet"[^>]*>/)?.[0] ?? "";
      return html.replace(sheet, "").replace("<!-- styles -->", () => sheet.trim())
        .replace("__SHADERS__", hash.digest("hex").slice(0, 8))
        // Nobody minifies what the page carries itself.
        .replace(/ *\/\*[^]*?\*\/\n?|^ *\/\/ .*\n/gm, "");
    },
    transform(code, id) {
      if (
        !(folders.includes(dirname(id)) || id.endsWith("/three/build/three.module.js")) ||
        !id.endsWith(".js") ||
        !code.includes("`") ||
        !shader.test(code)
      )
        return;
      const edits = [];
      let text = "";
      function visit(node) {
        if (!node || typeof node !== "object") return;
        if (node.type === "TaggedTemplateExpression") return;
        if (node.type === "TemplateLiteral") {
          const parts = node.quasis;
          if (
            !parts.some((q) => shader.test(q.value.raw)) ||
            parts.some((q) =>
              // An escape matters in the code only: a quoted word in a
              // comment kept all comments of its shader.
              /\/\*|@license|copyright|sourceURL/i.test(q.value.raw) ||
              uncommented(q.value.raw).includes("\\"),
            )
          )
            return;
          for (const q of parts) {
            const raw = code.slice(q.start, q.end);
            const clean = uncommented(raw).replace(/\n[ \t]+(?=\S)/g, "\n");
            text += clean;
            if (clean !== raw) edits.push([q.start, q.end, clean]);
          }
          return;
        }
        for (const child of Object.values(node)) visit(child);
      }
      visit(this.parse(code));
      // Three may lie outside this folder. The mark must not change with the place of
      // the checkout.
      sources.set(id.startsWith(root + "/") ? id.slice(root.length) : id.slice(id.lastIndexOf("/node_modules/")), text);
      if (!edits.length) return;
      for (const [start, end, clean] of edits.sort((a, b) => b[0] - a[0]))
        code = code.slice(0, start) + clean + code.slice(end);
      return { code, map: null };
    },
  };
}
