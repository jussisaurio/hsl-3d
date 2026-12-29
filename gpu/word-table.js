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
// The web server packs with gzip, which only remembers the last 32 KB. Functions of the
// same name are variants of each other, so they stand together. That saves a quarter.
const title = (part) => part.match(/^(?:fn|struct|const) (\w+)|^@group\S*?var(?:<\w+>)? ?(\w+)|^var<private> ?(\w+)/)?.slice(1).find(Boolean).replace(/_(dusk|day|night)_\w+$/, "_$1") ?? "~";
// By day `daylight` is a uniform, at dusk a variable: the one word in which the two
// programs of a material differ. It is written like the variable in both, and a sixth
// list says which programs have to be changed back.
const uniform = "(U.daylight_!=0u)", variable = /\bdaylight_\b(?!:)/g;
export function packWords(programs) {
  const table = {}, all = new Set(), note = (text) => { text = text.replaceAll(uniform, "daylight_"); all.add(text); return text; };
  for (const [key, { vertex, fragment, layout, slots, attributes, outputs }] of programs)
    table[key] = [pieces(vertex).map(note), pieces(fragment).map(note), layout.map(({ name, type, size }) => note([name, type, size].join())),
      slots.map((slot) => note(JSON.stringify(slot))), attributes.map((attribute) => note(JSON.stringify(attribute))), outputs, +(vertex + fragment).includes(uniform)];
  const order = (a, b) => a < b ? -1 : a > b ? 1 : 0;
  const parts = [...all].map((part) => [title(part), part]).sort(([a, x], [b, y]) => order(a, b) || x.length - y.length || order(x, y)).map(([, part]) => part);
  const at = new Map(parts.map((part, i) => [part, i]));
  return { parts, table: Object.fromEntries(Object.entries(table).sort(([a], [b]) => order(a, b))
    .map(([key, [...lists]]) => [key, [...lists.slice(0, 5).map((list) => list.map((part) => at.get(part))), ...lists.slice(5)]])) };
}
// Two tables of one: what the day needs, and what only dusk does (dusk-once.js names its
// functions so). The second goes on counting where the parts of the first end. `late` in the
// first says whose words are in the second.
export function splitWords({ parts, table, ...more }) {
  const dusk = parts.map((part) => part.startsWith("fn litMain_dusk_")), late = new Set(Object.keys(table).filter((key) => table[key].slice(0, 2).flat().some((n) => dusk[n])));
  const byDay = new Set(Object.keys(table).filter((key) => !late.has(key)).flatMap((key) => table[key].slice(0, 5).flat()));
  const order = [parts.map((_, n) => n).filter((n) => byDay.has(n)), parts.map((_, n) => n).filter((n) => !byDay.has(n))], at = new Map(order.flat().map((n, i) => [n, i]));
  const those = (wanted) => Object.fromEntries(Object.entries(table).filter(([key]) => late.has(key) === wanted).map(([key, row]) => [key, [...row.slice(0, 5).map((list) => list.map((n) => at.get(n))), ...row.slice(5)]]));
  const [first, second] = order.map((list) => list.map((n) => parts[n]));
  return [{ ...more, late: [...late], parts: first, table: those(false) }, { parts: second, table: those(true) }];
}
// Literal strings alternate freely with triples of part number, offset and length.
function append(parts, delivery) {
  for (const part of delivery) {
    if (typeof part === "string") { parts.push(part); continue; }
    let text = "";
    for (let i = 0; i < part.length;) {
      const token = part[i++];
      if (typeof token === "string") text += token;
      else {
        const start = part[i++];
        text += parts[token].slice(start, start + part[i++]);
      }
    }
    parts.push(text);
  }
}
export function readWords({ parts: first, table, late = [] }) {
  const parts = [];
  append(parts, first);
  const read = new Map(), same = new Map(), facts = (list) => list.map((n) => JSON.parse(parts[n]));
  return {
    keys: Object.keys(table),
    late: new Set(late),
    add(second) { append(parts, second.parts); table = { ...table, ...second.table }; },
    get(key) {
      if (read.has(key) || !Object.hasOwn(table, key)) return read.get(key);
      const [vertex, fragment, fields, slots, attributes, outputs, byDay] = table[key];
      const text = (list) => list.map((n) => byDay && !parts[n].startsWith("struct Uniforms") ? parts[n].replace(variable, uniform) : parts[n]).join("\n");
      // GLSL that differs only in unused defines is one program here, and its pipeline
      // can be shared.
      const id = JSON.stringify(table[key]);
      if (same.has(id)) return read.set(key, same.get(id)).get(key);
      const words = {
        vertex: text(vertex), fragment: text(fragment),
        ...placed(fields.map((n) => { const [name, type, size] = parts[n].split(","); return { name, type, size: +size }; })),
        slots: facts(slots), attributes: facts(attributes), outputs,
      };
      same.set(id, words);
      read.set(key, words);
      return words;
    },
  };
}

// Pipelines, see `recipes` in context.js, in the order in which a visit needs them. Many
// share their state, which is written once. `group` says when: 0 in the first minute, 1 in
// the first minute at dusk or with snow, 2 elsewhere, 3 elsewhere at dusk, 4 with snow.
// `use` is 1 for visits with four samples, 2 for slow phones with one (plainTouch in
// device.js), 3 for both.
export function packRecipes(recipes) {
  const states = [], at = new Map();
  const list = recipes.map(({ key, ints, kinds, recipe, group = 0, use = 1 }) => {
    const text = JSON.stringify(recipe);
    if (!at.has(text)) at.set(text, states.push(recipe) - 1);
    return [key, ints, kinds, at.get(text), group, use];
  });
  return { states, list };
}
export const readRecipes = ({ pipelines }) => pipelines?.list.map(([key, ints, kinds, state, group, use]) => ({ key, ints, kinds, recipe: pipelines.states[state], group, use })) ?? [];
