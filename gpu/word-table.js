import { placed } from "./wgsl.js";

// The WGSL of every program of the city in one file, made at build time. Programs share
// most of their functions, so each function is written down once and a program is a
// list of numbers.

// What a program is found by: its final GLSL, and whether it draws points.
export function keyOf(vertex, fragment, points = false) {
  let a = 0xdeadbeef, b = points ? 0x5bd1e995 : 0x41c6ce57;
  for (const text of [vertex, fragment]) {
    for (let i = 0; i < text.length; i++) {
      const c = text.charCodeAt(i);
      a = Math.imul(a ^ c, 2654435761);
      b = Math.imul(b ^ c, 1597334677);
    }
    // Where one text ends and the other begins.
    a = Math.imul(a ^ (a >>> 16) ^ text.length, 2246822507);
    b = Math.imul(b ^ (b >>> 13), 3266489909);
  }
  return (a >>> 0).toString(36) + "-" + (b >>> 0).toString(36);
}

const pieces = (text) => text.split(/\n(?=fn |@|struct |const |var<)/);
export function packWords(programs) {
  const parts = [], at = new Map(), table = {};
  const id = (text) => {
    if (!at.has(text)) at.set(text, parts.push(text) - 1);
    return at.get(text);
  };
  for (const [key, { vertex, fragment, layout, slots, attributes, outputs }] of [...programs].sort(([a], [b]) => a < b ? -1 : 1))
    table[key] = [pieces(vertex).map(id), pieces(fragment).map(id), layout.map(({ name, type, size }) => id([name, type, size].join())),
      slots.map((slot) => id(JSON.stringify(slot))), attributes.map((attribute) => id(JSON.stringify(attribute))), outputs];
  return { parts, table };
}
export function readWords({ parts, table }) {
  const read = new Map(), text = (list) => list.map((n) => parts[n]).join("\n"), facts = (list) => list.map((n) => JSON.parse(parts[n]));
  return {
    keys: Object.keys(table),
    get(key) {
      if (read.has(key) || !Object.hasOwn(table, key)) return read.get(key);
      const [vertex, fragment, fields, slots, attributes, outputs] = table[key];
      const words = {
        vertex: text(vertex), fragment: text(fragment),
        ...placed(fields.map((n) => { const [name, type, size] = parts[n].split(","); return { name, type, size: +size }; })),
        slots: facts(slots), attributes: facts(attributes), outputs,
      };
      read.set(key, words);
      return words;
    },
  };
}
