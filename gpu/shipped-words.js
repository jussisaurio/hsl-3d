import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The table of tools/program-tour.js, as it lies in the repository and goes into the
// build. Each program in it is found by its own GLSL. So a table from before a change
// is still right, only what has changed is missing and translated by each visitor.
const place = (root) => join(root, "gpu", "words-table.json");
// Another translator writes other WGSL for the same text.
const translator = (root) => ["wgsl.js", "dusk-once.js"].reduce((hash, name) => hash.update(readFileSync(join(root, "gpu", name))), createHash("sha256")).digest("hex").slice(0, 8);
// The mark that the page has for its shaders, see shader-build.js.
export function markOf(html) {
  const mark = html.match(/const shaders = "([0-9a-f]{8})"/)?.[1];
  if (!mark) throw Error("The page does not name its shaders");
  return mark;
}
export function keepWords(root, mark, table) {
  writeFileSync(place(root), JSON.stringify({ mark, translator: translator(root), ...table }));
  return place(root);
}
export function shippedWords(root, mark) {
  const bytes = readFileSync(place(root)), made = JSON.parse(bytes);
  return { bytes, current: made.mark === mark, usable: made.translator === translator(root) };
}

// Gzip forgets repeats after 32 KiB and can't share the day's dictionary with dusk.
// Index short prefixes at build time. Keep only long, exact matches to earlier
// complete parts so the browser can expand either delivery in one forward pass.
export function compressWords([day, dusk]) {
  const all = day.parts.concat(dusk.parts);
  const head = new Uint32Array(1 << 20);
  const count = all.reduce((n, text) => n + text.length, 1);
  const next = new Uint32Array(count), source = new Uint32Array(count), offset = new Uint32Array(count);
  let entries = 0;
  function bucket(text, at) {
    let hash = 0;
    for (let j = at; j < at + 12; j++) hash = Math.imul(hash ^ text.charCodeAt(j), 16777619);
    return hash & (head.length - 1);
  }
  const packed = all.map((text, index) => {
    // Shorter references pay off across files. Within a file leave these to gzip.
    const min = index < day.parts.length ? 90 : 42;
    const tokens = [];
    let literal = 0;
    for (let i = 0; i <= text.length - min; i++) {
      let best = 0, match = 0;
      for (let h = head[bucket(text, i)], tries = 0; h && tries < 6; h = next[h], tries++) {
        const other = all[source[h]], from = offset[h];
        if (text[i + best] !== other[from + best]) continue;
        let size = 0;
        while (i + size < text.length && text[i + size] === other[from + size]) size++;
        if (size > best) { best = size; match = h; }
      }
      if (best < min) continue;
      if (literal < i) tokens.push(text.slice(literal, i));
      tokens.push(source[match], offset[match], best);
      literal = i + best;
      i = literal - 1;
    }
    for (let i = 0; i <= text.length - 42; i++) {
      const key = bucket(text, i);
      next[++entries] = head[key];
      head[key] = entries;
      source[entries] = index;
      offset[entries] = i;
    }
    if (!tokens.length) return text;
    if (literal < text.length) tokens.push(text.slice(literal));
    return tokens;
  });
  return [{ ...day, parts: packed.slice(0, day.parts.length) }, { ...dusk, parts: packed.slice(day.parts.length) }];
}
