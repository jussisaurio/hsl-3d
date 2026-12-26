// Finds clutter by itself: code nobody uses, commands and documents that point to
// nothing, functions written twice, new files in the root folder.
//   node tools/clean-check.js            fails on clutter that is not in the list of known cases
//   node tools/clean-check.js --all      prints the known cases too, --all=export one kind
//   node tools/clean-check.js --lower    takes what is gone out of the list. It never adds
// tools/clean-known.txt holds what was there when a check began, one case a line. A case
// that is gone may stay in the list, so nobody has to run --lower to hand in work.
// No browser, no network, a few seconds. tests/clean-check.test.js puts in one case of
// each kind on purpose.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { parseAst } from "vite";

// What to do about each kind.
export const advice = {
  module: "Only tests load this file, or nothing does. Delete it with its test. If it is a script, name its command (node <file>) in a document or in package.json.",
  export: "Nobody imports this name. Used in its own file: drop the word export. Used nowhere: delete it.",
  tested: "Only tests use this. Delete it with its test, or move it into the test.",
  unused: "Declared or imported here and never read. Delete it.",
  switch: "The page reads this from the address, but no link, document, test or tool names it. Name it in README.md or delete it.",
  global: "This global is only set, or only read. Delete that side.",
  uniform: "No shader reads this uniform. Delete it, and where it is set.",
  define: "This define is never asked for, or asked for and never set. Delete it, and the branch that hangs on it.",
  style: "No page and no script uses this class or id. Delete the rule.",
  script: "This command points to nothing. Repair it or delete it.",
  selector: "The tool looks for an element that the app no longer has. Repair the tool or delete it.",
  document: "The document names a file or a command that does not exist. Write the new name, or take it out.",
  double: "The same function exists in another file. Import one of them.",
  root: "The root folder does not grow. What one sees goes into presentation/, facts into domain/, what moves into simulation/, scripts into tools/.",
};

// Exceptions, each with its reason.
export const allowed = {
  "export journey-worker.js DailyCounts": "Cloudflare makes it, wrangler.jsonc names the class",
  "tested journey-worker.js JourneyGate": "Cloudflare makes it, wrangler.jsonc names the class",
  "tested journey-worker.js default": "Cloudflare calls it",
  "export domain/openings.js lobby": "one of the four codes that the baked openings use",
  "tested tools/stage.js borrowed": "tests/stage.test.js compares this list with main.js",
  "unused passengers.js hair": "it takes a number out of the seeded row, without it all passengers look different",
};

const entries = ["main.js", "journey-worker.js", "pages-sw.js", "vite.config.js", "build-pages.js"];
const isCode = (file) => /\.m?js$/.test(file), isTest = (file) => /^tests\/|\.test\.m?js$/.test(file);
const isTool = (file) => /^tools\/|(^|\/)(bake|compile|fit|check)\b[\w-]*\.m?js$|\.sh$/.test(file);
const words = (text) => text.match(/[\w$]+/g) ?? [];
const longest = 120;

// Only what git knows. Something that lies there for an hour is no case, git add makes it one.
const gitFiles = (root) => execFileSync("git", ["ls-files"], { cwd: root, encoding: "utf8", maxBuffer: 1e8 })
  .split("\n").filter((file) => file && existsSync(join(root, file))).sort();

const names = (pattern, found) => {
  switch (pattern?.type) {
    case "Identifier": found(pattern.name); break;
    case "ObjectPattern": pattern.properties.forEach((part) => names(part.value ?? part.argument, found)); break;
    case "ArrayPattern": pattern.elements.forEach((part) => names(part, found)); break;
    case "AssignmentPattern": names(pattern.left, found); break;
    case "RestElement": names(pattern.argument, found);
  }
};

// One walk through a file collects everything the checks ask for.
function read(file, source) {
  const facts = {
    exports: new Map(), imports: [], declared: new Map(), locals: new Set(), used: new Set(), members: new Set(), keys: new Map(),
    strings: [], functions: [], asked: new Map(), set: new Map(), got: new Map(),
  };
  const at = (value) => value?.startsWith(".") ? join(dirname(file), value.replace(/\?.*/, "")) : undefined;
  const note = (map, name, node) => map.has(name) || map.set(name, node.start);
  // What a name of this file stands for, for whoever compares functions.
  const means = facts.means = new Map(), mean = (name, node) => means.has(name) || means.set(name, source.slice(node.start, node.end));
  const list = (nodes) => nodes.forEach((node) => visit(node));
  // Reads inside a pattern: default values and computed keys.
  function defaults(pattern) {
    if (pattern?.type === "ObjectPattern") for (const part of pattern.properties) {
      if (part.key && !part.computed) facts.members.add(part.key.name ?? part.key.value);
      if (part.computed) visit(part.key);
      defaults(part.value ?? part.argument);
    }
    else if (pattern?.type === "ArrayPattern") pattern.elements.forEach(defaults);
    else if (pattern?.type === "AssignmentPattern") { visit(pattern.right); defaults(pattern.left); }
    else if (pattern?.type === "RestElement") defaults(pattern.argument);
  }
  function called(node, name) {
    facts.functions.push({ node, name });
    node.params.forEach(defaults);
    visit(node.body);
  }
  function visit(node, name) {
    if (!node || typeof node !== "object") return;
    if (Array.isArray(node)) return list(node);
    switch (node.type) {
      case "ImportDeclaration": {
        const target = at(node.source.value);
        for (const part of node.specifiers) {
          const wanted = part.type === "ImportSpecifier" ? part.imported.name ?? part.imported.value : part.type === "ImportDefaultSpecifier" ? "default" : "*";
          facts.imports.push({ target, name: wanted });
          note(facts.declared, part.local.name, node);
          means.set(part.local.name, `${wanted} of ${target ?? node.source.value}`);
        }
        if (!node.specifiers.length) facts.imports.push({ target });
        return;
      }
      case "ExportNamedDeclaration":
        for (const part of node.specifiers) {
          note(facts.exports, part.exported.name, part);
          if (node.source) facts.imports.push({ target: at(node.source.value), name: part.local.name });
          // `export { a }` alone is no use of a.
          else (facts.passed ??= new Map()).set(part.exported.name, part.local.name);
        }
        if (node.declaration?.id) note(facts.exports, node.declaration.id.name, node);
        else for (const { id } of node.declaration?.declarations ?? []) names(id, (one) => note(facts.exports, one, id));
        return visit(node.declaration);
      case "ExportDefaultDeclaration": note(facts.exports, "default", node); break;
      case "ExportAllDeclaration": facts.imports.push({ target: at(node.source.value), name: "*" }); return;
      case "ImportExpression":
        facts.imports.push({ target: at(node.source.value), name: "later" });
        break;
      case "NewExpression":
        if (node.callee.name === "URL") facts.imports.push({ target: at(node.arguments[0]?.value) });
        break;
      case "Identifier": facts.used.add(node.name); return;
      case "Literal": if (typeof node.value === "string") facts.strings.push(node.value); return;
      case "TemplateElement": facts.strings.push(node.value.cooked ?? node.value.raw); return;
      case "MemberExpression": {
        const owner = node.object.name;
        if (!node.computed) facts.members.add(node.property.name);
        if (!node.computed && ["window", "globalThis", "self"].includes(owner)) note(facts.got, node.property.name, node);
        visit(node.object);
        if (node.computed) visit(node.property);
        return;
      }
      case "AssignmentExpression":
        if (node.operator === "=" && node.left.type === "MemberExpression" && !node.left.computed) {
          if (["window", "globalThis", "self"].includes(node.left.object.name)) {
            note(facts.set, node.left.property.name, node);
            return visit(node.right, node.left.property.name);
          }
        }
        break;
      case "CallExpression":
        if (["get", "has"].includes(node.callee.property?.name) && node.arguments.length === 1 && typeof node.arguments[0].value === "string") {
          const asked = source.slice(node.callee.object.start, node.callee.object.end);
          if (/(params|query|searchParams)\)?$/i.test(asked)) note(facts.asked, node.arguments[0].value, node);
        }
        break;
      case "Property":
        if (node.computed) visit(node.key);
        else {
          const key = node.key.name ?? String(node.key.value);
          facts.members.add(key);
          if (node.value.type === "ObjectExpression" && node.value.properties.length === 1 && node.value.properties[0].key?.name === "value") note(facts.keys, key, node);
        }
        return visit(node.value, node.key.name);
      case "FunctionDeclaration":
        note(facts.declared, node.id?.name, node);
        return called(node, node.id?.name);
      case "FunctionExpression": case "ArrowFunctionExpression": return called(node, name);
      case "ClassDeclaration":
        note(facts.declared, node.id?.name, node);
        visit(node.superClass);
        return visit(node.body);
      case "VariableDeclarator":
        names(node.id, (one) => note(facts.declared, one, node));
        // Left out on purpose: const { drop, ...rest } = all
        if (node.id.type === "ObjectPattern" && node.id.properties.some(({ type }) => type === "RestElement")) names(node.id, (one) => facts.used.add(one));
        // An empty place before the one that is wanted: const [, b] or const [a, b]
        if (node.id.type === "ArrayPattern") names(node.id, (one) => facts.used.add(one));
        defaults(node.id);
        return visit(node.init, node.id.name);
      case "PropertyDefinition": case "MethodDefinition":
        if (node.computed) visit(node.key);
        return visit(node.value, node.key.name);
      case "LabeledStatement": return visit(node.body);
      case "BreakStatement": case "ContinueStatement": return;
    }
    for (const key in node) if (typeof node[key] === "object" && key !== "type") visit(node[key]);
  }
  const tree = parseAst(source);
  for (const node of tree.body.map((one) => one.declaration ?? one)) {
    if (node.id) mean(node.id.name, node);
    for (const one of node.type === "VariableDeclaration" ? node.declarations : []) names(one.id, (name) => mean(name, one));
  }
  visit(tree);
  return facts;
}

// The text of a function with its own names numbered, so that a copy with other
// names is the same. Names from outside stay as they are.
// What those stand for is added: two files can each have an `n` of their own.
function shape({ node }, source, means) {
  const own = new Set(), numbers = new Map();
  (function collect(part) {
    if (!part || typeof part !== "object") return;
    if (part.type === "VariableDeclarator") names(part.id, (one) => own.add(one));
    if (/Function/.test(part.type)) { part.params.forEach((one) => names(one, (each) => own.add(each))); if (part !== node && part.id) own.add(part.id.name); }
    for (const key in part) if (typeof part[key] === "object") collect(part[key]);
  })(node);
  const text = source.slice(node.params[0]?.start ?? node.body.start, node.end);
  const outside = new Set();
  const same = text.replace(/\/\*[\s\S]*?\*\/|(^|\s)\/\/.*$/gm, "")
    .replace(/(?<![.\w$])[A-Za-z_$][\w$]*/g, (word) => {
      if (own.has(word)) return numbers.get(word) ?? numbers.set(word, "$" + numbers.size).get(word);
      if (means.has(word)) outside.add(means.get(word));
      return word;
    }).replace(/[\s,;()]+/g, "");
  return { same, key: [same, ...outside].join("\n") };
}

// -> [{ kind, file, name, line }], the same on every run.
export function findings(root = ".") {
  const files = gitFiles(root), present = new Set(files), found = [];
  const texts = new Map(files.filter((file) => !/^public\/|package-lock|words-table|^\.words|fingerprints\//.test(file) && /\.(m?js|cjs|json|jsonc|html|css|md|sh|py)$/.test(file))
    .map((file) => [file, readFileSync(join(root, file), "utf8")]));
  const code = new Map();
  for (const [file, source] of texts) if (isCode(file)) code.set(file, read(file, source));
  const report = (kind, file, name, start, more = "") =>
    found.push({ kind, file, name, more, line: start === undefined ? undefined : texts.get(file).slice(0, start).split("\n").length });
  const wordsIn = new Map([...texts].map(([file, text]) => [file, new Set(words(text))]));
  // Which tools name a file in a string. Some of them change its text on the way.
  const quoted = new Map();
  for (const [file, { strings }] of code)
    for (const name of new Set(strings.flatMap((text) => text.match(/[\w.-]+\.m?js\b/g) ?? []))) (quoted.get(name) ?? quoted.set(name, []).get(name)).push(file);

  // Who loads whom.
  const users = new Map();
  for (const [file, { imports }] of code) for (const { target, name } of imports) if (target) {
    const list = users.get(target) ?? users.set(target, []).get(target);
    list.push({ file, name });
  }
  const prose = [...texts].filter(([file]) => !isTest(file) && !/^tasks\//.test(file));
  const commands = new Set();
  for (const [, text] of prose) for (const [, file] of text.matchAll(/\bnode (?:--?[\w-]+(?:=\S+)? )*([\w./-]+\.m?js)/g)) commands.add(file.replace(/^\.\//, ""));
  const loaded = new Set(), open = (file) => {
    if (loaded.has(file) || !code.has(file)) return;
    loaded.add(file);
    for (const { target } of code.get(file).imports) if (target) open(target);
  };
  // A file can also be loaded by its path in a string: import("/gpu/start.js"), spawn("x.js").
  const inText = new Set(prose.filter(([file]) => !file.endsWith(".md")).flatMap(([file, text]) =>
    [...text.matchAll(/["'`/ ]([\w./-]+\.m?js)\b/g)].flatMap(([, name]) => { const clean = name.replace(/^(\.?\/)+/, ""); return [clean, join(dirname(file), clean)].filter((one) => one !== file); })));
  // A script needs only a name somewhere, helper("hidden-probe") is one.
  const strings = new Set([...code].flatMap(([file, facts]) => isTest(file) ? [] : facts.strings)), documents = prose.filter(([file]) => file.endsWith(".md")).map(([, text]) => text).join("\n");
  const named = (file) => isTool(file) && (documents.includes(basename(file)) || strings.has(basename(file).replace(/\.m?js$/, "")));
  for (const file of code.keys()) if (!isTest(file) && (entries.includes(file) || commands.has(file) || inText.has(file) || named(file))) open(file);
  for (const file of code.keys()) if (!isTest(file) && !loaded.has(file)) report("module", file, "");

  // A task that writes about a switch or a global does not use it.
  const speaking = [...texts].filter(([file]) => !/^(tasks|audits|history)[/]/.test(file));
  for (const [file, facts] of code) {
    // Names nobody imports.
    const from = users.get(file) ?? [];
    const reads = (name) => [...from.filter((user) => user.name === name || (["*", "later"].includes(user.name) && wordsIn.get(user.file).has(name))).map((user) => user.file),
      ...(quoted.get(basename(file)) ?? []).filter((user) => user !== file && wordsIn.get(user).has(name))];
    // What import() brings is handed on, main.js takes the crowd out of a promise of
    // street-crowd.js. So any file that says the name may be its user.
    const later = from.some((user) => user.name === "later" && !isTest(user.file));
    const handedOn = (name) => later && [...code].some(([other, { members }]) => other !== file && !isTest(other) && members.has(name));
    if (!isTest(file)) for (const [name, start] of facts.exports) {
      const by = reads(name), inside = facts.used.has(facts.passed?.get(name) ?? name);
      if (by.some((user) => !isTest(user)) || handedOn(name)) continue;
      if (/\.config\.js$/.test(file) && name === "default") continue;
      if (!by.length) report("export", file, name, start);
      else if (!inside) report("tested", file, name, start);
    }
    // Names nobody reads in their own file.
    const handed = new Set([...facts.passed?.values() ?? []]);
    for (const [name, start] of facts.declared)
      if (!facts.used.has(name) && !facts.exports.has(name) && !handed.has(name) && !/^_/.test(name)) report("unused", file, name, start);
    // Switches in the address.
    if (!isTest(file) && !isTool(file) && loaded.has(file)) for (const [name, start] of facts.asked) {
      const link = RegExp(`[?&]${name}\\b|[({,]\\s*"?${name}"?\\s*[:,}]|(set|append|has|get)\\("${name}"`);
      if (!speaking.some(([other, text]) => other !== file && link.test(text)) && !RegExp(`[?&]${name}\\b`).test(texts.get(file))) report("switch", file, name, start);
    }
  }

  // Globals of our own begin with __ or HSL_.
  const globals = new Map(), ours = (name) => /^(__[A-Za-z]|HSL_)/.test(name);
  for (const [file, facts] of code) for (const [side, map] of [["set", facts.set], ["got", facts.got]])
    for (const [name, start] of map) if (ours(name)) (globals.get(name) ?? globals.set(name, { set: [], got: [] }).get(name))[side].push([file, start]);
  for (const [name, { set, got }] of globals) {
    const times = speaking.reduce((sum, [, text]) => sum + text.split(name).length - 1, 0);
    if (times === 1) report("global", (set[0] ?? got[0])[0], name, (set[0] ?? got[0])[1]);
  }

  // Shaders are put together from many files, so a name counts as read when any shader has it.
  const three = new Set(["three.module.js", "three.core.js"].map((name) => join(root, "node_modules/three/build", name)).filter(existsSync).flatMap((path) => words(readFileSync(path, "utf8"))));
  const shader = new Map(), declared = [], keys = [], defined = [], asks = [];
  for (const [file, { strings, keys: own, members, used }] of code) {
    if (isTest(file)) continue;
    for (const text of strings) for (const word of words(text)) shader.set(word, (shader.get(word) ?? 0) + 1);
    for (const text of strings) {
      if (/^tools\//.test(file)) continue;
      for (const [, name] of text.matchAll(/\buniform\s+(?:(?:lowp|mediump|highp)\s+)?\w+\s+(\w+)\s*(?:\[[^\]]*\])?\s*;/g)) declared.push([file, name]);
      for (const [, name] of text.matchAll(/^\s*#define\s+(\w+)/gm)) defined.push([file, name]);
      for (const [, name] of text.matchAll(/^\s*#ifn?def\s+(\w+)/gm)) asks.push([file, name]);
      for (const [, line] of text.matchAll(/^\s*#(?:el)?if\s+(.*)$/gm)) for (const [, name] of line.matchAll(/defined\s*\(?\s*(\w+)/g)) asks.push([file, name]);
    }
    for (const [name, start] of own) keys.push([file, name, start]);
    for (const name of [...members, ...used]) (shader.names ??= new Set()).add(name);
  }
  const times = (list) => list.reduce((map, [, name]) => map.set(name, (map.get(name) ?? 0) + 1), new Map());
  const declarations = times(declared), definitions = times(defined), questions = times(asks), once = new Set();
  const first = (kind, file, name, start) => { if (!once.has(kind + name)) { once.add(kind + name); report(kind, file, name, start); } };
  for (const [file, name] of declared) if (shader.get(name) === declarations.get(name)) first("uniform", file, name);
  for (const [file, name, start] of keys) if (/uniform|ShaderMaterial/i.test(texts.get(file)) && !/^tools\//.test(file) && !shader.has(name) && !three.has(name)) {
    const twice = [...code.values()].filter(({ members }) => members.has(name)).length;
    if (twice === 1 && texts.get(file).split(name).length === 2) first("uniform", file, name, start);
  }
  for (const [file, name] of defined) if (shader.get(name) === definitions.get(name) && !three.has(name)) first("define", file, name);
  for (const [file, name] of asks) if (!definitions.has(name) && !three.has(name) && !shader.names.has(name) && shader.get(name) === questions.get(name)) first("define", file, name);

  // Style sheets.
  for (const [file, text] of texts) if (file.endsWith(".css")) {
    const seen = new Set();
    for (const [, name] of text.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\{[^{}]*\}/g, "{}").matchAll(/[.#](-?[a-zA-Z_][\w-]*)/g)) {
      if (seen.has(name)) continue;
      seen.add(name);
      const whole = RegExp(`(^|[^\\w-])${name}($|[^\\w-])`);
      if (![...texts].some(([other, body]) => /\.(m?js|html)$/.test(other) && !isTest(other) && !isTool(other) && whole.test(body))) report("style", file, name, text.search(RegExp(`[.#]${name}(?![\\w-])`)));
    }
  }

  // Commands, elements and documents that point to nothing.
  const { scripts = {} } = JSON.parse(texts.get("package.json") ?? "{}");
  for (const [name, command] of Object.entries(scripts)) {
    for (const [, file] of command.matchAll(/(?:^|\s)([\w./-]+\.(?:m?js|py|sh))(?=\s|$)/g)) if (!present.has(file)) report("script", "package.json", `${name}: ${file}`);
    for (const [, other] of command.matchAll(/npm run ([\w:-]+)/g)) if (!scripts[other]) report("script", "package.json", `${name}: ${other}`);
  }
  const app = [...texts].filter(([file]) => /\.(m?js|html)$/.test(file) && !isTest(file) && !isTool(file)).map(([, text]) => text).join("\n");
  const idea = (name) => RegExp(`(^|[^\\w-])${name}($|[^\\w-])`).test(app);
  for (const [file, { strings }] of code) if (isTool(file) && !isTest(file)) {
    const own = texts.get(file), seen = new Set();
    for (const text of strings) for (const [, name] of text.matchAll(/^#([a-z][\w-]*)(?=$|[ .:[>])/g)) {
      if (seen.has(name) || /^[0-9a-f]{3,8}$/.test(name)) continue;
      seen.add(name);
      if (!idea(name) && !RegExp(`id=["']?${name}\\b|\\.id = ["']${name}`).test(own)) report("selector", file, "#" + name, own.indexOf("#" + name));
    }
  }
  const known = new Set(files.map((file) => basename(file)));
  for (const [file, text] of texts) if (file.endsWith(".md") && !/^(audits|history)\//.test(file)) {
    const gone = new Set(), here = dirname(file);
    // A line that says itself that something is gone is no mistake.
    const honest = (start) => /\b(gone|removed|deleted|dropped|former)\b/i.test(text.slice(text.lastIndexOf("\n", start) + 1, (text.indexOf("\n", start) + 1 || text.length + 1) - 1));
    const miss = (name, start) => { if (!gone.has(name) && !honest(start)) { gone.add(name); report("document", file, name, start); } };
    // Tasks also name what is planned and what was thrown away, so only their commands count.
    if (!file.startsWith("tasks/")) for (const { 0: all, 1: name, index } of text.matchAll(/`(\w[\w./-]*\.(?:m?js|py|sh|css|html))`/g))
      if (all && !(name.includes("/") ? present.has(name) || present.has(join(here, name)) || present.has("public/" + name) : known.has(name))) miss(name, index);
    if (!file.startsWith("tasks/")) for (const { 1: name, index } of text.matchAll(/\b(?:node|python3?|uv run) (?:--?[\w-]+ )*((?!\/)[\w./-]+\.(?:m?js|py))/g))
      if (!present.has(name) && !present.has(join(here, name))) miss(name, index);
    for (const { 1: name, index } of text.matchAll(/npm run ([a-z][\w-]*(?::[\w-]+)*)/g)) if (!scripts[name]) miss("npm run " + name, index);
  }

  // The same function in two files.
  const shapes = new Map();
  for (const [file, { functions }] of code) if (!isTest(file)) for (const one of functions) {
    if (one.node.end - one.node.start < longest) continue;
    const { same, key } = shape(one, texts.get(file), code.get(file).means);
    if (same.length >= longest) (shapes.get(key) ?? shapes.set(key, []).get(key)).push({ file, ...one });
  }
  for (const list of shapes.values()) {
    const where = [...new Set(list.map(({ file }) => file))];
    // One case for each copy, so that a copy less is a case less.
    if (where.length > 1) for (const { file, node, name = "function" } of list) report("double", file, name, node.start, "also in " + where.filter((other) => other !== file).join(", "));
  }

  for (const file of files) if (!file.includes("/") && !file.startsWith(".")) report("root", file, "");
  const line = (one) => `${one.kind} ${one.file} ${one.name}`.trim();
  for (const one of found) one.id = line(one);
  return found.filter(({ id }) => !allowed[id]).sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
}

const head = "// Clutter that was there when tools/clean-check.js began, on 26 December 2026, open branches included. Only --lower changes this list, and only downwards.\n";
export const readKnown = (path) => new Set(existsSync(path) ? readFileSync(path, "utf8").split("\n").filter((line) => line && !line.startsWith("//")) : []);

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const list = join(dirname(fileURLToPath(import.meta.url)), "clean-known.txt"), known = readKnown(list);
  const all = findings(), now = new Set(all.map(({ id }) => id)), fresh = all.filter(({ id }) => !known.has(id));
  const show = process.argv.find((word) => word.startsWith("--all"));
  const print = (cases) => {
    for (const [kind, text] of Object.entries(advice)) {
      const some = cases.filter((one) => one.kind === kind);
      if (some.length) console.log(`\n${kind}: ${text}`);
      for (const { file, line, name, more } of some) console.log(`  ${file}${line ? ":" + line : ""} ${name} ${more}`.trimEnd());
    }
  };
  if (show) print(all.filter(({ kind }) => show === "--all" || show === "--all=" + kind));
  const count = (cases, kind) => cases.filter((id) => id.startsWith(kind + " ")).length;
  console.table(Object.fromEntries(Object.keys(advice).map((kind) => [kind, { "in the list": count([...known], kind), now: count([...now], kind), new: fresh.filter((one) => one.kind === kind).length }])));
  if (process.argv.includes("--lower")) {
    const kept = [...known].filter((id) => now.has(id));
    writeFileSync(list, head + kept.join("\n") + "\n");
    console.log(`The list went from ${known.size} to ${kept.length} cases.`);
  }
  if (fresh.length) {
    console.log("\nNEW CLUTTER. Please repair it, the list of known cases does not grow. A false alarm belongs into `allowed` in tools/clean-check.js, with its reason.");
    print(fresh);
    process.exit(1);
  }
}
