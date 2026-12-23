import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const folders = [root, root + "/presentation"];
const shader =
  /\b(?:(?:vec[234]|float)\s*(?:\(|\s+\w+\s*[;=,(])|uniform\s+\w+\s+\w+|gl_Position\s*=|gl_FragColor\s*=)/;

// Strip whole comment lines and indentation within literal segments.
// Keep newlines for shader diagnostics and preprocessor directives.
export function shaderBuild() {
  return {
    name: "hsl-shader-comments",
    enforce: "pre",
    apply: "build",
    transform(code, id) {
      if (
        !folders.includes(dirname(id)) ||
        !id.endsWith(".js") ||
        !code.includes("`") ||
        !shader.test(code)
      )
        return;
      const edits = [];
      function visit(node) {
        if (!node || typeof node !== "object") return;
        if (node.type === "TaggedTemplateExpression") return;
        if (node.type === "TemplateLiteral") {
          const parts = node.quasis;
          if (
            !parts.some((q) => shader.test(q.value.raw)) ||
            parts.some((q) =>
              /\/\*|\\|@license|copyright|sourceURL/i.test(q.value.raw),
            )
          )
            return;
          for (const q of parts) {
            const raw = code.slice(q.start, q.end);
            const clean = raw.replace(/\n[ \t]*\/\/[^\r\n]*(?=\r?\n)/g, "\n")
              .replace(/\n[ \t]+(?=\S)/g, "\n");
            if (clean !== raw) edits.push([q.start, q.end, clean]);
          }
          return;
        }
        for (const child of Object.values(node)) visit(child);
      }
      visit(this.parse(code));
      if (!edits.length) return;
      for (const [start, end, clean] of edits.sort((a, b) => b[0] - a[0]))
        code = code.slice(0, start) + clean + code.slice(end);
      return { code, map: null };
    },
  };
}
