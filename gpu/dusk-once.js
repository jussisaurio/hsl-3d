// At dusk lit-shader.js runs a material twice, with `daylight` true and then false, and
// blends the results. Here both runs become one. What does not depend on the light is
// worked out once, the rest once for the day and once for the night.
//   duskOnce(tree) -> tree, for the tree that wgsl.js reads from GLSL. Any other shader comes back as it was.
//
// Every variable is "one" (the same for day and night here) or "two": then `name` holds
// the value of the day and `nameN` that of the night. That may change from line to line.
// A function that touches the light gets a copy that returns both. Where day and night
// leave a loop at different times they run one after the other, as they did before.
// Of a structure single fields may be two: a wall carries its sun with it, and its width is still one.

const id = (name) => ({ e: "id", name }), bool = (v) => ({ e: "bool", v: String(v) });
const set = (a, b) => ({ s: "do", a: { e: "assign", op: "=", a, b } });
const night = (name) => name + "N", yes = (e) => e.e === "bool" && e.v === "true", no = (e) => e.e === "bool" && e.v === "false";
const both = "dn", sides = { dn: ["d", "n"], d: ["d"], n: ["n"] };
// How much of a variable is two: "all" of it or a set of fields.
const more = (a, b) => !a ? b : !b ? a : a === "all" || b === "all" ? "all" : new Set([...a, ...b]);
const grew = (a, b) => b && (!a || a !== "all" && (b === "all" || [...b].some((x) => !a.has(x))));
const spell = (part) => !part ? "" : part === "all" ? "*" : [...part].sort().join("+");
class Apart extends Error {} // day and night cannot share this function

// Children of an expression, in the order they are worked out.
const parts = (e) => e.args ?? (e.e === "if" ? [e.c, e.a, e.b] : e.e === "at" ? [e.a, e.i] : [e.a, e.b].filter(Boolean));
const root = (e) => e.e === "id" ? e.name : root(e.a);
const wide = (t) => +(t.match?.(/^[iub]?vec(\d)$/)?.[1] ?? 1), kin = (t) => /^i(vec|nt)/.test(t) ? "int" : /^u(vec|int)/.test(t) ? "uint" : /^b(vec|ool)/.test(t) ? "bool" : "float";
const vec = (k, n) => n === 1 ? k : ({ float: "", int: "i", uint: "u", bool: "b" })[k] + "vec" + n;
const same = (a, b) => typeof a === "string" ? a === b : typeof b === "object" && same(a.array, b.array);

function fold(e) {
  if (e.e === "un" && e.op === "!" && e.a.e === "bool") return bool(!yes(e.a));
  if (e.e === "if") return yes(e.c) ? e.a : no(e.c) ? e.b : e;
  if (e.e !== "bin") return e;
  if (e.op === "&&") return no(e.a) || no(e.b) && !calls(e.a) ? bool(false) : yes(e.a) ? e.b : yes(e.b) ? e.a : e;
  if (e.op === "||") return yes(e.a) || yes(e.b) && !calls(e.a) ? bool(true) : no(e.a) ? e.b : no(e.b) ? e.a : e;
  return e;
}
const calls = (e) => e.e === "call" || e.e === "assign" || e.e === "step" || parts(e).some(calls);
const steps = (list, seen) => list.some((s) => seen(s) || steps([...s.body ?? [], ...Array.isArray(s.a) ? s.a : [], ...s.b ?? []], seen));

// Every local gets a name that nothing else in the function has. Then a line may move to another block.
function named(f, taken) {
  const used = new Set(taken), params = new Map(f.params.map((p) => [p.name, p.name]));
  f.params.forEach((p) => used.add(p.name));
  const give = (name, env) => { let own = name; for (let i = 2; used.has(own); i++) own = name + "_" + i; used.add(own); env.set(name, own); return own; };
  const look = (n, env) => {
    if (!n || typeof n !== "object") return n;
    if (Array.isArray(n)) return n.map((x) => look(x, env));
    if (n.e === "id") return env.has(n.name) ? { ...n, name: env.get(n.name) } : n;
    return Object.fromEntries(Object.entries(n).map(([k, v]) => [k, look(v, env)]));
  };
  const lines = (list, outer, env = new Map(outer)) => list.map((s) => {
    if (s.s === "var") { const init = look(s.init, env), type = look(s.type, env); return { ...s, type, init, name: give(s.name, env) }; }
    if (s.s === "block") return { ...s, body: lines(s.body, env) };
    if (s.s === "if") return { ...s, c: look(s.c, env), a: lines(s.a, env), b: s.b && lines(s.b, env) };
    if (s.s === "for") { const own = new Map(env), init = lines(s.init, own, own); return { ...s, init, c: look(s.c, own), n: look(s.n, own), body: lines(s.body, own) }; }
    if (s.s === "until") return { ...s, c: look(s.c, env), body: lines(s.body, env) };
    return look(s, env);
  });
  return lines(f.body, params);
}

export function duskOnce(tree) {
  const functions = new Map(), globals = new Map(), structs = new Map();
  for (const n of tree) {
    if (n.s === "function") functions.set(n.name, [...functions.get(n.name) ?? [], n]);
    else if (n.s === "struct") structs.set(n.name, n);
    else globals.set(n.name, { name: n.name, type: n.type, decl: n, global: true, fixed: !!(n.q.const || n.q.uniform) });
  }
  const calledMain = (s) => s.s === "do" && s.a.e === "call" && s.a.name === "litMain";
  const entry = [...functions.values()].flat().find((f) => f.body.filter(calledMain).length === 2);
  if (!entry || !globals.has("daylight") || globals.get("daylight").fixed) return tree;

  const made = [], copies = new Map();
  // Copies are called after what they are for and not after their turn, so that two programs
  // with the same copy have the same text, which the table then holds once.
  const mark = (key) => { let a = 5381; for (let i = 0; i < key.length; i++) a = Math.imul(a, 33) ^ key.charCodeAt(i); return (a >>> 0).toString(36); };
  const special = { gl_FragCoord: "vec4", gl_FrontFacing: "bool", gl_VertexID: "int", gl_InstanceID: "int", gl_Position: "vec4", gl_FragDepth: "float", gl_PointSize: "float", gl_PointCoord: "vec2" };
  for (const [name, type] of Object.entries(special)) if (!globals.has(name)) globals.set(name, { name, type, global: true, fixed: /Coord|Facing|ID/.test(name) });

  // Which globals a function reads or writes, with everything it calls.
  const touched = new Map();
  function touches(f) {
    if (touched.has(f)) return touched.get(f);
    const reads = new Set(), writes = new Set();
    touched.set(f, { reads, writes });
    // In the body with names of its own only a parameter can still hide a global.
    const own = new Set(f.params.map((p) => p.name)), known = (name) => globals.has(name) && !globals.get(name).fixed && !own.has(name);
    (function visit(n) {
      if (!n || typeof n !== "object") return;
      if (Array.isArray(n)) return n.forEach(visit);
      if (n.e === "id" && known(n.name)) reads.add(n.name);
      if ((n.e === "assign" || n.e === "step") && known(root(n.a))) writes.add(root(n.a));
      if (n.e === "call") for (const g of functions.get(n.name) ?? []) {
        const t = touches(g);
        t.reads.forEach((x) => reads.add(x)); t.writes.forEach((x) => writes.add(x));
        g.params.forEach((p, i) => { if ((p.q.out || p.q.inout) && n.args[i] && known(root(n.args[i]))) writes.add(root(n.args[i])); });
      }
      Object.values(n).forEach(visit);
    })(bodyOf(f));
    return touched.get(f);
  }

  const bodies = new Map(), bodyOf = (f) => { if (!bodies.has(f)) bodies.set(f, named(f, globals.keys())); return bodies.get(f); };

  // One copy of a function. `base` says for whom it runs: both, day or night. `mask` says
  // which parameters are two. `shared` holds the globals that are two when it is called, and
  // still are when it returns. Those it wants besides are for the caller to split before.
  function copyOf(f, base, mask, shared) {
    const near = touches(f), key = [functions.get(f.name).indexOf(f), f.name, base, mask.map(spell).join("/"), [...shared].filter((n) => near.reads.has(n) || near.writes.has(n)).sort()].join();
    if (!copies.has(key)) copies.set(key, build(f, base, mask, shared, mark(key)));
    return copies.get(key);
  }
  function build(f, base, mask, shared, number) {
    const name = `${f.name}_${base === both ? "dusk" : base === "d" ? "day" : "night"}_${number}`;
    let twoOut = f.params.map(() => null), twoResult = null;
    for (let again = 0; again < 9; again++) {
      const run = trace(f, base, mask, shared, twoOut, twoResult);
      if (run.wants.size) return { wants: run.wants };
      if (run.twoOut.some((v, i) => grew(twoOut[i], v)) || grew(twoResult, run.twoResult)) { twoOut = twoOut.map((v, i) => more(v, run.twoOut[i])); twoResult = more(twoResult, run.twoResult); continue; }
      const params = f.params.flatMap((p, i) => mask[i] || twoOut[i] ? [p, { ...p, name: night(p.name), q: mask[i] ? p.q : { out: true } }] : [p]);
      if (twoResult) params.push({ q: { out: true }, type: f.type, name: "outcomeN" });
      made.push({ s: "function", type: f.type, name, params, body: run.body });
      return { name, twoOut, twoResult, wants: new Set() };
    }
    throw new Apart("no end to " + f.name);
  }

  function trace(f, base, mask, shared, assumedOut, assumedResult) {
    const wants = new Set(), exits = f.params.map(() => null), known = new Map();
    let born = 0, temporary = 0;
    let twoResult = null, held = false, size = 0, loops = 0;
    const outs = f.params.map((p) => !!(p.q.out || p.q.inout));
    // state: `on` says who is still running, `two` which variables are two here.
    const first = { on: base, two: new Map([...shared].map((n) => [globals.get(n), "all"])) };
    const params = f.params.map((p, i) => {
      const v = { name: p.name, type: p.type, born: 0 };
      known.set(p.name, v);
      if (mask[i]) first.two.set(v, mask[i]);
      return v;
    });
    const find = (name) => { if (known.has(name)) return known.get(name); const g = globals.get(name); if (!g) throw new Apart("unknown " + name); return g; };
    const sampler = (e) => e.e === "id" && String(find(e.name).type).includes("ampler");
    const temp = (type) => { while (globals.has("w" + temporary) || known.has("w" + temporary)) temporary++; const v = { name: "w" + temporary++, type, born: ++born }; known.set(v.name, v); return v; };
    // What was declared inside a block is gone after it.
    const inside = (st, mark, run) => { const went = run(); for (const v of [...st.two.keys()]) if (v.born > mark) st.two.delete(v); return went; };
    const declare = (v, out, q = {}) => { v.decl = { s: "var", q, type: v.type, name: v.name, init: null }; out.push({ s: "maybe", v }, v.decl); return v; };

    // ---------- types ----------
    function overload(e) {
      const list = functions.get(e.name);
      if (list.length === 1) return list[0];
      const given = e.args.map(typeOf), f = list.find((g) => g.params.length === given.length && g.params.every((p, i) => same(p.type, given[i])));
      if (!f) throw new Apart("no " + e.name);
      return f;
    }
    function typeOf(e) {
      switch (e.e) {
        case "float": case "bool": return e.e;
        case "int": return /u$/i.test(e.v) ? "uint" : "int";
        case "id": return find(e.name).type;
        case "make": if (typeof e.type === "object" && !e.type.size) return { array: e.type.array, size: { e: "int", v: String(e.args.length) } }; return e.type;
        case "size": return "int";
        case "comma": return typeOf(e.b);
        case "if": case "assign": case "step": return typeOf(e.a);
        case "un": return typeOf(e.a);
        case "dot": { const t = typeOf(e.a); if (structs.has(t)) return structs.get(t).fields.find((x) => x.name === e.name).type; return vec(kin(t), e.name.length); }
        case "at": { const t = typeOf(e.a); return typeof t === "object" ? t.array : t.startsWith("mat") ? "vec" + t[3] : kin(t); }
        case "bin": {
          if (["==", "!=", "<", ">", "<=", ">=", "&&", "||", "^^"].includes(e.op)) return "bool";
          const a = typeOf(e.a), b = typeOf(e.b), m = (t) => t.startsWith("mat");
          if (e.op === "*" && m(a)) return m(b) || wide(b) === 1 ? a : b;
          if (e.op === "*" && m(b)) return wide(a) > 1 ? a : b;
          return m(a) ? a : wide(a) >= wide(b) ? a : b;
        }
        case "call": {
          if (functions.has(e.name)) return overload(e).type;
          if (/^tex/.test(e.name)) { const s = find(root(e.args[0])).type, t = s.array ?? s; if (e.name === "textureSize") return /3D|Array/.test(t) ? "ivec3" : "ivec2"; return t === "sampler2DShadow" ? "float" : t[0] === "i" ? "ivec4" : t[0] === "u" ? "uvec4" : "vec4"; }
          const t = e.args.map(typeOf), big = t.reduce((a, b) => wide(b) > wide(a) ? b : a);
          if (/^(dot|length|distance|determinant)$/.test(e.name)) return "float";
          if (/^(any|all)$/.test(e.name)) return "bool";
          if (/^(lessThan|greaterThan|equal|notEqual|isnan|isinf)/.test(e.name)) return vec("bool", wide(big));
          if (/^floatBitsTo/.test(e.name)) return vec(e.name.endsWith("Uint") ? "uint" : "int", wide(big));
          if (/BitsToFloat$/.test(e.name)) return vec("float", wide(big));
          if (/^unpack/.test(e.name)) return e.name === "unpackUnorm4x8" ? "vec4" : "vec2";
          return e.name === "mix" ? t[0] : big;
        }
      }
      throw new Apart("type of " + e.e);
    }

    // ---------- one or two ----------
    // Whether the night differs from the day in this expression.
    function plain(e, st) {
      if (e.e === "id") return e.name !== "daylight" && !st.two.has(find(e.name));
      if (e.e === "dot" && e.a.e === "id") { const part = st.two.get(find(e.a.name)); if (part && part !== "all") return !part.has(e.name); }
      if (e.e === "assign" || e.e === "step") return false;
      if (e.e === "call" && functions.has(e.name) && !neutral(overload(e), st, e)) return false;
      return parts(e).every((x) => plain(x, st));
    }
    // A function that can stay as it is: the light does not reach it. Writing for one
    // side alone needs a copy.
    function neutral(g, st, e) {
      const { reads, writes } = touches(g);
      if (reads.has("daylight") || [...reads, ...writes].some((n) => st.two.has(globals.get(n)))) return false;
      if (st.on !== both && writes.size) return false;
      return g.params.every((p, i) => !(p.q.out || p.q.inout) || !st.two.has(find(root(e.args[i]))) && (st.on === base || !shareable(find(root(e.args[i])))));
    }
    // With one of two still running, a variable of both must be split before it is written.
    // What is declared while one runs alone is nobody else's.
    const shareable = (v) => v.global || base === both && !v.side;
    // Worth a name of its own instead of being worked out twice.
    const heavy = (e) => ["call", "make", "bin", "if", "at", "un"].includes(e.e) && !(e.e === "un" && !heavy(e.a) && e.a.e !== "id") || e.e === "dot" && heavy(e.a);
    const steady = (e) => e.e === "float" || e.e === "int" || e.e === "bool" || e.e === "make" && e.args.every(steady) || e.e === "un" && steady(e.a);

    function split(v, st, out, part = "all") {
      if (st.two.has(v)) return void st.two.set(v, more(st.two.get(v), part));
      if (v.global && !shared.has(v.name)) wants.add(v.name);
      st.two.set(v, part);
      v.split = true;
      out.push(set(id(night(v.name)), id(v.name)));
    }
    const nameFor = (v, st, side) => id(side === "n" && st.two.has(v) ? night(v.name) : v.name);

    // For one side alone, as it stands in the text.
    function only(e, st, side, out) {
      if (e.e === "id") return e.name === "daylight" ? bool(side === "d") : nameFor(find(e.name), st, side);
      if (e.e === "call" && functions.has(e.name)) {
        const g = overload(e);
        if (neutral(g, st, e)) return { ...e, args: e.args.map((a) => sampler(a) ? a : only(a, st, side, out)) };
        const args = e.args.map((a, i) => {
          if (sampler(a)) return a;
          if (g.params[i].q.out || g.params[i].q.inout) { const v = find(root(a)); if (shareable(v) && !st.two.has(v)) throw new Apart("a value of both is written in " + g.name); return only(a, st, side, out); }
          return only(a, st, side, out);
        });
        const copy = callee(g, side, g.params.map(() => false), st, out);
        return { ...e, name: copy.name, args };
      }
      if (e.e === "assign" || e.e === "step") {
        const v = find(root(e.a));
        if (shareable(v) && !st.two.has(v)) throw new Apart("a value of both is written inside a line");
      }
      return rebuilt(e, (x) => only(x, st, side, out));
    }
    function rebuilt(e, turn) {
      if (e.args) return { ...e, args: e.args.map((a) => a.e === "id" && sampler(a) ? a : turn(a)) };
      const n = { ...e };
      for (const k of ["c", "a", "i", "b"]) if (n[k]) n[k] = turn(n[k]);
      return fold(n);
    }
    // What a line for one side writes has to be split before the line.
    function prepare(e, st, out) {
      if (e.e === "assign" || e.e === "step") { const v = find(root(e.a)); if (shareable(v)) split(v, st, out); }
      if (e.e === "call" && functions.has(e.name)) {
        const g = overload(e);
        g.params.forEach((p, i) => { if (p.q.out || p.q.inout) { const v = find(root(e.args[i])); if (shareable(v)) split(v, st, out); } });
        for (const n of touches(g).writes) split(globals.get(n), st, out);
      }
      parts(e).forEach((x) => prepare(x, st, out));
    }
    function callee(g, on, mask, st, out) {
      for (;;) {
        const copy = copyOf(g, on, mask, new Set([...st.two.keys()].filter((v) => v.global).map((v) => v.name)));
        if (!copy.wants.size) return copy;
        for (const n of copy.wants) split(globals.get(n), st, out);
      }
    }

    // The value for day and night: { one } or { d, n }. What has to happen before goes to `out`.
    function value(e, st, out) {
      if (++size > 60000) throw new Apart("too long");
      if (plain(e, st)) return { one: e };
      if (e.e === "id") return e.name === "daylight" ? { d: bool(true), n: bool(false) } : { d: id(e.name), n: id(night(e.name)), part: st.two.get(find(e.name)) };
      if (e.e === "assign" || e.e === "step") { effect(e, st, out); return value(e.a, st, out); }
      if (e.e === "comma") { effect(e.a, st, out); return value(e.b, st, out); }
      if (e.e === "bin" && (e.op === "&&" || e.op === "||")) {
        const a = value(e.a, st, out);
        if (a.d && a.d.e === "bool" && a.n.e === "bool") {
          // One of them decides alone, the other half belongs to the other side.
          const on = { ...st }, half = (x, side) => yes(x) === (e.op === "&&") ? alone(e.b, on, side, out) : x;
          return { d: half(a.d, "d"), n: half(a.n, "n") };
        }
        if (!calls(e.b)) { const b = value(e.b, st, out), of = (k) => fold({ ...e, a: a.one ?? a[k], b: b.one ?? b[k] }); return a.one && b.one ? { one: of("d") } : { d: of("d"), n: of("n") }; }
        const v = declare(temp("bool"), out);
        assign(id(v.name), a, st, out);
        statement({ s: "if", c: e.op === "&&" ? id(v.name) : { e: "un", op: "!", a: id(v.name) }, a: [set(id(v.name), e.b)], b: null }, st, out);
        return value(id(v.name), st, out);
      }
      if (e.e === "if") {
        const c = value(e.c, st, out);
        if (c.d && c.d.e === "bool" && c.n.e === "bool") return { d: alone(yes(c.d) ? e.a : e.b, st, "d", out), n: alone(yes(c.n) ? e.a : e.b, st, "n", out) };
        if (!calls(e.a) && !calls(e.b)) { const a = value(e.a, st, out), b = value(e.b, st, out), of = (k) => fold({ ...e, c: c.one ?? c[k], a: a.one ?? a[k], b: b.one ?? b[k] }); return a.one && b.one && c.one ? { one: of("d") } : { d: of("d"), n: of("n") }; }
        const v = declare(temp(typeOf(e.a)), out);
        branch(c, [set(id(v.name), e.a)], [set(id(v.name), e.b)], st, out);
        return value(id(v.name), st, out);
      }
      if (e.e === "call" && functions.has(e.name)) return called(e, st, out);
      const made = parts(e).map((x) => x.e === "id" && sampler(x) ? { one: x } : value(x, st, out)), equal = made.every((v) => v.one);
      const list = equal ? made : made.map((v, i) => hoisted(v, parts(e)[i], out));
      const of = (k) => { let i = 0; return rebuiltFrom(e, () => { const v = list[i++]; return v.one ?? v[k]; }); };
      if (equal) return { one: of("d") };
      const fields = e.e === "make" && structs.get(e.type)?.fields;
      return { d: of("d"), n: of("n"), part: fields ? new Set(fields.flatMap((x, i) => list[i].one ? [] : [x.name])) : "all" };
    }
    function rebuiltFrom(e, next) {
      if (e.args) return { ...e, args: e.args.map(next) };
      const n = { ...e };
      for (const k of e.e === "at" ? ["a", "i"] : ["a", "b"]) if (n[k]) n[k] = next();
      return fold(n);
    }
    function hoisted(v, e, out) {
      if (!v.one || !heavy(v.one) || steady(v.one)) return v;
      const t = typeOf(e), w = declare(temp(t), out);
      out.pop(); out.push({ ...w.decl, init: v.one }); w.decl = out.at(-1);
      return { one: id(w.name) };
    }
    const alone = (e, st, side, out) => { if (writes(e, st)) prepare(e, st, out); return only(e, st, side, out); };
    const writes = (e) => e.e === "assign" || e.e === "step" || e.e === "call" && functions.has(e.name) && (touches(overload(e)).writes.size || overload(e).params.some((p) => p.q.out || p.q.inout)) || parts(e).some(writes);

    // A function for both at once.
    function called(e, st, out) {
      const g = overload(e), after = [];
      const values = e.args.map((a, i) => {
        const { q } = g.params[i];
        if (sampler(a)) return { one: a };
        if (q.out && !q.inout) return { out: a };
        return q.inout ? { inout: a, ...value(a, st, out) } : hoisted(value(a, st, out), a, out);
      });
      const mask = values.map((v) => v.one || v.out ? null : v.part ?? "all");
      let copy;
      try { copy = callee(g, both, mask, st, out); } catch (error) {
        if (!(error instanceof Apart)) throw error;
        return twice(e, g, values, st, out);
      }
      const args = values.flatMap((v, i) => {
        const p = g.params[i], two = mask[i] || copy.twoOut[i];
        if (!v.out && !v.inout) return two ? [v.d, v.n] : [v.one];
        const w = declare(temp(p.type), out), target = v.out ?? v.inout;
        if (two) { w.split = true; st.two.set(w, "all"); }
        if (v.inout) { out.push(set(id(w.name), v.one ?? v.d)); if (two) out.push(set(id(night(w.name)), v.one ?? v.n)); }
        after.push([target, two ? { d: id(w.name), n: id(night(w.name)), part: copy.twoOut[i] ?? "all" } : { one: id(w.name) }]);
        return two ? [id(w.name), id(night(w.name))] : [id(w.name)];
      });
      const call = { e: "call", name: copy.name, args };
      let result = {};
      if (g.type === "void") out.push({ s: "do", a: call });
      else {
        const w = declare(temp(g.type), out);
        if (copy.twoResult) { w.split = true; st.two.set(w, "all"); call.args.push(id(night(w.name))); }
        out.push(set(id(w.name), call));
        result = copy.twoResult ? { d: id(w.name), n: id(night(w.name)), part: copy.twoResult } : { one: id(w.name) };
      }
      for (const [target, v] of after) assign(target, v, st, out);
      return result;
    }
    // One call after the other, each with its own light.
    function twice(e, g, values, st, out) {
      for (const n of touches(g).writes) split(globals.get(n), st, out);
      const result = {}, w = g.type === "void" ? null : declare(temp(g.type), out);
      if (w) { w.split = true; st.two.set(w, "all"); }
      const after = [];
      for (const side of sides[both]) {
        const args = values.map((v, i) => {
          if (!v.out && !v.inout) return v.one ?? v[side];
          const x = declare(temp(g.params[i].type), out);
          if (v.inout) out.push(set(id(x.name), v.one ?? v[side]));
          after[i] ??= [v.out ?? v.inout, {}];
          after[i][1][side] = id(x.name);
          return id(x.name);
        });
        const copy = callee(g, side, g.params.map(() => false), st, out), call = { e: "call", name: copy.name, args };
        if (!w) out.push({ s: "do", a: call });
        else out.push(set(result[side] = id(side === "n" ? night(w.name) : w.name), call));
      }
      for (const a of after) if (a) assign(a[0], a[1], st, out);
      return result;
    }

    // ---------- lines ----------
    const indexed = (e, st, side, out) => e.e === "id" ? nameFor(find(e.name), st, side) : e.e === "at" ? { ...e, a: indexed(e.a, st, side, out), i: only(e.i, st, side, out) } : { ...e, a: indexed(e.a, st, side, out) };
    // The field of a structure that this writes to, if it is one.
    const fieldOf = (e, x) => { while (e.a && e.a.e !== "id") e = e.a; return e.e === "dot" && structs.has(x.type) ? e.name : null; };
    function assign(target, v, st, out) {
      const x = find(root(target)), whole = target.e === "id", field = whole ? null : fieldOf(target, x), old = st.two.get(x);
      const where = (function flat(e) { return e.e === "id" || (e.e !== "at" || plain(e.i, st)) && flat(e.a); })(target);
      const all = st.on === base || !shareable(x);
      if (v.one && where && all) {
        if (!old) return void out.push(set(target, v.one));
        if (whole && !x.global) { st.two.delete(x); return void out.push(set(target, v.one)); }
      }
      const part = whole ? v.part ?? "all" : field ? new Set([field]) : "all";
      if (!old && (shareable(x) || st.on === both)) {
        if (x.global && !shared.has(x.name)) wants.add(x.name);
        x.split = true;
        // What is overwritten whole needs no copy before. When only the day writes, the night keeps the old value.
        if (!whole || st.on === "d" || st.on !== base || uses(v, x.name)) out.push(set(id(night(x.name)), id(x.name)));
        st.two.set(x, x.global || !all ? "all" : part);
        if (!x.global && !all && field) st.two.set(x, part);
      } else if (old) {
        if (whole && all && !x.global) st.two.set(x, part);
        else if (v.one && all && target.e === "dot" && target.a.e === "id" && field && old !== "all") st.two.set(x, new Set([...old].filter((n) => n !== field)));
        else if (!(v.one && all && where)) st.two.set(x, more(old, part));
      }
      const list = sides[st.on];
      let one = v;
      if (v.one && list.length > 1) one = hoisted(v, v.one, out);
      // The night first: it may read what was one until here under the name that the day writes.
      for (const side of [...list].reverse()) out.push(set(indexed(target, st, side, out), one.one ?? one[side]));
    }
    const uses = (v, name) => [v.one, v.d, v.n].some((e) => e && (function look(x) { return x.e === "id" && x.name === name || parts(x).some(look); })(e));

    function effect(e, st, out) {
      if (st.on !== both) {
        const side = st.on;
        if (writes(e)) prepare(e, st, out);
        if (e.e === "comma") { effect(e.a, st, out); return effect(e.b, st, out); }
        if (e.e === "assign" || e.e === "step") return void out.push({ s: "do", a: { ...e, a: indexed(e.a, st, side, out), ...e.b && { b: only(e.b, st, side, out) } } });
        return void out.push({ s: "do", a: only(e, st, side, out) });
      }
      if (e.e === "comma") { effect(e.a, st, out); effect(e.b, st, out); return; }
      if (e.e === "step") return effect({ e: "assign", op: e.op[0] + "=", a: e.a, b: { e: typeOf(e.a) === "float" ? "float" : "int", v: typeOf(e.a) === "float" ? "1." : typeOf(e.a) === "uint" ? "1u" : "1" } }, st, out);
      if (e.e === "assign") {
        const x = find(root(e.a));
        if (!st.two.has(x) && plain(e.b, st) && targetPlain(e.a, st)) return void out.push({ s: "do", a: e });
        const v = value(e.b, st, out);
        if (e.op === "=") return assign(e.a, v, st, out);
        const old = value(e.a, st, out), b = v.one ? hoisted(v, e.b, out) : v, op = e.op.slice(0, -1);
        if (old.one && b.one) return assign(e.a, { one: { e: "bin", op, a: old.one, b: b.one } }, st, out);
        return assign(e.a, { d: { e: "bin", op, a: old.one ?? old.d, b: b.one ?? b.d }, n: { e: "bin", op, a: old.one ?? old.n, b: b.one ?? b.n } }, st, out);
      }
      if (plain(e, st)) return void out.push({ s: "do", a: e });
      value(e, st, out);
    }
    const targetPlain = (e, st) => e.e === "id" || (e.e !== "at" || plain(e.i, st)) && targetPlain(e.a, st);

    // Everybody who comes here agrees on what is two.
    function settle(st, two, out) { for (const [v, part] of two) split(v, st, out, part); }
    const fork = (st) => ({ on: st.on, two: new Map(st.two) });
    const leaves = (list) => steps(list ?? [], (s) => s.s === "return");
    const escapes = (list) => { const at = (l, inner) => l.some((s) => s.s === "return" || !inner && (s.s === "break" || s.s === "continue") || at([...Array.isArray(s.a) ? s.a : [], ...s.b ?? []], inner) || at(s.body ?? [], inner || s.s !== "block")); return at(list ?? [], false); };

    // `rest` is what follows up to the end of the function, for branches that end
    // for one of the two only. Says whether the end of the list is reached.
    function block(list, st, out, rest = []) {
      return inside(st, born, () => list.every((s, i) => statement(s, st, out, [list.slice(i + 1), ...rest])));
    }
    // The same in braces of its own.
    function braced(list, st, out, rest) {
      const inner = [], went = block(list, st, inner, rest);
      if (inner.length) out.push({ s: "block", body: inner });
      return went;
    }
    function follow(rest, st, out) {
      const [now, ...then] = rest;
      if (!now) { finish(null, st, out); return false; }
      // These lines may name what the blocks around them declare, and those are still open.
      for (let i = 0; i < now.length; i++) if (!statement(now[i], st, out, [now.slice(i + 1), ...then])) return false;
      return follow(then, st, out);
    }
    function branch(c, a, b, st, out, rest = []) {
      const list = sides[st.on], pick = (side) => c.one ?? c[side];
      const run = (lines, s, o) => block(lines ?? [], s, o, rest);
      if (c.one && (st.on === both || st.on === base) && !(base === both && held)) {
        if (c.one.e === "bool") return braced(yes(c.one) ? a : b ?? [], st, out, rest);
        const p = fork(st), q = fork(st), left = [], right = [], fa = run(a, p, left), fb = run(b, q, right);
        return join(c.one, p, q, left, right, fa, fb, st, out, rest);
      }
      if (list.length === 1) {
        const k = pick(list[0]);
        if (k.e === "bool") return braced(yes(k) ? a : b ?? [], st, out, rest);
        const p = fork(st), q = fork(st), left = [], right = [], fa = run(a, p, left), fb = run(b, q, right);
        return join(k, p, q, left, right, fa, fb, st, out, rest);
      }
      // Day and night go different ways, one after the other.
      const ended = leaves(a) || leaves(b);
      if (loops && (escapes(a) || escapes(b))) {
        // One of them may sit out the rest of a round.
        const skips = (side) => { const k = pick(side), lines = k.e !== "bool" ? null : (yes(k) ? a : b) ?? []; return lines && (!escapes(lines) ? "" : lines.length === 1 && lines[0].s === "continue" ? "skip" : null); };
        const way = Object.fromEntries(list.map((side) => [side, skips(side)]));
        if (list.some((side) => way[side] === null) || list.every((side) => way[side])) throw new Apart("a way out of a loop for one of the two");
        for (const side of list) if (!way[side]) { st.on = side; braced((yes(pick(side)) ? a : b) ?? [], st, out, []); }
        st.on = list.filter((side) => !way[side]).join("");
        return true;
      }
      if (ended && loops) throw new Apart("a way out of a loop for one of the two");
      // The questions first: what the day does must not change the answer of the night.
      const asked = {};
      for (const side of list) { const k = pick(side); if (k.e === "bool") asked[side] = k; else { const w = declare(temp("bool"), out); out.push(set(id(w.name), k)); asked[side] = id(w.name); } }
      if (!ended) {
        for (const side of list) { st.on = side; branch({ one: asked[side] }, a, b, st, out); }
        st.on = both;
        return true;
      }
      const fused = together(asked, a, b, st, out, rest);
      if (fused) return false;
      let stay = "";
      const certain = list.filter((side) => asked[side].e === "bool");
      // A side whose way is known may simply end or go on.
      for (const side of certain) {
        const lines = yes(asked[side]) ? a : b;
        if (lines && leaves(lines) && !(lines.at(-1)?.s === "return" && !steps(lines.slice(0, -1), (s) => s.s === "return"))) { asked[side] = { ...asked[side], long: true }; continue; }
        st.on = side; held = true;
        if (braced(lines ?? [], st, out, rest)) stay += side;
        held = false;
      }
      const open = list.filter((side) => asked[side].e !== "bool" || asked[side].long);
      for (const side of open) {
        const inner = [];
        st.on = side; held = true;
        inside(st, born, () => { if (branch({ one: asked[side].long ? bool(yes(asked[side])) : asked[side] }, a, b, st, inner, rest)) follow(rest, st, inner); });
        held = false;
        out.push({ s: "block", body: inner });
      }
      st.on = stay === "dn" ? both : stay || "";
      if (!stay) { leave(st, out); return false; }
      return true;
    }
    // One of them leaves the function here and the other perhaps not. The rest then runs once
    // for both. Who has left has put aside what it left behind, and gets it back at the end.
    let guard = null;
    const always = (lines) => !!lines?.length && lines.at(-1).s === "return";
    const inner = (list) => list.flatMap((s) => [s, ...inner([...s.body ?? [], ...Array.isArray(s.a) ? s.a : [], ...s.b ?? []])]);
    // What these lines write that outlives the function, or nothing if a pixel may be thrown away.
    function lasting(lines) {
      const found = new Set(); let gone = false;
      const seen = new Set();
      (function visit(n, own) {
        if (!n || typeof n !== "object") return;
        if (Array.isArray(n)) return n.forEach((x) => visit(x, own));
        if (n.s === "discard") gone = true;
        if (own && (n.e === "assign" || n.e === "step")) found.add(root(n.a));
        if (n.e === "call") for (const g of functions.get(n.name) ?? []) {
          touches(g).writes.forEach((x) => found.add(x));
          if (own) g.params.forEach((p, i) => { if ((p.q.out || p.q.inout) && n.args[i]) found.add(root(n.args[i])); });
          if (!seen.has(g)) { seen.add(g); visit(g.body, false); }
        }
        Object.values(n).forEach((x) => visit(x, own));
      })(lines, true);
      return gone ? null : [...found].filter((n) => globals.has(n) && !known.has(n) || params.some((p, i) => outs[i] && p.name === n));
    }
    function together(asked, a, b, st, out, rest) {
      if (loops || held || base !== both || st.on !== both) return false;
      // The way that leaves comes first.
      if (!always(a)) { if (!always(b) || leaves(a)) return false; [a, b] = [b, a]; asked = Object.fromEntries(Object.entries(asked).map(([k, v]) => [k, v.e === "bool" ? bool(!yes(v)) : { e: "un", op: "!", a: v }])); }
      else if (leaves(b)) return false;
      const open = [...both].filter((side) => asked[side].e !== "bool");
      if (!open.length || [...both].some((side) => asked[side].e === "bool" && yes(asked[side]))) return false;
      const after = [...b ? [b] : [], ...rest], all = after.flat();
      if (inner(all).length < 6) return false;
      const outer = guard;
      if (!outer) {
        const kept = lasting(all);
        if (!kept) return false;
        guard = { kept: kept.map(find), d: null, n: null, put: { d: [], n: [] } };
        for (const v of guard.kept) split(v, st, out);
      }
      for (const side of open) if (!guard[side]) {
        guard[side] = declare(temp("bool"), out).name;
        out.push(set(id(guard[side]), bool(false)));
        guard.put[side] = guard.kept.map((v) => declare(temp(v.type), out).name);
      }
      const mine = { ...guard };
      for (const side of open) {
        const p = fork(st), q = fork(st), left = [], right = [];
        p.on = side; held = true;
        block(a, p, left, []);
        held = false;
        guard.kept.forEach((v, i) => left.push(set(id(guard.put[side][i]), id(side === "n" ? night(v.name) : v.name))));
        left.push(set(id(guard[side]), bool(true)));
        p.on = both;
        const two = new Map([...q.two, ...[...p.two].map(([v, part]) => [v, more(q.two.get(v), part)])]);
        settle(p, two, left); settle(q, two, right);
        out.push({ s: "if", c: { e: "bin", op: "&&", a: asked[side], b: { e: "un", op: "!", a: id(guard[side]) } }, a: left, b: right.length ? right : null });
        st.two = two;
      }
      const runs = [];
      follow(after, st, runs);
      if (guard.d && guard.n) {
        out.push({ s: "if", c: { e: "bin", op: "&&", a: id(guard.d), b: id(guard.n) }, a: (() => { const l = []; const s = fork(st); leave(s, l); return l; })(), b: null });
      }
      out.push(...runs);
      guard = outer ? mine : null;
      return true;
    }
    function join(c, p, q, left, right, fa, fb, st, out, rest) {
      const put = () => out.push({ s: "if", c, a: left, b: right.length ? right : null });
      const take = (s) => { st.on = s.on; st.two = s.two; };
      if (fa && fb) {
        if (p.on !== q.on) { if (loops) throw new Apart("half a way out of a loop"); follow(rest, p, left); follow(rest, q, right); put(); return false; }
        const two = new Map(p.two);
        for (const [v, part] of q.two) two.set(v, more(two.get(v), part));
        settle(p, two, left); settle(q, two, right);
        take(p); put();
        return true;
      }
      if (!fa && !fb) { put(); return false; }
      const [on, lines] = fa ? [p, left] : [q, right];
      // Where one side has only noted its result, the lines after this must not run for it.
      // In a loop the way out was a real one, no result is noted there.
      if (!loops && (held || on.on !== st.on)) { follow(rest, on, lines); put(); return false; }
      put(); take(on);
      return true;
    }

    // One side has its result. The last one takes both home.
    function finish(e, st, out) {
      const list = sides[st.on];
      if (loops && st.on !== base) throw new Apart("a result inside a loop");
      const v = e ? st.on === both ? value(e, st, out) : { [st.on]: alone(e, st, st.on, out) } : null;
      if (guard && !held && st.on === both) {
        if (v) {
          twoResult = "all";
          notes.add("outcomeD");
          const values = v.one ? hoisted(v, v.one, out) : v;
          for (const side of list) {
            const line = set(id(side === "n" ? "outcomeN" : "outcomeD"), values.one ?? values[side]);
            out.push(guard[side] ? { s: "if", c: { e: "un", op: "!", a: id(guard[side]) }, a: [line], b: null } : line);
          }
        }
        return void leave(st, out);
      }
      if (st.on === base && !held) {
        if (base !== both) { sync(st, out); return void out.push({ s: "return", a: v && v[base] }); }
        if (!v) { sync(st, out); return void out.push({ s: "return", a: null }); }
        if (v.one && !assumedResult) { const r = hold(v.one, st, out); sync(st, out); return void out.push({ s: "return", a: r }); }
        twoResult = more(twoResult, v.one ? new Set() : v.part ?? "all");
        const d = hold(v.one ?? v.d, st, out);
        out.push(set(id("outcomeN"), v.one ? d : v.n));
        sync(st, out);
        return void out.push({ s: "return", a: d });
      }
      if (e) twoResult = more(twoResult, st.on === both && v.part || "all");
      for (const side of list) {
        const line = e && set(id(side === "n" ? "outcomeN" : "outcomeD"), v.one ?? v[side]);
        if (e) out.push(guard?.[side] ? { s: "if", c: { e: "un", op: "!", a: id(guard[side]) }, a: [line], b: null } : line);
        notes.add("outcomeD");
      }
      if (!held) leave(st, out);
    }
    const notes = new Set();
    function restore(st, out) {
      for (const side of guard ? both : "") if (guard[side] && guard.kept.length)
        out.push({ s: "if", c: id(guard[side]), a: guard.kept.map((v, i) => { split(v, st, out); return set(id(side === "n" ? night(v.name) : v.name), id(guard.put[side][i])); }), b: null });
    }
    // Both have noted their results.
    function leave(st, out) { st.on = both; restore(st, out); sync(st, out); out.push({ s: "return", a: f.type === "void" ? null : id("outcomeD") }); }
    // The values that the caller sees have to be where it looks for them.
    const hold = (e, st, out) => { if (e.e === "id" || steady(e) || f.type === "void") return e; const w = declare(temp(f.type), out); out.push(set(id(w.name), e)); return id(w.name); };
    function sync(st, out) {
      for (const n of shared) { const v = globals.get(n); if (!st.two.has(v)) split(v, st, out); }
      params.forEach((v, i) => { if (!outs[i]) return; if (st.two.has(v)) exits[i] = more(exits[i], st.two.get(v)); else if (assumedOut[i] || mask[i]) split(v, st, out); });
    }

    function loop(s, st, out) {
      // What becomes two inside is two from the start.
      const outer = fork(st);
      for (let again = 0; again < 20; again++) {
        const now = fork(outer), test = [], before = [];
        settle(now, st.two, before);
        const mark = born, ends = [];
        const init = [];
        for (const d of s.init ?? []) statement(d, now, init);
        const head = new Map(now.two), counts = born;
        const kept = around;
        around = { head, ends, on: st.on };
        loops++;
        let c = null, lines, n;
        const ask = (e, o) => { const pre = [], v = st.on === both ? value(e, now, pre) : { one: alone(e, now, st.on, pre) }; if (!v.one || pre.some((x) => x.s !== "maybe")) throw new Apart("a loop that day and night leave apart"); return v.one; };
        try {
          if (s.s === "for" && s.c) c = ask(s.c, test);
          lines = [];
          const went = block(s.body, now, lines);
          if (went) ends.push(new Map(now.two));
          // Whoever sat out is back for the next round.
          if (went) settle(now, head, lines);
          now.on = st.on;
          if (s.s === "until") c = ask(s.c, test);
          if (s.n) { const step = []; effect(s.n, now, step); if (!step.length || step.some((x) => x.s !== "do")) throw new Apart("a loop that counts apart"); n = step.map((x) => x.a).reduce((a, b) => ({ e: "comma", a, b })); }
        } finally { loops--; around = kept; }
        if ([...now.two.keys()].some((v) => v.born > mark && v.born <= counts)) throw new Apart("a loop that counts apart");
        const grown = [...now.two, ...ends.flatMap((e) => [...e])].filter(([v, part]) => grew(head.get(v), part) && !(v.born > mark));
        if (grown.length) { for (const [v, part] of grown) { st.two.set(v, more(st.two.get(v), part)); v.split = true; if (v.global && !shared.has(v.name)) wants.add(v.name); } continue; }
        out.push(...before);
        if (s.s === "until") out.push({ s: "until", c, body: lines });
        else if (init.every((d) => d.s === "var") && init.filter((d) => d.s === "var").length === init.length && init.length <= 1) out.push({ s: "for", init, c, n: n ?? null, body: lines });
        else out.push({ s: "block", body: [...init, { s: "for", init: [], c, n: n ?? null, body: lines }] });
        st.two = new Map([...head].filter(([v]) => !(v.born > mark)));
        st.on = now.on;
        return true;
      }
      throw new Apart("no end to a loop");
    }
    let around = null;

    function statement(s, st, out, rest = []) {
      if (++size > 60000) throw new Apart("too long");
      switch (s.s) {
        case "var": {
          const v = { name: s.name, type: s.type, born: ++born, side: st.on === both ? "" : st.on }, side = st.on;
          if (typeof s.type === "object" && !s.type.size && s.init) v.type = s.init.e === "list" ? { array: s.type.array, size: { e: "int", v: String(s.init.args.length) } } : typeOf(s.init);
          let init = null;
          if (s.init) init = side === both ? value(s.init, st, out) : { one: alone(s.init, st, side, out) };
          known.set(s.name, v);
          v.decl = { ...s, type: v.type, init: init && (init.one ?? init.d) };
          out.push(v.decl);
          if (init && !init.one) { v.decl.q = {}; v.first = init.n; st.two.set(v, init.part ?? "all"); v.split = true; }
          out.push({ s: "maybe", v });
          return true;
        }
        case "do": effect(s.a, st, out); return true;
        case "block": { const inner = [], went = block(s.body, st, inner, rest); out.push({ s: "block", body: inner }); return went; }
        case "if": {
          const c = st.on === both ? value(s.c, st, out) : { one: alone(s.c, st, st.on, out) };
          return branch(c, s.a, s.b, st, out, rest);
        }
        case "for": case "until": {
          if (st.on !== both) { loop(s, st, out); return true; }
          const kept = out.length, before = fork(st), count = temporary;
          try { return loop(s, st, out); } catch (error) {
            if (!(error instanceof Apart) || leaves(s.body) || base !== both) throw error;
            out.length = kept; temporary = count; void before;
          }
          for (const side of sides[both]) { st.on = side; loop(s, st, out); }
          st.on = both;
          return true;
        }
        case "return": finish(s.a, st, out); return false;
        case "break": case "continue": {
          if (s.s === "break" && st.on !== around.on) throw new Apart("a way out of a loop");
          settle(st, around.head, out);
          around.ends.push(new Map(st.two));
          out.push(s);
          return false;
        }
        case "discard": out.push(s); return true;
      }
      throw new Apart("line " + s.s);
    }

    const out = [];
    if (bodyOf(f).every((s, i, list) => statement(s, first, out, [list.slice(i + 1)]))) finish(null, first, out);
    // Now it is known which variables need a second place.
    const lay = (list) => list.flatMap((s) => {
      if (s.s === "maybe") return s.v.split ? [{ s: "var", q: {}, type: s.v.type, name: night(s.v.name), init: s.v.first ?? null }] : [];
      const n = { ...s };
      if (n.s === "var" && n.q?.const) n.q = {};
      for (const k of ["body", "a", "b", "init"]) if (Array.isArray(n[k])) n[k] = lay(n[k]);
      return [n];
    });
    const lines = lay(out);
    // A parameter that becomes two on the way.
    params.forEach((v, i) => { if (v.split && !mask[i] && !assumedOut[i]) lines.unshift({ s: "var", q: {}, type: v.type, name: night(v.name), init: null }); });
    if (notes.has("outcomeD") && f.type !== "void") lines.unshift({ s: "var", q: {}, type: f.type, name: "outcomeD", init: null });
    return { wants, twoOut: exits, twoResult, body: lines };
  }

  // ---------- the entry ----------
  const main = functions.get("litMain")[0];
  let shared = new Set(), copy;
  for (let i = 0; i < 99; i++) {
    copy = copyOf(main, both, [], shared);
    if (!copy.wants.size) break;
    shared = new Set([...shared, ...copy.wants]);
  }
  const day = (s) => s.s === "do" && s.a.e === "assign" && s.a.a.name === "daylight";
  const [one, two] = entry.body.flatMap((s, i) => calledMain(s) ? [i] : []);
  const begin = entry.body.findIndex(day), second = entry.body.findIndex((s, i) => i > one && day(s));
  const atNight = (n) => {
    if (!n || typeof n !== "object") return n;
    if (Array.isArray(n)) return n.map(atNight);
    if (n.e === "id") return shared.has(n.name) ? id(night(n.name)) : n;
    return Object.fromEntries(Object.entries(n).map(([k, v]) => [k, atNight(v)]));
  };
  // The result goes on under the name that the lines after it know.
  const back = [...shared].filter((n) => [...globals.values()].some((g) => g.name === n && (g.decl?.q.out || g.decl?.q.varying || n.startsWith("gl_"))));
  const tail = entry.body.slice(two + 1).map((s) => {
    if (s.s === "do" && s.a.e === "assign" && back.includes(root(s.a.a))) return { ...s, a: { ...s.a, b: atNight(s.a.b) } };
    return atNight(s);
  });
  // What is not blended ends as the night left it.
  const blended = new Set(entry.body.slice(two + 1).flatMap((s) => s.s === "do" && s.a.e === "assign" && s.a.a.e === "id" ? [s.a.a.name] : []));
  tail.push(...back.filter((n) => !blended.has(n)).map((n) => set(id(n), id(night(n)))));
  const before = entry.body.slice(begin, one).filter((s) => !day(s));
  const body = [...entry.body.slice(0, begin), ...before,
    // Both begin with the same values.
    ...[...shared].filter((n) => globals.get(n).decl && !globals.get(n).decl.q.out).map((n) => set(id(night(n)), id(n))),
    { s: "do", a: { e: "call", name: copy.name, args: [] } },
    ...entry.body.slice(one + 1, second), ...tail];
  const twins = [...shared].map((n) => ({ s: "var", q: {}, type: globals.get(n).type, name: night(n), init: null }));
  return [...tree.filter((n) => n !== entry), ...twins, ...made, { ...entry, body }];
}
