import { basename } from "node:path";
import { gzipSync } from "node:zlib";
import { transform } from "esbuild";

// What each module adds to the scripts of the opening. A chunk is compressed as one, so
// its bytes are shared out by what each module weighs alone, minified and compressed.
// `scripts` are its paths, `sizes` their compressed bytes, `modules` the chunks by path.
export async function openingWeight(scripts, sizes, modules) {
  const rows = [];
  for (const path of scripts) {
    const parts = [];
    for (const [id, { code }] of Object.entries(modules.get(path)?.modules ?? {})) {
      if (!code) continue;
      const small = await transform(code, { minify: true, format: "esm", target: "esnext" });
      parts.push([id.replace(/^\0/, "").replace(/\?.*$/, ""), gzipSync(small.code, { level: 9 }).length]);
    }
    if (!parts.length) { rows.push({ name: basename(path), bytes: sizes.get(path), path }); continue; }
    const sum = parts.reduce((total, [, bytes]) => total + bytes, 0);
    for (const [id, bytes] of parts) rows.push({ name: id, bytes: Math.round(sizes.get(path) * bytes / sum), path });
  }
  return rows.sort((a, b) => b.bytes - a.bytes);
}
