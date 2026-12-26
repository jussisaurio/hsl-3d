// Runs the tree of a GLSL shader that gpu/wgsl.js has read, on numbers, without a card.
// Textures and derivatives are made up: the same place always gives the same value.
// For comparing two trees that should mean the same.
const width = (t) => +(t.match?.(/vec(\d)$/)?.[1] ?? 1), whole = (t) => /^[iu](nt|int|vec)/.test(t);
const hash = (...n) => { let h = 2166136261; for (const x of n.flat(9)) { h ^= Math.fround(Number(x)) * 4096 | 0; h = Math.imul(h ^ h >>> 13, 16777619); } return (h >>> 0) / 4294967296; };
const text = (s) => hash([...String(s)].map((c) => c.charCodeAt(0)));
const letters = { x: 0, r: 0, s: 0, y: 1, g: 1, t: 1, z: 2, b: 2, p: 2, w: 3, a: 3, q: 3 };
const clone = (v) => Array.isArray(v) ? v.map(clone) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, clone(x)])) : v;
const each = (f, ...v) => { const n = Math.max(...v.map((x) => Array.isArray(x) ? x.length : 0)); return n ? Array.from({ length: n }, (_, i) => f(...v.map((x) => Array.isArray(x) ? x[i] : x))) : f(...v); };
const dot = (a, b) => Array.isArray(a) ? a.reduce((s, x, i) => s + x * b[i], 0) : a * b;
const clamp = (x, a, b) => Math.min(Math.max(x, a), b), sat = (x) => clamp(x, 0, 1);
class Jump { constructor(kind, value) { this.kind = kind; this.value = value; } }

const builtin = {
  sin: Math.sin, cos: Math.cos, tan: Math.tan, asin: Math.asin, acos: Math.acos, exp: Math.exp, exp2: (x) => 2 ** x, log: Math.log, log2: Math.log2, sqrt: Math.sqrt, inversesqrt: (x) => 1 / Math.sqrt(x),
  abs: Math.abs, sign: Math.sign, floor: Math.floor, ceil: Math.ceil, trunc: Math.trunc, round: Math.round, roundEven: Math.round, fract: (x) => x - Math.floor(x), radians: (x) => x * Math.PI / 180, degrees: (x) => x * 180 / Math.PI,
  mod: (x, y) => x - y * Math.floor(x / y), pow: (x, y) => Math.max(0, x) ** y, min: Math.min, max: Math.max, clamp, step: (e, x) => x < e ? 0 : 1, atan: (y, x) => x === undefined ? Math.atan(y) : Math.atan2(y, x),
  smoothstep: (a, b, x) => { const t = sat((x - a) / (b - a)); return t * t * (3 - 2 * t); }, mix: (a, b, t) => typeof t === "boolean" ? t ? b : a : a * (1 - t) + b * t,
  dFdx: (x) => .01 * hash(x, 1) + .001, dFdy: (x) => .01 * hash(x, 2) + .001, fwidth: (x) => .01 * hash(x, 3) + .002,
  lessThan: (a, b) => a < b, greaterThan: (a, b) => a > b, lessThanEqual: (a, b) => a <= b, greaterThanEqual: (a, b) => a >= b, equal: (a, b) => a === b, notEqual: (a, b) => a !== b, not: (a) => !a,
  isnan: (x) => Number.isNaN(x), isinf: (x) => Math.abs(x) === Infinity, floatBitsToUint: (x) => Math.floor(hash(x) * 4294967295) >>> 0, uintBitsToFloat: (x) => hash(x), floatBitsToInt: (x) => hash(x) * 1e9 | 0, intBitsToFloat: (x) => hash(x),
};
const together = {
  dot, length: (a) => Math.sqrt(dot(a, a)), distance: (a, b) => { const d = each((x, y) => x - y, a, b); return Math.sqrt(dot(d, d)); },
  normalize: (a) => { const l = Math.sqrt(dot(a, a)); return each((x) => x / l, a); }, cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  reflect: (i, n) => { const d = 2 * dot(n, i); return each((x, y) => x - d * y, i, n); }, refract: (i, n, eta) => { const d = dot(n, i), k = 1 - eta * eta * (1 - d * d); return k < 0 ? i.map(() => 0) : i.map((x, j) => eta * x - (eta * d + Math.sqrt(k)) * n[j]); },
  any: (a) => a.some(Boolean), all: (a) => a.every(Boolean), transpose: (m) => m.map((_, i) => m.map((c) => c[i])), inverse: (m) => m.map((c, i) => c.map((x, j) => hash(m, i, j))), determinant: (m) => hash(m), matrixCompMult: (a, b) => each((x, y) => each((p, q) => p * q, x, y), a, b),
  unpackHalf2x16: (x) => [hash(x, 1), hash(x, 2)], unpackUnorm4x8: (x) => [1, 2, 3, 4].map((i) => hash(x, i)), unpackUnorm2x16: (x) => [hash(x, 1), hash(x, 2)],
};

// With `fresh` the globals go back to where they were each time the light changes, so
// that the night of an old tree does not begin with what its day has left behind.
export function run(tree, seed, fresh = false) {
  const functions = new Map(), structs = new Map(), globals = new Map();
  let steps = 0, sampled = 0, kept;
  const size = (t) => value(t.size, []);
  function empty(t, give = () => 0) {
    if (typeof t === "object") return Array.from({ length: size(t) }, () => empty(t.array, give));
    if (structs.has(t)) return Object.fromEntries(structs.get(t).fields.map((f) => [f.name, empty(f.type, give)]));
    if (t === "bool") return give() > .5;
    if (t.startsWith("mat")) return Array.from({ length: +t[3] }, () => Array.from({ length: +t[3] }, give));
    if (t.includes("ampler")) return null;
    const one = () => t[0] === "b" ? give() > .5 : whole(t) ? Math.floor(give() * 4) : give();
    return width(t) > 1 ? Array.from({ length: width(t) }, one) : one();
  }
  for (const n of tree) if (n.s === "function") functions.set(n.name, [...functions.get(n.name) ?? [], n]); else if (n.s === "struct") structs.set(n.name, n);
  const special = { gl_FragCoord: "vec4", gl_FrontFacing: "bool", gl_VertexID: "int", gl_InstanceID: "int", gl_PointCoord: "vec2" };
  const given = (name, t) => { let i = 0; const wide = hash(seed, 7) < .3 ? 60 : 2; return empty(t, () => { const h = hash(seed, text(name), i++); return hash(h, 5) < .3 ? h : (h - .3) * wide; }); };
  for (const [name, t] of Object.entries(special)) globals.set(name, { v: given(name, t), t });
  for (const [name, t] of [["gl_Position", "vec4"], ["gl_FragDepth", "float"], ["gl_PointSize", "float"]]) globals.set(name, { v: empty(t), t });
  for (const n of tree) if (n.s === "var") globals.set(n.name, { v: n.init ? clone(value(n.init, [])) : n.q.uniform || n.q.in || n.q.varying || n.q.attribute ? given(n.name, n.type) : empty(n.type), t: n.type });
  const find = (name, env) => { for (let i = env.length - 1; i >= 0; i--) if (env[i].has(name)) return env[i].get(name); const g = globals.get(name); if (!g) throw Error("Unknown " + name); return g; };
  // The way to a place: [its owner, key] or several keys.
  function place(e, env) {
    if (e.e === "id") { const x = find(e.name, env); return { get: () => x.v, set: (v) => { x.v = v; } }; }
    if (e.e !== "at" && e.e !== "dot") throw Error("undefined place");
    const at = place(e.a, env);
    if (e.e === "at") { const i = clamp(value(e.i, env), 0, (at.get()?.length ?? 1) - 1); return { get: () => at.get()[i], set: (v) => { at.get()[i] = v; } }; }
    const own = at.get();
    if (typeof own === "number") return { get: () => [...e.name].length > 1 ? [...e.name].map(() => own) : own };
    if (!Array.isArray(own) && own && typeof own === "object") return { get: () => own[e.name], set: (v) => { own[e.name] = v; } };
    const k = [...e.name].map((c) => letters[c]);
    return { get: () => k.length > 1 ? k.map((i) => at.get()[i]) : at.get()[k[0]], set: (v) => { k.forEach((i, j) => { at.get()[i] = k.length > 1 ? v[j] : v; }); } };
  }
  function math(op, a, b) {
    const m = (x) => Array.isArray(x) && Array.isArray(x[0]);
    if (op === "*" && m(a)) return m(b) ? b.map((c) => math("*", a, c)) : Array.isArray(b) ? a[0].map((_, r) => a.reduce((s, c, i) => s + c[r] * b[i], 0)) : a.map((c) => math("*", c, b));
    if (op === "*" && m(b)) return Array.isArray(a) ? b.map((c) => dot(c, a)) : b.map((c) => math("*", c, a));
    if (m(a)) return a.map((c, i) => math(op, c, m(b) ? b[i] : b));
    return each({ "+": (x, y) => x + y, "-": (x, y) => x - y, "*": (x, y) => x * y, "/": (x, y) => x / y, "%": (x, y) => x % y, "&": (x, y) => x & y, "|": (x, y) => x | y, "^": (x, y) => x ^ y, "<<": (x, y) => x << y, ">>": (x, y) => x >> y }[op], a, b);
  }
  const kind = (e, env) => {
    if (e.e === "int") return true;
    if (e.e === "id") return whole(find(e.name, env).t);
    if (e.e === "make") return whole(e.type);
    if (e.e === "bin") return kind(e.a, env) && kind(e.b, env);
    if (e.e === "un" || e.e === "at") return kind(e.a, env);
    if (e.e === "size") return true;
    if (e.e === "if") return kind(e.a, env);
    if (e.e === "call") return functions.has(e.name) ? whole(functions.get(e.name)[0].type) : e.name === "textureSize" || /^(min|max|clamp|abs)$/.test(e.name) && kind(e.args[0], env);
    if (e.e === "dot") { if (e.a.e === "id" && structs.has(find(e.a.name, env).t)) return whole(structs.get(find(e.a.name, env).t).fields.find((f) => f.name === e.name).type); return kind(e.a, env); }
    return false;
  };
  function value(e, env) {
    if (++steps > 3e7) throw Error("runs too long");
    switch (e.e) {
      case "float": return parseFloat(e.v);
      case "int": return Number(e.v.replace(/u$/i, ""));
      case "bool": return e.v === "true";
      case "id": case "dot": case "at": try { return place(e, env).get(); } catch (error) { if (!/undefined place/.test(error.message)) throw error; }
        { const a = value(e.a, env); if (e.e === "at") return a[clamp(value(e.i, env), 0, a.length - 1)]; if (!Array.isArray(a) && typeof a === "object") return a[e.name]; const k = [...e.name].map((c) => letters[c]); const p = (i) => Array.isArray(a) ? a[i] : a; return k.length > 1 ? k.map(p) : p(k[0]); }
      case "size": return value(e.a, env).length;
      case "comma": value(e.a, env); return value(e.b, env);
      case "list": return e.args.map((a) => clone(value(a, env)));
      case "un": { const a = value(e.a, env), m = (f, x) => Array.isArray(x) ? x.map((y) => m(f, y)) : f(x); return e.op === "!" ? !a : e.op === "-" ? m((x) => -x, a) : e.op === "~" ? ~a : a; }
      case "if": return value(value(e.c, env) ? e.a : e.b, env);
      case "bin": {
        if (e.op === "&&") return value(e.a, env) && value(e.b, env);
        if (e.op === "||") return value(e.a, env) || value(e.b, env);
        const a = value(e.a, env), b = value(e.b, env), eq = () => Array.isArray(a) ? a.every((x, i) => x === b[i]) : a === b;
        switch (e.op) { case "==": return eq(); case "!=": return !eq(); case "<": return a < b; case ">": return a > b; case "<=": return a <= b; case ">=": return a >= b; case "^^": return a !== b; }
        const r = math(e.op, a, b);
        return e.op === "/" && kind(e.a, env) && kind(e.b, env) ? each((x) => Number.isFinite(x) ? Math.trunc(x) : 0, r) : r;
      }
      case "assign": { const b = clone(value(e.b, env)), at = place(e.a, env); at.set(e.op === "=" ? b : math(e.op.slice(0, -1), at.get(), b)); return at.get(); }
      case "step": { const at = place(e.a, env), old = at.get(); at.set(old + (e.op === "++" ? 1 : -1)); return old; }
      case "make": return build(e.type, e.args.map((a) => value(a, env)));
      case "call": return call(e, env);
    }
    throw Error("Expression " + e.e);
  }
  function build(t, a) {
    if (typeof t === "object") return a.map(clone);
    if (structs.has(t)) return Object.fromEntries(structs.get(t).fields.map((f, i) => [f.name, clone(a[i])]));
    const to = (x) => t[0] === "b" ? !!x : whole(t) ? Math.trunc(Number(x)) || 0 : Number(x), n = t.startsWith("mat") ? +t[3] : width(t);
    if (t.startsWith("mat")) {
      if (a.length === 1 && Array.isArray(a[0]?.[0])) return Array.from({ length: n }, (_, c) => Array.from({ length: n }, (_, r) => a[0][c]?.[r] ?? +(c === r)));
      const flat = a.flat(2);
      return Array.from({ length: n }, (_, c) => Array.from({ length: n }, (_, r) => flat.length === 1 ? c === r ? flat[0] : 0 : flat[c * n + r]));
    }
    const flat = a.flat(2);
    return n === 1 ? to(flat[0]) : Array.from({ length: n }, (_, i) => to(flat.length === 1 ? flat[0] : flat[i]));
  }
  const holder = (e, env) => e.e === "at" ? `${e.a.name}[${value(e.i, env)}]` : find(e.name, env).sampler ?? e.name;
  function call(e, env) {
    if (functions.has(e.name)) {
      const list = functions.get(e.name), fits = (f) => f.params.length === e.args.length && f.params.every((p, i) => { if (String(p.type).includes("ampler")) return true; const v = value(e.args[i], env), n = Array.isArray(v) ? v.length : 1; return structs.has(p.type) === (typeof v === "object" && !Array.isArray(v)) && (typeof p.type === "object" || structs.has(p.type) || p.type.startsWith("mat") || width(p.type) === n); });
      const f = list.length === 1 ? list[0] : list.find(fits), own = new Map(), after = [];
      if (!f) throw Error("No " + e.name);
      f.params.forEach((p, i) => {
        if (String(p.type).includes("ampler")) return own.set(p.name, { sampler: holder(e.args[i], env), t: p.type });
        const slot = { t: p.type, v: p.q.out && !p.q.inout ? empty(p.type) : clone(value(e.args[i], env)) };
        own.set(p.name, slot);
        if (p.q.out || p.q.inout) after.push([place(e.args[i], env), slot]);
      });
      const end = lines(f.body, [own]);
      if (end && end.kind === "discard") throw end;
      for (const [at, slot] of after) at.set(slot.v);
      return end ? end.value : f.type === "void" ? undefined : empty(f.type);
    }
    if (/^tex/.test(e.name)) {
      const name = holder(e.args[0], env), t = find(e.args[0].name ?? e.args[0].a.name, env).t, type = t.array ?? t, rest = e.args.slice(1).map((a) => value(a, env));
      if (e.name === "textureSize") return [64, 32, 16].slice(0, /3D|Array/.test(type) ? 3 : 2);
      sampled++;
      if (type === "sampler2DShadow") return hash(text(name), rest);
      return [0, 1, 2, 3].map((i) => { const h = hash(text(name), rest, i); return type[0] === "s" ? h : Math.floor(h * 256); });
    }
    const a = e.args.map((x) => value(x, env));
    if (together[e.name]) return together[e.name](...a);
    if (!builtin[e.name]) throw Error("Unknown function " + e.name);
    return each(builtin[e.name], ...a);
  }
  // Nothing when the end is reached, else the way out.
  function lines(list, env) {
    env = [...env, new Map()];
    for (const s of list) { const end = line(s, env); if (end) return end; }
  }
  function line(s, env) {
    switch (s.s) {
      case "var": env.at(-1).set(s.name, { v: s.init ? clone(value(s.init, env)) : empty(s.type), t: s.type }); return;
      case "do":
        if (fresh && s.a.e === "assign" && s.a.a.name === "daylight") {
          if (kept) for (const [name, v] of kept) globals.get(name).v = clone(v);
          else kept = new Map([...globals].map(([name, { v }]) => [name, clone(v)]));
        }
        value(s.a, env);
        return;
      case "block": return lines(s.body, env);
      case "if": return value(s.c, env) ? lines(s.a, env) : s.b ? lines(s.b, env) : undefined;
      case "for": case "until": {
        env = [...env, new Map()];
        for (const d of s.init ?? []) line(d, env);
        for (let first = true; ; first = false) {
          if (s.s === "until" ? !first && !value(s.c, env) : s.c && !value(s.c, env)) return;
          const end = lines(s.body, env);
          if (end && end.kind === "break") return;
          if (end && end.kind !== "continue") return end;
          if (s.n) value(s.n, env);
        }
      }
      case "return": return new Jump("return", s.a ? clone(value(s.a, env)) : undefined);
      case "break": case "continue": return new Jump(s.s);
      case "discard": throw new Jump("discard");
    }
    throw Error("Line " + s.s);
  }
  let gone = false;
  try { lines(functions.get("main")[0].body, []); } catch (error) { if (!(error instanceof Jump)) throw error; gone = true; }
  const out = {};
  for (const n of tree) if (n.s === "var" && (n.q.out || n.q.varying)) out[n.name] = globals.get(n.name).v;
  out.gl_Position = globals.get("gl_Position").v;
  return { gone, out: gone ? {} : out, sampled };
}
// The largest difference between two results, as a share where the numbers are large.
export function apart(a, b) {
  if (a && typeof a === "object") return Math.max(0, ...Object.keys(a).map((k) => apart(a[k], b?.[k])));
  if (typeof a !== "number") return a === b ? 0 : 1;
  if (!Number.isFinite(a) || !Number.isFinite(b)) return Object.is(a, b) || Number.isNaN(a) && Number.isNaN(b) ? 0 : 1;
  return Math.abs(a - b) / Math.max(1, Math.abs(a));
}
