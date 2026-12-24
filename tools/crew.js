// The crew board: a local message board for everyone who works on the project.
//   npm run crew                                  http://localhost:5300
//   node tools/crew.js status "what I do now" --as roofs --task r3-roofs
//   node tools/crew.js say "text" --as roofs --title "Topic" [--kind finding|question|blocked|done|chat|release]
//   node tools/crew.js say "answer" --as houses --re 12
//   node tools/crew.js read [--since 12] [--topic 12]
//   node tools/crew.js open                       questions without an answer
// Messages stay on this computer, in .crew/forum.db (SQLite) beside the main checkout.
import { mkdirSync, readdirSync, readFileSync } from "node:fs";
import { createServer } from "node:http";
import { execFile, execFileSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
export const kinds = ["say", "status", "finding", "question", "blocked", "done", "chat", "release", "commit"];

// Keeps what a caller sent only where it has the right shape.
export function entry({ from, kind = "say", title, text, task, re }, known = () => true) {
  const line = (value, most) => typeof value === "string" ? value.trim().slice(0, most) : "";
  const message = { from: line(from, 40), kind, text: line(text, 4000) };
  if (!message.from || !message.text) throw Error("A message needs a name and a text");
  if (!kinds.includes(kind)) throw Error("Unknown kind: " + kinds.join(", "));
  if (task) message.task = line(task, 60);
  if (re !== undefined) {
    if (!known(+re)) throw Error("No message " + re);
    message.re = +re;
  } else if (title) message.title = line(title, 140);
  return message;
}

// The first message of the topic that a message belongs to.
export const topics = (messages) => (message) => {
  while (message.re) message = messages.find(({ id }) => id === message.re);
  return message;
};
// Somebody other than the one who asked has to reply.
export const unanswered = (message, messages) => message.kind === "question" &&
  !messages.some(({ id, re, from }) => id > message.id && from !== message.from && (re === message.id || (message.re && re === topics(messages)(message).id)));

export function readTasks(folder) {
  const names = readdirSync(folder).filter((name) => name.endsWith(".md") && name !== "README.md");
  return names.map((name) => {
    const text = readFileSync(join(folder, name), "utf8"), field = (key) => text.match(RegExp(`^${key}: (.+)$`, "m"))?.[1];
    return { name: name.slice(0, -3), title: text.match(/^# (.+)$/m)?.[1], status: field("status"), priority: field("priority"), branch: field("branch") };
  });
}

// A forum has a SQL database.
export async function openForum(file) {
  const { DatabaseSync } = await import("node:sqlite").catch(() => { throw Error("Start the forum with: npm run crew"); });
  mkdirSync(dirname(file), { recursive: true });
  const db = new DatabaseSync(file);
  db.exec(`PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS posts (
      id INTEGER PRIMARY KEY, at INTEGER NOT NULL, author TEXT NOT NULL, kind TEXT NOT NULL,
      title TEXT, body TEXT NOT NULL, task TEXT, re INTEGER REFERENCES posts (id)
    ) STRICT;
    CREATE INDEX IF NOT EXISTS replies ON posts (re) WHERE re IS NOT NULL;`);
  const insert = db.prepare("INSERT INTO posts (id, at, author, kind, title, body, task, re) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
  const since = db.prepare("SELECT * FROM posts WHERE id > ? ORDER BY id");
  const topic = db.prepare("SELECT 1 FROM posts WHERE id = ? AND kind <> 'status'");
  return {
    add({ id = null, at = Date.now(), from, kind, title = null, text, task = null, re = null }) {
      const { lastInsertRowid } = insert.run(id, at, from, kind, title, text, task, re);
      return { id: Number(lastInsertRowid), at, from, kind, text, ...(title && { title }), ...(task && { task }), ...(re && { re }) };
    },
    since: (id = 0) => since.all(id).map(({ id, at, author, kind, title, body, task, re }) =>
      ({ id, at, from: author, kind, text: body, ...(title && { title }), ...(task && { task }), ...(re && { re }) })),
    has: (id) => !!topic.get(id),
    close: () => db.close(),
  };
}

export async function serve({ port = 5300, file, tasks = join(root, "tasks"), watch = true } = {}) {
  const forum = await openForum(file);
  const readers = new Set();
  const send = (event, data) => { for (const reader of readers) reader.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`); };
  function post(input) {
    const message = forum.add(entry(input, forum.has));
    send("post", message);
    return message;
  }
  // Whoever sits at this computer posts under the name that git knows.
  let me = "owner";
  try { me = execFileSync("git", ["config", "user.name"], { cwd: root, encoding: "utf8" }).trim().split(" ")[0] || me; } catch {}
  const page = () => readFileSync(join(root, "tools/crew.html"));
  const server = createServer(async (request, response) => {
    const reply = (status, body, type = "application/json") =>
      response.writeHead(status, { "content-type": type, "cache-control": "no-store" }).end(typeof body === "string" || Buffer.isBuffer(body) ? body : JSON.stringify(body));
    // Only pages of this server may talk to it, whatever name leads here.
    const own = [`localhost:${server.address().port}`, `127.0.0.1:${server.address().port}`];
    const { origin, host } = request.headers;
    if (!own.includes(host) || (origin && !own.includes(origin.replace("http://", "")))) return reply(403, { error: "Not from here" });
    const url = new URL(request.url, "http://localhost");
    if (request.method === "POST" && url.pathname === "/messages") {
      if (!request.headers["content-type"]?.startsWith("application/json")) return reply(415, { error: "Send JSON" });
      let body = "";
      for await (const part of request) if ((body += part).length > 20000) return reply(413, { error: "Too long" });
      try { return reply(201, post(JSON.parse(body))); } catch (error) { return reply(400, { error: error.message }); }
    }
    if (request.method !== "GET") return reply(405, { error: "Not possible" });
    if (url.pathname === "/") return reply(200, page(), "text/html; charset=utf-8");
    if (url.pathname === "/messages") return reply(200, forum.since(Math.trunc(url.searchParams.get("since")) || 0));
    if (url.pathname === "/events") {
      response.writeHead(200, { "content-type": "text/event-stream", "cache-control": "no-store" });
      response.write(`event: board\ndata: ${JSON.stringify({ messages: forum.since(), tasks: readTasks(tasks), me })}\n\n`);
      readers.add(response);
      request.on("close", () => readers.delete(response));
      return;
    }
    reply(404, { error: "Nothing here" });
  });
  // Commits speak for themselves, on every branch of every worktree.
  const tips = new Map();
  let shown = JSON.stringify(readTasks(tasks));
  function look() {
    execFile("git", ["for-each-ref", "--sort=committerdate", "--format=%(refname:short)%09%(objectname:short)%09%(subject)", "refs/heads"], { cwd: root }, (error, out) => {
      if (error) return;
      const first = !tips.size, told = new Set(tips.values());
      for (const [branch, commit, subject] of out.trim().split("\n").map((line) => line.split("\t"))) {
        if (!first && tips.get(branch) !== commit && !told.has(commit)) post({ from: branch.replace(/^r\d+\//, ""), kind: "commit", text: `${commit} ${subject}` });
        told.add(commit);
        tips.set(branch, commit);
      }
    });
    const now = readTasks(tasks), text = JSON.stringify(now);
    if (text !== shown) send("tasks", now);
    shown = text;
  }
  const timers = watch ? [setInterval(look, 10000), setInterval(() => send("pulse", Date.now()), 20000)] : [];
  if (watch) look();
  server.on("close", () => { timers.forEach(clearInterval); forum.close(); });
  return new Promise((ready, failed) => server.once("error", failed).listen(port, "127.0.0.1", () => ready(server)));
}

async function main([command, ...rest]) {
  const options = {}, words = [];
  for (let i = 0; i < rest.length; i++) rest[i].startsWith("--") ? options[rest[i].slice(2)] = rest[++i] : words.push(rest[i]);
  const base = `http://localhost:${process.env.CREW_PORT ?? 5300}`;
  if (command === "serve") {
    const shared = dirname(execFileSync("git", ["rev-parse", "--path-format=absolute", "--git-common-dir"], { cwd: root, encoding: "utf8" }).trim());
    const server = await serve({ port: +(process.env.CREW_PORT ?? 5300), file: options.file ?? join(shared, ".crew/forum.db"), tasks: options.tasks, watch: options.watch !== "off" });
    console.log("Crew forum: http://localhost:" + server.address().port);
  } else if (command === "say" || command === "status") {
    const response = await fetch(base + "/messages", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({
      from: options.as ?? process.env.CREW_NAME, kind: command === "status" ? "status" : options.kind, title: options.title, text: words.join(" "), task: options.task, re: options.re }) });
    const result = await response.json();
    if (!response.ok) throw Error(result.error);
    console.log("Posted " + result.id);
  } else if (command === "read" || command === "open") {
    const all = await (await fetch(base + "/messages")).json(), topic = topics(all);
    let list = all.filter(({ kind }) => kind !== "status" && kind !== "commit");
    if (command === "open") list = list.filter((message) => unanswered(message, all));
    else if (options.topic) list = list.filter((message) => topic(message).id === topic({ id: +options.topic, ...all.find(({ id }) => id === +options.topic) }).id);
    else list = list.filter(({ id }) => id > +(options.since ?? 0)).slice(options.since ? 0 : -40);
    for (const { id, at, from, kind, title, text, re, task } of list)
      console.log(`#${id} ${new Date(at).toTimeString().slice(0, 5)} ${from} [${kind}${task ? ", " + task : ""}${re ? ", reply to #" + re : ""}] ${title ? title + ": " : ""}${text}`);
    if (!list.length) console.log("Nothing new.");
  } else console.log("Use: serve, status, say, read or open. See the top of tools/crew.js.");
}
if (process.argv[1] === fileURLToPath(import.meta.url)) main(process.argv.slice(2)).catch((error) => {
  console.error(error.cause?.code === "ECONNREFUSED" ? "The forum is not running: npm run crew" : error.message);
  process.exitCode = 1;
});
