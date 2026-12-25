// Turns the GLSL that Three.js hands to WebGL2 into WGSL. Knows what the shaders of this city use, not all of GLSL.
//   translate(vertex, fragment, variant) -> words, see interface.js

// ---------- words ----------
const word = /\s+|\/\/[^\n]*|\/\*[^]*?\*\/|([A-Za-z_]\w*)|((?:\d+\.\d*|\.\d+)(?:[eE][+-]?\d+)?[fF]?|\d+[eE][+-]?\d+[fF]?|\d+[fF])|(0[xX][\da-fA-F]+[uU]?|\d+[uU]?)|(<<=|>>=|&&|\|\||\^\^|<=|>=|==|!=|\+\+|--|\+=|-=|\*=|\/=|%=|&=|\|=|\^=|<<|>>|[-+*\/%<>=!&|^~?:;,.(){}\[\]#])/y;
function tokens(text) {
  const out = [];
  word.lastIndex = 0;
  while (word.lastIndex < text.length) {
    const at = word.lastIndex, m = word.exec(text);
    if (!m) throw Error("Cannot read: " + text.slice(at, at + 40));
    if (m[1]) out.push({ k: "id", v: m[1] });
    else if (m[2]) out.push({ k: "float", v: m[2] });
    else if (m[3]) out.push({ k: "int", v: m[3] });
    else if (m[4]) out.push({ k: "op", v: m[4] });
  }
  return out;
}

// ---------- preprocessor ----------
export function preprocess(text) {
  const macros = new Map([["GL_ES", { body: tokens("1") }], ["__VERSION__", { body: tokens("300") }]]), out = [], stack = [];
  const live = () => stack.every((s) => s.on);
  function expand(list, hidden = new Set()) {
    const done = [];
    for (let i = 0; i < list.length; i++) {
      const t = list[i], m = t.k === "id" && !hidden.has(t.v) && macros.get(t.v);
      if (!m) { done.push(t); continue; }
      const inner = new Set(hidden).add(t.v);
      if (!m.params) { done.push(...expand(m.body, inner)); continue; }
      if (list[i + 1]?.v !== "(") { done.push(t); continue; }
      const args = [[]];
      let depth = 0;
      for (i += 2; i < list.length; i++) {
        const { v } = list[i];
        if (v === ")" && !depth) break;
        if (v === "," && !depth) { args.push([]); continue; }
        if (v === "(") depth++;
        if (v === ")") depth--;
        args.at(-1).push(list[i]);
      }
      const ready = args.map((a) => expand(a, hidden));
      done.push(...expand(m.body.flatMap((b) => { const n = b.k === "id" ? m.params.indexOf(b.v) : -1; return n < 0 ? [b] : ready[n]; }), inner));
    }
    return done;
  }
  function truth(line) {
    line = line.replace(/defined\s*(?:\(\s*(\w+)\s*\)|(\w+))/g, (_, a, b) => macros.has(a ?? b) ? "1" : "0");
    const code = expand(tokens(line)).map((t) => t.k === "id" ? "0" : t.v).join(" ");
    return !!Function(`return (${code})`)();
  }
  let run = [];
  const flush = () => { if (run.length) out.push(...expand(tokens(run.join("\n")))); run = []; };
  for (const line of text.replace(/\/\*[^]*?\*\//g, " ").replace(/\\\r?\n/g, " ").split("\n")) {
    const m = line.match(/^\s*#\s*(\w+)\s*(.*?)\s*(?:\/\/.*)?$/);
    if (!m) { if (live()) run.push(line); continue; }
    flush();
    const [, what, rest] = m;
    if (what === "ifdef" || what === "ifndef" || what === "if") { const on = live() && (what === "if" ? truth(rest) : macros.has(rest.trim()) === (what === "ifdef")); stack.push({ on, met: on }); }
    else if (what === "elif") { const s = stack.pop(), on = live() && !s.met && truth(rest); stack.push({ on, met: s.met || on }); }
    else if (what === "else") { const s = stack.pop(); stack.push({ on: live() && !s.met, met: true }); }
    else if (what === "endif") stack.pop();
    else if (!live()) continue;
    else if (what === "define") { const [, name, params, body] = rest.match(/^(\w+)(\([^)]*\))?\s*([^]*)$/); macros.set(name, { params: params && params.slice(1, -1).split(",").map((p) => p.trim()).filter(Boolean), body: tokens(body) }); }
    else if (what === "undef") macros.delete(rest.trim());
  }
  flush();
  return out;
}

// ---------- parser ----------
const basic = new Set("void float int uint bool vec2 vec3 vec4 ivec2 ivec3 ivec4 uvec2 uvec3 uvec4 bvec2 bvec3 bvec4 mat2 mat3 mat4 mat2x2 mat3x3 mat4x4 sampler2D sampler3D samplerCube sampler2DArray sampler2DShadow sampler2DArrayShadow isampler2D usampler2D".split(" "));
const qualifiers = new Set("const in out inout uniform flat smooth centroid varying attribute highp mediump lowp invariant precise".split(" "));
const binary = [["||"], ["^^"], ["&&"], ["|"], ["^"], ["&"], ["==", "!="], ["<", ">", "<=", ">="], ["<<", ">>"], ["+", "-"], ["*", "/", "%"]];
function parse(list) {
  let at = 0;
  const structs = new Set(), peek = (v, n = 0) => list[at + n]?.v === v && list[at + n].k !== "float", next = () => list[at++];
  const take = (v) => peek(v) ? (at++, true) : false;
  const want = (v) => { if (!take(v)) throw Error(`Expected ${v}, found ${list.slice(at - 6, at + 6).map((t) => t.v).join(" ")}`); };
  const isType = (n = 0) => list[at + n]?.k === "id" && (basic.has(list[at + n].v) || structs.has(list[at + n].v));
  function quals() {
    const q = {};
    for (;;) {
      if (peek("layout")) { at++; want("("); while (!take(")")) { if (peek("location") && peek("=", 1)) q.location = parseInt(list[at + 2].v); at++; } }
      else if (list[at]?.k === "id" && qualifiers.has(list[at].v)) q[next().v] = true;
      else return q;
    }
  }
  const dims = (type) => { const n = []; while (take("[")) { n.push(peek("]") ? null : expression()); want("]"); } return n.reduceRight((t, size) => ({ array: t, size }), type); };
  function type() { let t = next().v; t = { mat2x2: "mat2", mat3x3: "mat3", mat4x4: "mat4" }[t] ?? t; return dims(t); }
  function expression() { let e = assign(); while (take(",")) e = { e: "comma", a: e, b: assign() }; return e; }
  function assign() {
    const a = ternary();
    for (const op of ["=", "+=", "-=", "*=", "/=", "%=", "&=", "|=", "^=", "<<=", ">>="]) if (peek(op)) { at++; return { e: "assign", op, a, b: assign() }; }
    return a;
  }
  function ternary() { const c = level(0); if (!take("?")) return c; const a = assign(); want(":"); return { e: "if", c, a, b: assign() }; }
  function level(n) {
    if (n === binary.length) return unary();
    let a = level(n + 1);
    while (list[at]?.k === "op" && binary[n].includes(list[at].v)) { const op = next().v; a = { e: "bin", op, a, b: level(n + 1) }; }
    return a;
  }
  function unary() {
    for (const op of ["-", "+", "!", "~"]) if (peek(op)) { at++; return { e: "un", op, a: unary() }; }
    for (const op of ["++", "--"]) if (peek(op)) { at++; return { e: "step", op, a: unary() }; }
    return postfix(primary());
  }
  const args = () => { const a = []; if (!take(")")) { do a.push(assign()); while (take(",")); want(")"); } return a; };
  function primary() {
    const t = list[at];
    if (take("(")) { const e = expression(); want(")"); return e; }
    if (t.k === "float" || t.k === "int") { at++; return { e: t.k, v: t.v }; }
    if (t.v === "true" || t.v === "false") { at++; return { e: "bool", v: t.v }; }
    if (isType()) { const made = type(); want("("); return { e: "make", type: made, args: args() }; }
    at++;
    if (t.k !== "id") throw Error(`Unexpected ${list.slice(at - 6, at + 6).map((x) => x.v).join(" ")}`);
    if (take("(")) return { e: "call", name: t.v, args: args() };
    return { e: "id", name: t.v };
  }
  function postfix(e) {
    for (;;) {
      if (take("[")) { e = { e: "at", a: e, i: expression() }; want("]"); }
      else if (take(".")) { const name = next().v; if (name === "length" && take("(")) { want(")"); e = { e: "size", a: e }; } else e = { e: "dot", a: e, name }; }
      else if (peek("++") || peek("--")) e = { e: "step", op: next().v, a: e };
      else return e;
    }
  }
  function declarations(q, base) {
    const out = [];
    do { const name = next().v, t = dims(base); out.push({ s: "var", q, type: t, name, init: take("=") ? initial() : null }); } while (take(","));
    want(";");
    return out;
  }
  function initial() { if (!take("{")) return assign(); const a = []; do a.push(initial()); while (take(",") && !peek("}")); want("}"); return { e: "list", args: a }; }
  function struct() {
    want("struct"); const name = next().v; structs.add(name); want("{");
    const fields = [];
    while (!take("}")) { quals(); const base = type(); do fields.push({ name: next().v, type: dims(base) }); while (take(",")); want(";"); }
    return { s: "struct", name, fields };
  }
  function block() { const out = []; want("{"); while (!take("}")) out.push(...statement()); return out; }
  const body = () => peek("{") ? block() : statement();
  function simple() {
    if (take(";")) return [];
    const start = at, q = quals();
    if (isType() && list[at + 1]?.v !== "(" && !(peek("[", 1) && (() => { let n = 1; while (peek("[", n)) { while (!peek("]", n)) n++; n++; } return peek("(", n); })())) return declarations(q, type());
    at = start;
    const e = expression(); want(";");
    return [{ s: "do", a: e }];
  }
  function statement() {
    if (peek("{")) return [{ s: "block", body: block() }];
    if (take("if")) { want("("); const c = expression(); want(")"); const a = body(); return [{ s: "if", c, a, b: take("else") ? body() : null }]; }
    if (take("for")) { want("("); const init = simple(), c = peek(";") ? null : expression(); want(";"); const n = peek(")") ? null : expression(); want(")"); return [{ s: "for", init, c, n, body: body() }]; }
    if (take("while")) { want("("); const c = expression(); want(")"); return [{ s: "for", init: [], c, n: null, body: body() }]; }
    if (take("do")) { const b = body(); want("while"); want("("); const c = expression(); want(")"); want(";"); return [{ s: "until", c, body: b }]; }
    if (take("return")) { const a = peek(";") ? null : expression(); want(";"); return [{ s: "return", a }]; }
    for (const s of ["break", "continue", "discard"]) if (take(s)) { want(";"); return [{ s }]; }
    if (peek("precision")) { while (!take(";")) at++; return []; }
    return simple();
  }
  const top = [];
  while (at < list.length) {
    if (take(";")) continue;
    if (peek("precision")) { while (!take(";")) at++; continue; }
    const q = quals();
    if (peek("struct")) { const s = struct(); top.push(s); if (!take(";")) top.push(...declarations(q, s.name)); continue; }
    if (take(";")) continue;
    if (!isType()) throw Error(`Not a type: ${list.slice(at - 6, at + 6).map((t) => t.v).join(" ")}`);
    const base = type();
    if (peek("(", 1)) {
      const name = next().v, params = [];
      want("(");
      if (!take(")")) { do { const pq = quals(); if (peek("void")) { at++; break; } const t = type(), n = list[at].k === "id" ? next().v : "unused" + params.length; params.push({ q: pq, type: dims(t), name: n }); } while (take(",")); want(")"); }
      if (take(";")) continue;
      top.push({ s: "function", type: base, name, params, body: block() });
    } else top.push(...declarations(q, base));
  }
  return top;
}

// ---------- types ----------
const wide = (t) => typeof t === "string" ? +(t.match(/^[iub]?vec(\d)$/)?.[1] ?? 1) : 1;
const isVec = (t) => typeof t === "string" && /^[iub]?vec\d$/.test(t), isMat = (t) => typeof t === "string" && /^mat\d$/.test(t), isScalar = (t) => ["float", "int", "uint", "bool"].includes(t);
const kin = (t) => ({ i: "int", u: "uint", b: "bool" })[isVec(t) && t[0] !== "v" ? t[0] : ""] ?? (isVec(t) || isMat(t) ? "float" : t);
const vec = (scalar, n) => n === 1 ? scalar : ({ float: "", int: "i", uint: "u", bool: "b" })[scalar] + "vec" + n;
const same = (a, b) => typeof a === "string" ? a === b : typeof b === "object" && same(a.array, b.array);
const w1 = { float: "f32", int: "i32", uint: "u32", bool: "bool" };
const samplerType = { sampler2D: "texture_2d<f32>", sampler3D: "texture_3d<f32>", samplerCube: "texture_cube<f32>", sampler2DArray: "texture_2d_array<f32>", sampler2DShadow: "texture_depth_2d", isampler2D: "texture_2d<i32>", usampler2D: "texture_2d<u32>" };
const isSampler = (t) => typeof t === "string" && t.includes("sampler");
const xyzw = "xyzw", letters = (name) => name.replace(/[rstxgpybzaqw]/g, (c) => ({ r: "x", s: "x", x: "x", g: "y", t: "y", y: "y", b: "z", p: "z", z: "z", a: "w", q: "w", w: "w" })[c]);
const helpers = {
  inverse_mat3: `fn inverse_mat3(m:mat3x3f)->mat3x3f{let a=cross(m[1],m[2]);let b=cross(m[2],m[0]);let c=cross(m[0],m[1]);return transpose(mat3x3f(a,b,c))*(1f/dot(m[0],a));}`,
  inverse_mat2: `fn inverse_mat2(m:mat2x2f)->mat2x2f{return mat2x2f(m[1].y,-m[0].y,-m[1].x,m[0].x)*(1f/determinant(m));}`,
};

// ---------- writer ----------
function write(tree, stage, about) {
  const structs = new Map(), functions = new Map(), globals = new Map(), used = new Set(), needs = new Set(), textures = about.textures, uniforms = about.uniforms;
  for (const n of tree) {
    if (n.s === "struct") structs.set(n.name, n);
    else if (n.s === "function") { if (!functions.has(n.name)) functions.set(n.name, []); functions.get(n.name).push(n); }
    else globals.set(n.name, n);
  }
  const special = { gl_FragCoord: "vec4", gl_FrontFacing: "bool", gl_VertexID: "int", gl_InstanceID: "int", gl_Position: "vec4", gl_FragDepth: "float", gl_PointSize: "float", gl_PointCoord: "vec2" };
  const wt = (t) => typeof t === "object" ? `array<${wt(t.array)},${sizeOf(t)}>` : w1[t] ?? (isVec(t) ? `vec${wide(t)}<${w1[kin(t)]}>` : isMat(t) ? `mat${t[3]}x${t[3]}<f32>` : t + "_");
  const constant = (e) => { if (e.e === "int") return parseInt(e.v); if (e.e === "id") return constant(globals.get(e.name).init); if (e.e === "bin") return Math.trunc(Function("a", "b", `return a${e.op}b`)(constant(e.a), constant(e.b))); throw Error("Not a constant size"); };
  const sizeOf = (t) => constant(t.size);
  let scope = [], temporary = 0, current, count = 0;
  const find = (name) => { for (let i = scope.length - 1; i >= 0; i--) if (scope[i].has(name)) return scope[i].get(name); };
  const float = (v) => { v = v.replace(/[fF]$/, ""); return (/[.eE]/.test(v) ? v.replace(/^\./, "0.").replace(/\.(?=$|[eE])/, ".0") : v + ".0") + "f"; };
  const heavy = (e) => !!e && typeof e === "object" && (e.e === "call" && (functions.has(e.name) || e.name.startsWith("tex")) || ["assign", "step", "if"].includes(e.e) || Object.values(e).some((v) => Array.isArray(v) ? v.some(heavy) : typeof v === "object" && heavy(v)));
  // Every expression gives [text, type]. What WGSL has no expression for goes before it, into `pre`.
  const splat = ([text, t], n) => isScalar(t) && n > 1 ? `vec${n}(${text})` : text;
  const temp = (pre, t, text) => { const name = "t" + temporary++; pre.push(`var ${name}${t ? ":" + wt(t) : ""}${text === undefined ? "" : "=" + text};`); return name; };
  function variable(name) {
    const local = find(name);
    if (local) return [local.pointer ? `(*${name}_)` : name + "_", local.type];
    if (special[name]) { used.add(name); return [name + "_", special[name]]; }
    const g = globals.get(name);
    if (!g) throw Error("Unknown name " + name);
    if (!used.has(name)) { used.add(name); if (g.init) { const e = []; expr(g.init, e); } }
    if (g.q.uniform && !isSampler(g.type) && !(g.type.array && isSampler(g.type.array))) {
      uniforms.set(name, g.type.array ? { type: g.type.array, size: sizeOf(g.type) } : { type: g.type, size: 0 });
      return [g.type === "bool" ? `(U.${name}_!=0u)` : isVec(g.type) && kin(g.type) === "bool" ? `(U.${name}_!=vec${wide(g.type)}<u32>())` : `U.${name}_`, g.type];
    }
    return [name + "_", g.type];
  }
  const compare = { lessThan: "<", greaterThan: ">", lessThanEqual: "<=", greaterThanEqual: ">=", equal: "==", notEqual: "!=" };
  const rename = { inversesqrt: "inverseSqrt", dFdx: "dpdx", dFdy: "dpdy", roundEven: "round", faceforward: "faceForward" };
  function texture(e, pre) {
    const [s] = e.args, holder = s.e === "at" ? s.a.name + "_" + constant(s.i) : s.name;
    let type = find(s.name ?? "")?.type;
    if (!type) {
      const g = globals.get(s.e === "at" ? s.a.name : s.name);
      type = g.type.array ?? g.type;
      textures.set(holder, { type, uniform: s.e === "at" ? s.a.name : s.name, index: s.e === "at" ? constant(s.i) : 0, stages: (textures.get(holder)?.stages ?? 0) | (stage === "fragment" ? 2 : 1) });
    }
    const t = holder + "_t", sm = holder + "_s", rest = e.args.slice(1).map((a) => expr(a, pre)), result = type[0] === "i" ? "ivec4" : type[0] === "u" ? "uvec4" : "vec4";
    if (e.name === "textureSize") return [`vec2<i32>(textureDimensions(${t}${rest[0] ? "," + rest[0][0] : ""}))`, type === "sampler3D" || type === "sampler2DArray" ? "ivec3" : "ivec2"];
    let [c, ct] = rest[0];
    if (e.name === "texelFetch") return type === "sampler2DArray" ? (c = temp(pre, "ivec3", c), [`textureLoad(${t},${c}.xy,${c}.z,${rest[1][0]})`, "vec4"]) : [`textureLoad(${t},${c},${rest[1][0]})`, result];
    if (type === "sampler2DShadow") { c = temp(pre, "vec3", c); return [`textureSampleCompareLevel(${t},${sm},${c}.xy,${c}.z)`, "float"]; }
    if (type === "sampler2DArray") { c = temp(pre, "vec3", c); c = `${c}.xy,i32(floor(${c}.z+.5f))`; }
    if (e.name === "textureLod" || e.name === "texture2DLodEXT") return [`textureSampleLevel(${t},${sm},${c},${rest[1][0]})`, "vec4"];
    if (e.name === "textureGrad" || e.name === "texture2DGradEXT") return [`textureSampleGrad(${t},${sm},${c},${rest[1][0]},${rest[2][0]})`, "vec4"];
    if (e.name === "textureGather") return [`textureGather(${rest[1]?.[0] ?? 0},${t},${sm},${c})`, "vec4"];
    if (!["texture", "texture2D", "textureCube"].includes(e.name)) throw Error("Texture function " + e.name);
    if (stage === "vertex") return [`textureSampleLevel(${t},${sm},${c},0f)`, "vec4"];
    return rest[1] ? [`textureSampleBias(${t},${sm},${c},${rest[1][0]})`, "vec4"] : [`textureSample(${t},${sm},${c})`, "vec4"];
  }
  function call(e, pre) {
    const { name } = e;
    if (functions.has(name)) {
      const given = e.args.map((a) => a.e === "id" && isSampler(find(a.name)?.type ?? globals.get(a.name)?.type) ? [null, find(a.name)?.type ?? globals.get(a.name).type] : expr(a, a.quiet ? [] : pre));
      const list = functions.get(name), f = list.length === 1 ? list[0] : list.find((g) => g.params.length === given.length && g.params.every((p, i) => same(p.type, given[i][1])));
      if (!f) throw Error(`No ${name}(${given.map((g) => g[1])})`);
      define(f);
      const after = [];
      const words = f.params.map((p, i) => {
        const a = e.args[i];
        if (isSampler(p.type)) { if (!find(a.name)) texture({ name: "textureSize", args: [a] }, []); return `${a.name}_t,${a.name}_s`; }
        if (!(p.q.out || p.q.inout)) return given[i][0];
        const local = a.e === "id" && find(a.name);
        if (local?.pointer) return a.name + "_";
        if (local) return "&" + a.name + "_";
        const t = temp(pre, p.type, p.q.inout ? given[i][0] : undefined);
        after.push([a, t, p.type]);
        return "&" + t;
      });
      const text = `${f.mangled}(${words.join(",")})`;
      if (!after.length) return [text, f.type];
      let result = null;
      if (f.type === "void") pre.push(text + ";"); else result = temp(pre, f.type, text);
      for (const [a, t, type] of after) store(a, [t, type], pre);
      return [result ?? "", f.type];
    }
    if (/^tex/.test(name)) return texture(e, pre);
    const a = e.args.map((x) => expr(x, pre)), n = Math.max(...a.map((x) => wide(x[1]))), big = a.find((x) => wide(x[1]) === n)?.[1], all = () => a.map((x) => splat(x, n)).join(",");
    if (compare[name]) return [`(${a[0][0]}${compare[name]}${a[1][0]})`, "bvec" + n];
    switch (name) {
      case "mod": { const x = `(${splat(a[0], n)})`, y = `(${splat(a[1], n)})`, id = "mod_" + n, t = wt(big); needs.add(`fn ${id}(x:${t},y:${t})->${t}{return x-y*floor(x/y);}`); return [`${id}(${x},${y})`, big]; }
      case "atan": return [`${a.length === 2 ? "atan2" : "atan"}(${all()})`, big];
      case "not": return [`!(${a[0][0]})`, a[0][1]];
      case "any": case "all": return [`${name}(${a[0][0]})`, "bool"];
      case "mix": if (kin(a[2][1]) === "bool") return [`select(${a[0][0]},${a[1][0]},${a[2][0]})`, a[0][1]]; return [`mix(${a[0][0]},${a[1][0]},${a[2][0]})`, a[0][1]];
      case "clamp": case "min": case "max": case "step": case "smoothstep": case "pow": return [`${name}(${all()})`, big];
      case "dot": if (n === 1) return [`(${a[0][0]}*${a[1][0]})`, "float"]; return [`dot(${all()})`, "float"];
      case "length": case "distance": return [`${name}(${all()})`, "float"];
      case "normalize": return n === 1 ? [`sign(${a[0][0]})`, "float"] : [`normalize(${a[0][0]})`, big];
      case "determinant": return [`determinant(${a[0][0]})`, "float"];
      case "transpose": return [`transpose(${a[0][0]})`, a[0][1]];
      case "inverse": needs.add(helpers["inverse_" + a[0][1]] ?? (() => { throw Error("inverse of " + a[0][1]); })()); return [`inverse_${a[0][1]}(${a[0][0]})`, a[0][1]];
      case "matrixCompMult": { const m = +a[0][1][3], x = temp(pre, a[0][1], a[0][0]), y = temp(pre, a[0][1], a[1][0]); return [`${wt(a[0][1])}(${Array.from({ length: m }, (_, i) => `${x}[${i}]*${y}[${i}]`)})`, a[0][1]]; }
      case "refract": return [`refract(${a.map((x) => x[0])})`, big];
      case "isnan": return [`(${a[0][0]}!=${a[0][0]})`, vec("bool", n)];
      case "isinf": return [`(abs(${a[0][0]})>${splat(["3.4e38f", "float"], n)})`, vec("bool", n)];
      case "floatBitsToUint": return [`bitcast<${wt(vec("uint", n))}>(${a[0][0]})`, vec("uint", n)];
      case "floatBitsToInt": return [`bitcast<${wt(vec("int", n))}>(${a[0][0]})`, vec("int", n)];
      case "uintBitsToFloat": case "intBitsToFloat": return [`bitcast<${wt(vec("float", n))}>(${a[0][0]})`, vec("float", n)];
      case "unpackHalf2x16": return [`unpack2x16float(${a[0][0]})`, "vec2"];
      case "unpackUnorm4x8": return [`unpack4x8unorm(${a[0][0]})`, "vec4"];
      case "unpackUnorm2x16": return [`unpack2x16unorm(${a[0][0]})`, "vec2"];
      case "cross": case "reflect": case "faceforward": case "abs": case "sign": case "floor": case "ceil": case "trunc": case "round": case "roundEven": case "fract": case "sqrt": case "inversesqrt": case "exp": case "exp2": case "log": case "log2":
      case "sin": case "cos": case "tan": case "asin": case "acos": case "sinh": case "cosh": case "tanh": case "radians": case "degrees": case "dFdx": case "dFdy": case "fwidth":
        return [`${rename[name] ?? name}(${a.map((x) => x[0])})`, big];
    }
    throw Error("Unknown function " + name);
  }
  function make(e, pre) {
    const t = e.type, a = e.args.map((x) => expr(x, pre));
    if (typeof t === "object") { const size = t.size ? sizeOf(t) : a.length; return [`array<${wt(t.array)},${size}>(${a.map((x) => x[0])})`, { array: t.array, size: { e: "int", v: String(size) } }]; }
    if (structs.has(t)) { struct(t); return [`${t}_(${a.map((x) => x[0])})`, t]; }
    if (isScalar(t)) return [`${w1[t]}(${a[0][0]}${wide(a[0][1]) > 1 ? ".x" : ""})`, t];
    const k = kin(t), part = ([text, from]) => kin(from) === k ? text : `${wt(vec(k, wide(from)))}(${text})`;
    if (isVec(t)) {
      const n = wide(t);
      if (a.length === 1) { if (isMat(a[0][1])) return [`${wt(t)}(${a[0][0]}[0],${a[0][0]}[1])`, t]; if (wide(a[0][1]) > n) return [`${wt(t)}(${a[0][0]}.${xyzw.slice(0, n)})`, t]; return [`${wt(t)}(${isScalar(a[0][1]) ? part(a[0]) : a[0][0]})`, t]; }
      let left = n;
      return [`${wt(t)}(${a.map((x) => { const m = wide(x[1]), text = part(x); const cut = m > left ? `${text}.${xyzw.slice(0, left)}` : text; left -= Math.min(m, left); return cut; })})`, t];
    }
    const n = +t[3];
    if (a.length > 1) {
      if (a.every((x) => wide(x[1]) === n)) return [`${wt(t)}(${a.map(part)})`, t];
      const flat = a.flatMap((x) => { const m = wide(x[1]); if (m === 1) return [part(x)]; const v = temp(pre, x[1], x[0]); return Array.from({ length: m }, (_, i) => `${v}.${xyzw[i]}`); });
      return [`${wt(t)}(${flat})`, t];
    }
    const x = temp(pre, a[0][1], a[0][0]);
    if (isScalar(a[0][1])) return [`${wt(t)}(${Array.from({ length: n * n }, (_, i) => i % (n + 1) ? "0f" : x)})`, t];
    if (isVec(a[0][1])) return [`${wt(t)}(${x}.x,${x}.y,${x}.z,${x}.w)`, t];
    const m = +a[0][1][3];
    if (m >= n) return [`${wt(t)}(${Array.from({ length: n }, (_, i) => `${x}[${i}]${m > n ? "." + xyzw.slice(0, n) : ""}`)})`, t];
    return [`${wt(t)}(${Array.from({ length: n }, (_, c) => Array.from({ length: n }, (_, r) => c < m && r < m ? `${x}[${c}][${r}]` : c === r ? "1f" : "0f")).flat()})`, t];
  }
  function expr(e, pre) {
    switch (e.e) {
      case "float": return [float(e.v), "float"];
      case "int": return /u$/i.test(e.v) ? [e.v.toLowerCase(), "uint"] : [e.v + (/^0x/i.test(e.v) ? "" : "i"), "int"];
      case "bool": return [e.v, "bool"];
      case "id": return variable(e.name);
      case "make": return make(e, pre);
      case "call": return call(e, pre);
      case "comma": effect(e.a, pre); return expr(e.b, pre);
      case "size": { const [, t] = expr(e.a, pre); return [sizeOf(t) + "i", "int"]; }
      case "list": { const a = e.args.map((x) => expr(x, pre)); return [`array(${a.map((x) => x[0])})`, { array: a[0][1], size: { e: "int", v: String(a.length) } }]; }
      case "dot": {
        const [a, t] = expr(e.a, pre);
        if (structs.has(t)) return [`${a}.${e.name}_`, structs.get(t).fields.find((f) => f.name === e.name).type];
        if (isScalar(t)) return [e.name.length === 1 ? a : `vec${e.name.length}(${a})`, vec(t, e.name.length)];
        return [`${a}.${letters(e.name)}`, vec(kin(t), e.name.length)];
      }
      case "at": {
        const u = e.a.e === "id" && !find(e.a.name) && globals.get(e.a.name)?.q.uniform, [a, t] = expr(e.a, pre), [i] = expr(e.i, pre);
        if (typeof t === "object") return [`${a}[${i}]${u && wide(t.array) < 3 && !isMat(t.array) ? "." + xyzw.slice(0, wide(t.array)) : ""}`, t.array];
        return [`${a}[${i}]`, isMat(t) ? "vec" + t[3] : kin(t)];
      }
      case "un": { const [a, t] = expr(e.a, pre); return e.op === "+" ? [a, t] : [isMat(t) ? `(${a}*-1f)` : `(${e.op}${a})`, t]; }
      case "bin": return binaryOp(e.op, expr(e.a, pre), e.b, pre);
      case "if": {
        const [c] = expr(e.c, pre), p = [], q = [], a = expr(e.a, p), b = expr(e.b, q);
        if (!p.length && !q.length && !heavy(e.a) && !heavy(e.b) && typeof a[1] === "string" && !structs.has(a[1]) && !isMat(a[1])) return [`select(${b[0]},${a[0]},${c})`, a[1]];
        const t = temp(pre, a[1]);
        pre.push(`if(${c}){${p.join("")}${t}=${a[0]};}else{${q.join("")}${t}=${b[0]};}`);
        return [t, a[1]];
      }
      case "assign": case "step": effect(e, pre); return expr(e.a, pre);
    }
    throw Error("Expression " + e.e);
  }
  function binaryOp(op, [a, t], right, pre) {
    if (op === "&&" || op === "||") {
      const p = [], [b] = expr(right, p);
      if (!p.length) return [`(${a}${op}${b})`, "bool"];
      const v = temp(pre, "bool", a);
      pre.push(`if(${op === "&&" ? v : "!" + v}){${p.join("")}${v}=${b};}`);
      return [v, "bool"];
    }
    const [b, s] = Array.isArray(right) ? right : expr(right, pre);
    if (op === "^^") return [`(${a}!=${b})`, "bool"];
    if (op === "==" || op === "!=") return isVec(t) ? [`${op === "==" ? "all" : "any"}(${a}${op}${b})`, "bool"] : [`(${a}${op}${b})`, "bool"];
    if (["<", ">", "<=", ">="].includes(op)) return [`(${a}${op}${b})`, "bool"];
    if (op === "<<" || op === ">>") return [`(${a}${op}${isScalar(s) ? `u32(${b})` : `vec${wide(s)}<u32>(${b})`})`, t];
    if (op === "*" && isMat(t)) return [`(${a}*${b})`, isMat(s) ? t : isVec(s) ? s : t];
    if (op === "*" && isMat(s)) return [`(${a}*${b})`, isVec(t) ? t : s];
    if (op === "/" && isMat(t)) return [`(${a}*(1f/${b}))`, t];
    if (["&", "|", "^"].includes(op) && wide(t) !== wide(s)) { const n = Math.max(wide(t), wide(s)); return [`(${splat([a, t], n)}${op}${splat([b, s], n)})`, wide(t) === n ? t : s]; }
    return [`(${a}${op}${b})`, wide(t) >= wide(s) ? t : s];
  }
  function store(target, [text, t], pre) {
    if (target.e === "dot" && target.name.length > 1 && !structs.has(expr(target.a, [])[1])) {
      const [a] = expr(target.a, pre), v = temp(pre, t, text);
      [...letters(target.name)].forEach((c, i) => pre.push(`${a}.${c}=${v}.${xyzw[i]};`));
    } else pre.push(`${expr(target, pre)[0]}=${text};`);
  }
  // An expression whose value nobody takes.
  function effect(e, pre) {
    if (e.e === "assign") {
      const value = e.op === "=" ? expr(e.b, pre) : binaryOp(e.op.slice(0, -1), expr(e.a, pre), expr(e.b, pre), pre);
      store(e.a, value, pre);
    } else if (e.e === "step") { const [a, t] = expr(e.a, pre); store(e.a, [`${a}${e.op[0]}${t === "float" ? "1f" : t === "uint" ? "1u" : "1i"}`, t], pre); }
    else if (e.e === "comma") { effect(e.a, pre); effect(e.b, pre); }
    else if (e.e === "call") { const [text, t] = call(e, pre); if (text) pre.push(t === "void" ? text + ";" : `_=${text};`); }
    else { const [text] = expr(e, pre); if (heavy(e)) pre.push(`_=${text};`); }
  }
  function block(list, own = true) { if (own) scope.push(new Map()); const out = []; for (const s of list) statement(s, out); if (own) scope.pop(); return out.join("\n"); }
  function declare(name, type, pointer) { scope.at(-1).set(name, { type, pointer }); }
  function statement(s, out) {
    switch (s.s) {
      case "var": {
        if (structs.has(s.type)) struct(s.type);
        let init = s.init && expr(s.init, out), { type } = s;
        if (typeof type === "object" && !type.size) type = init[1];
        out.push(s.q.const ? `let ${s.name}_=${init[0]};` : `var ${s.name}_:${wt(type)}${init ? "=" + init[0] : ""};`);
        declare(s.name, type);
        return;
      }
      case "do": return effect(s.a, out);
      case "block": out.push(`{${block(s.body)}}`); return;
      case "if": {
        const [c] = expr(s.c, out);
        out.push(`if(${c}){${block(s.a)}}${s.b ? `else{${block(s.b)}}` : ""}`);
        return;
      }
      case "for": {
        scope.push(new Map());
        const init = [], pre = [], step = [];
        for (const d of s.init) statement(d, init);
        const c = s.c && expr(s.c, pre)[0];
        if (s.n) effect(s.n, step);
        const body = block(s.body);
        scope.pop();
        if (init.length <= 1 && !pre.length && step.length <= 1) out.push(`for(${init[0]?.replace(/;$/, "") ?? ""};${c ?? ""};${step[0]?.replace(/;$/, "") ?? ""}){${body}}`);
        else out.push(`{${init.join("")}loop{${pre.join("")}${c ? `if(!(${c})){break;}` : ""}{${body}}continuing{${step.join("")}}}}`);
        return;
      }
      case "until": { const pre = []; const body = block(s.body), [c] = expr(s.c, pre); out.push(`loop{{${body}}${pre.join("")}if(!(${c})){break;}}`); return; }
      case "return": {
        if (!s.a) return void out.push("return;");
        const [a] = expr(s.a, out);
        out.push(current.type === "void" ? `${a};return;` : `return ${a};`);
        return;
      }
      default: out.push(s.s + ";");
    }
  }
  const written = [], structText = [];
  const madeStructs = new Set();
  function struct(name) { if (madeStructs.has(name)) return; madeStructs.add(name); for (const f of structs.get(name).fields) if (structs.has(f.type)) struct(f.type); structText.push(`struct ${name}_{${structs.get(name).fields.map((f) => `${f.name}_:${wt(f.type)}`).join(",")}}`); }
  const changes = (list, name) => { let hit = false; const root = (e) => e.e === "id" ? e.name : e.a ? root(e.a) : null; (function visit(n) { if (hit || !n || typeof n !== "object") return; if ((n.e === "assign" || n.e === "step") && root(n.a) === name) hit = true; else if (n.e === "call" && functions.has(n.name) && n.args.some((a, i) => root(a) === name && functions.get(n.name).some((f) => f.params[i]?.q.out || f.params[i]?.q.inout))) hit = true; else for (const v of Object.values(n)) Array.isArray(v) ? v.forEach(visit) : visit(v); })(list); return hit; };
  // Whether the end of the list can be reached.
  const falls = (list) => { const s = list.at(-1); return !s || !(s.s === "return" || s.s === "block" && !falls(s.body) || s.s === "if" && s.b && !falls(s.a) && !falls(s.b)); };
  function define(f) {
    if (f.mangled) return;
    f.mangled = f.name === body ? "litMain_" : functions.get(f.name).length > 1 ? `${f.name}_${functions.get(f.name).indexOf(f)}_` : f.name + "_";
    const saved = [scope, current, temporary];
    scope = [new Map()]; current = f; temporary = 0;
    const inside = [];
    if (structs.has(f.type)) struct(f.type);
    const params = f.params.map((p) => {
      if (structs.has(p.type)) struct(p.type);
      if (isSampler(p.type)) { declare(p.name, p.type); return `${p.name}_t:${samplerType[p.type]},${p.name}_s:${p.type.endsWith("Shadow") ? "sampler_comparison" : "sampler"}`; }
      if (p.q.out || p.q.inout) { declare(p.name, p.type, true); return `${p.name}_:ptr<function,${wt(p.type)}>`; }
      declare(p.name, p.type);
      if (!changes(f.body, p.name)) return `${p.name}_:${wt(p.type)}`;
      inside.push(`var ${p.name}_=${p.name}_in;`);
      return `${p.name}_in:${wt(p.type)}`;
    });
    // GLSL lets a body reuse the name of a parameter.
    let text = inside.join("") + block(f.body, false);
    if (f.type !== "void" && falls(f.body)) text += `\nreturn ${structs.has(f.type) || typeof f.type === "object" ? wt(f.type) : wt(f.type)}();`;
    written.push(`fn ${f.mangled}(${params.join(",")})${f.type === "void" ? "" : "->" + wt(f.type)}{${text}}`);
    [scope, current, temporary] = saved;
  }
  // lit-shader.js wraps the entry of a shader, in other ways by day than at dusk. The
  // function that does the work gets one name in all of them, so that the table holds it once.
  const body = ["litMain", "ownMain", "main"].find((name) => functions.has(name));
  const main = functions.get("main")[0];
  define(main);
  const heads = [], start = [];
  for (const name of used) {
    const g = globals.get(name);
    if (!g) { heads.push(`var<private> ${name}_:${wt(special[name])};`); continue; }
    if (g.q.uniform) continue;
    if (g.q.const) { scope = []; const p = [], v = expr(g.init, p); if (p.length) { heads.push(`var<private> ${name}_:${wt(v[1])};`); start.push(p.join("") + `${name}_=${v[0]};`); } else heads.push(`const ${name}_=${v[0]};`); }
    else { heads.push(`var<private> ${name}_:${wt(g.type)};`); if (g.init) { scope = []; const p = [], v = expr(g.init, p); start.push(p.join("") + `${name}_=${v[0]};`); } }
  }
  void count;
  return { globals, used, wt, code: [...structText, ...needs, ...orderConstants(heads), ...written].join("\n"), start: start.join(""), main: main.mangled };
}
const orderConstants = (heads) => heads; // WGSL does not mind the order.

const align = { float: 4, int: 4, uint: 4, bool: 4, vec2: 8, ivec2: 8, uvec2: 8, bvec2: 8, vec3: 16, ivec3: 16, vec4: 16, ivec4: 16, mat2: 8, mat3: 16, mat4: 16 };
const bytes = { float: 4, int: 4, uint: 4, bool: 4, vec2: 8, ivec2: 8, uvec2: 8, bvec2: 8, vec3: 12, ivec3: 12, vec4: 16, ivec4: 16, mat2: 16, mat3: 48, mat4: 64 };

// Where each value stands in the uniform block. Every array takes 16 bytes or more an entry.
export function placed(list) {
  let at = 0;
  const layout = list.map(({ name, type, size }) => {
    const a = size ? 16 : align[type], stride = size ? Math.max(16, bytes[type]) : bytes[type], offset = Math.ceil(at / a) * a;
    at = offset + stride * (size || 1);
    return { name, type, size, offset, stride };
  });
  return { layout, size: Math.max(16, Math.ceil(at / 16) * 16) };
}
// Many phones carry no more than 16 values from the vertices to the pixels, whatever
// their size. So small ones of the same kind share a place, the wide ones first.
function packed(values) {
  const rows = [];
  for (const value of [...values].sort((a, b) => b.width - a.width)) {
    let row = rows.find(({ kind, flat, width }) => kind === value.kind && flat === value.flat && width + value.width <= 4);
    if (!row) rows.push(row = { kind: value.kind, flat: value.flat, width: 0, items: [] });
    row.items.push({ ...value, at: row.width });
    row.width += value.width;
  }
  return rows;
}
// Attributes that arrive as whole numbers, bytes that count, differ in one word: the
// shader turns every attribute into its own type anyway. So the table needs no entry
// of its own for them.
const wholes = new WeakMap();
export function whole(words, ints) {
  const names = [...ints ?? []].sort(), id = names.join();
  if (!names.length) return words;
  if (!wholes.has(words)) wholes.set(words, new Map());
  const made = wholes.get(words);
  if (!made.has(id)) made.set(id, turned(words, names));
  return made.get(id);
}
function turned(words, names) {
  let { vertex } = words;
  // "name" for bytes without a sign, "name:int" for those with one.
  for (const [name, sign] of names.map((n) => n.split(":"))) vertex = vertex.replaceAll(new RegExp(`(\\b${name}_a\\d:(?:vec\\d<)?)[fiu]32`, "g"), sign ? "$1i32" : "$1u32");
  return vertex === words.vertex ? words : { ...words, vertex };
}

// The picture stays the way WebGL stores it: upside down, depth from 0 to 1.
// WebGPU knows points of one pixel only, so with `points` each is a square of four vertices, drawn by the index 0 1 2 2 1 3: attributes step
// once for each instance, and U.viewport_ is the size of the viewport in pixels.
export function translate(vertex, fragment, { ints, points = false } = {}) {
  const textures = new Map(), uniforms = new Map(), about = { textures, uniforms };
  const v = write(parse(preprocess(vertex)), "vertex", about), f = write(parse(preprocess(fragment)), "fragment", about);
  if (points) {
    if (uniforms.has("viewport")) throw Error("A shader for points has a uniform named viewport, which is taken");
    uniforms.set("viewport", { type: "vec2", size: 0 });
  }
  const { layout, size } = placed([...uniforms].map(([name, { type, size }]) => ({ name, type, size })));
  const fields = layout.map(({ name, type, size }) => {
    const plain = type === "bool" ? "u32" : type === "bvec2" ? "vec2<u32>" : v.wt(type);
    return `${name}_:${size ? `array<${bytes[type] < 12 ? (type[0] === "i" ? "vec4<i32>" : "vec4<f32>") : v.wt(type)},${size}>` : plain}`;
  });
  let binding = 1;
  const slots = [...textures].map(([name, t]) => ({ name, ...t, texture: binding++, sampler: binding++ }));
  const common = (stage) => `diagnostic(off,derivative_uniformity);\n${fields.length ? `struct Uniforms{${fields.join(",")}}\n@group(0)@binding(0)var<uniform> U:Uniforms;\n` : ""}` +
    slots.filter((s) => s.stages & stage).map((s) => `@group(0)@binding(${s.texture})var ${s.name}_t:${samplerType[s.type]};@group(0)@binding(${s.sampler})var ${s.name}_s:${s.type.endsWith("Shadow") ? "sampler_comparison" : "sampler"};`).join("\n") + "\n";
  // Attributes and what goes from one stage to the other.
  const attributes = [], ins = [], fill = [];
  let place = 0;
  for (const [name, g] of v.globals) {
    if (!(g.q.in || g.q.attribute) || !v.used.has(name)) continue;
    const columns = isMat(g.type) ? +g.type[3] : 1, type = columns > 1 ? "vec" + columns : g.type;
    attributes.push({ name, type: g.type, location: place, columns });
    for (let c = 0; c < columns; c++) { ins.push(`@location(${place++})${name}_a${c}:${v.wt(type)}`); fill.push(`${name}_${columns > 1 ? `[${c}]` : ""}=${v.wt(type)}(${name}_a${c});`); }
  }
  const passed = [...f.globals].filter(([name, g]) => (g.q.in || g.q.varying) && f.used.has(name))
    .map(([name, g]) => ({ name, width: wide(g.type), kind: kin(g.type), flat: !!g.q.flat || kin(g.type) !== "float", from: v.used.has(name) ? name + "_" : v.wt(g.type) + "()", to: name + "_" }));
  if (points && f.used.has("gl_PointCoord")) passed.push({ name: "gl_PointCoord", width: 2, kind: "float", flat: false, from: "vec2f(.5f+.5f*corner.x,.5f-.5f*corner.y)", to: "gl_PointCoord_" });
  const rows = packed(passed);
  const between = rows.map(({ kind, flat, width }, i) => `@location(${i})${flat ? "@interpolate(flat,either)" : ""}v${i}:${v.wt(vec(kind, width))}`).join(",");
  const send = rows.map(({ kind, width, items }, i) => `o.v${i}=${items.length > 1 ? `${v.wt(vec(kind, width))}(${items.map((p) => p.from)})` : items[0].from};`).join("");
  const receive = rows.map(({ width, items }, i) => items.map((p) => `${p.to}=i.v${i}${p.width < width ? "." + xyzw.slice(p.at, p.at + p.width) : ""};`).join("")).join("");
  // Seen from the front, whichever way the picture is stored. Sizes under a pixel
  // count as one, as in WebGL.
  const square = points ? `const corners=array<vec2f,4>(vec2f(-1f,-1f),vec2f(1f,-1f),vec2f(-1f,1f),vec2f(1f,1f));
` : "";
  const vs = common(1) + v.code + `
${square}struct Out{@builtin(position)at:vec4f,${between}}
@vertex fn main(${[...ins, (points || v.used.has("gl_VertexID")) && "@builtin(vertex_index)vid:u32", (points ? v.used.has("gl_VertexID") : v.used.has("gl_InstanceID")) && "@builtin(instance_index)iid:u32"].filter(Boolean).join(",")})->Out{
${v.start}${fill.join("")}${v.used.has("gl_VertexID") ? `gl_VertexID_=i32(${points ? "iid" : "vid"});` : ""}${v.used.has("gl_InstanceID") && !points ? "gl_InstanceID_=i32(iid);" : ""}
${v.main}();
var o:Out;${points ? `var p=gl_Position_;let corner=corners[vid];p=vec4f(p.xy+corner*(max(${v.used.has("gl_PointSize") ? "gl_PointSize_" : "1f"},1f)*p.w/U.viewport_),p.zw);` : "let p=gl_Position_;"}o.at=vec4f(p.x,-p.y,.5f*(p.z+p.w),p.w);
${send}
return o;}`;
  const colours = [...f.globals].filter(([, g]) => g.q.out).map(([name, g]) => ({ name, type: g.type, location: g.q.location ?? 0 })).sort((a, b) => a.location - b.location);
  if (new Set(colours.map((c) => c.location)).size < colours.length) throw Error("Two outputs at one location: " + colours.map((c) => c.name).join(", "));
  const depth = f.used.has("gl_FragDepth");
  // What a shader declares and never writes has no variable to take it from.
  const results = [...colours.map((c) => [`@location(${c.location})c${c.location}:${f.wt(c.type)}`, f.used.has(c.name) ? c.name + "_" : f.wt(c.type) + "()"]), ...(depth ? [["@builtin(frag_depth)d:f32", "gl_FragDepth_"]] : [])];
  const front = f.used.has("gl_FrontFacing"), spot = f.used.has("gl_FragCoord");
  const given = ["@builtin(position)at:vec4f", front && "@builtin(front_facing)front:bool", between].filter(Boolean).join(",");
  const fs = common(2) + f.code + `
struct In{${given}}
${results.length ? `struct Result{${results.map(([field]) => field).join(",")}}` : ""}
@fragment fn main(i:In)${results.length ? "->Result" : ""}{
${f.start}${spot ? "gl_FragCoord_=i.at;" : ""}${front ? "gl_FrontFacing_=i.front;" : ""}${receive}
${f.main}();
${results.length ? `return Result(${results.map(([, value]) => value).join(",")});` : ""}}`;
  return whole({ vertex: vs, fragment: fs, layout, size, slots, attributes, outputs: colours.map((c) => c.location) }, ints);
}
