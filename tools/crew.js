// The crew board: a local message board for everyone who works on the project.
//   npm run crew                                  http://127.0.0.1:5300
//   npm run crew -- --network on                  also for phones in this network, by a link with a key
//   node tools/crew.js status "what I do now" --as roofs --task r3-roofs
//   node tools/crew.js say "text" --as roofs --title "Topic" [--kind finding|question|blocked|done|chat|release|rule]
//   node tools/crew.js say "answer" --as houses --re 12
//   node tools/crew.js say "text" --re 12 --image before.jpg,after.png --sound tram.m4a
//   node tools/crew.js read [--since 12] [--topic 12]
//   node tools/crew.js open                       questions without an answer
//   node tools/crew.js rules                      what holds for everybody now
//   node tools/crew.js find "tram shadow"         also looks through the archive
//   node tools/crew.js archive 12 15              settled; a reply brings a topic back. Also: pin, reopen
// Messages stay on this computer, in .crew/forum.db (SQLite) beside the main checkout,
// pictures and sounds in .crew/images.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { execFile, execFileSync } from "node:child_process";
import { networkInterfaces, hostname } from "node:os";
import { createHash, randomInt, timingSafeEqual } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
export const kinds = ["say", "status", "finding", "question", "blocked", "done", "chat", "release", "rule", "commit"];
export const marks = ["archived", "pinned"];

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
  // Answers without --re used to become topics of their own that nobody found again.
  else if (kind !== "status" && kind !== "commit") throw Error("Answer a post with --re <number>, or give a new topic a --title");
  return message;
}

// The first message of the topic that a message belongs to.
export const topics = (messages) => (message) => {
  while (message.re) message = messages.find(({ id }) => id === message.re);
  return message;
};
// A topic is archived until somebody writes in it again.
export const archived = (top, last) => top.mark === "archived" && last.id <= top.upto;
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
    CREATE TABLE IF NOT EXISTS marks (
      topic INTEGER PRIMARY KEY REFERENCES posts (id), mark TEXT NOT NULL, upto INTEGER NOT NULL
    ) STRICT;
    CREATE INDEX IF NOT EXISTS replies ON posts (re) WHERE re IS NOT NULL;`);
  const insert = db.prepare("INSERT INTO posts (id, at, author, kind, title, body, task, re) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
  const since = db.prepare("SELECT * FROM posts LEFT JOIN marks ON topic = id WHERE id > ? ORDER BY id");
  const topic = db.prepare("SELECT 1 FROM posts WHERE id = ? AND kind <> 'status'");
  const first = db.prepare("SELECT 1 FROM posts WHERE id = ? AND re IS NULL AND kind NOT IN ('status', 'commit')");
  const newest = db.prepare("SELECT max(id) AS id FROM posts");
  const setMark = db.prepare("INSERT OR REPLACE INTO marks (topic, mark, upto) VALUES (?, ?, ?)"), clearMark = db.prepare("DELETE FROM marks WHERE topic = ?");
  return {
    add({ id = null, at = Date.now(), from, kind, title = null, text, task = null, re = null }) {
      const { lastInsertRowid } = insert.run(id, at, from, kind, title, text, task, re);
      return { id: Number(lastInsertRowid), at, from, kind, text, ...(title && { title }), ...(task && { task }), ...(re && { re }) };
    },
    since: (id = 0) => since.all(id).map(({ id, at, author, kind, title, body, task, re, mark, upto }) =>
      ({ id, at, from: author, kind, text: body, ...(title && { title }), ...(task && { task }), ...(re && { re }), ...(mark && { mark, upto }) })),
    // Nothing is deleted: a mark only says where a topic is shown.
    mark(id, mark) {
      if (!first.get(id)) throw Error("No topic starts with post " + id);
      if (!mark) return clearMark.run(id), { id };
      if (!marks.includes(mark)) throw Error("Unknown mark: " + marks.join(", "));
      const upto = newest.get().id;
      setMark.run(id, mark, upto);
      return { id, mark, upto };
    },
    has: (id) => !!topic.get(id),
    close: () => db.close(),
  };
}

// What a picture or a sound is, by its first bytes and not by what it is called.
const media = { png: "image/png", jpg: "image/jpeg", gif: "image/gif", webp: "image/webp", m4a: "audio/mp4", mp3: "audio/mpeg", wav: "audio/wav", ogg: "audio/ogg", webm: "audio/webm" };
export function mediaType(bytes) {
  const start = Buffer.from(bytes.subarray(0, 12)).toString("latin1");
  return start.startsWith("\x89PNG\r\n") ? "png" : start.startsWith("\xff\xd8\xff") ? "jpg" : /^GIF8[79]a/.test(start) ? "gif" : /^RIFF[^]{4}WEBP/.test(start) ? "webp"
    : /^[^]{4}ftyp/.test(start) ? "m4a" : /^ID3|^\xff[\xf2\xf3\xfa\xfb]/.test(start) ? "mp3" : /^RIFF[^]{4}WAVE/.test(start) ? "wav" : start.startsWith("OggS") ? "ogg" : start.startsWith("\x1a\x45\xdf\xa3") ? "webm" : undefined;
}
export const tagOf = (type) => media[type].startsWith("image/") ? "img" : "sound";
const mostBytes = 12e6;

// Letters and digits that nobody confuses when typing them on a phone.
const newKey = () => Array.from({ length: 10 }, () => "abcdefghjkmnpqrstuvwxyz23456789"[randomInt(31)]).join("");
const addresses = () => Object.values(networkInterfaces()).flat().filter(({ family, internal }) => family === "IPv4" && !internal).map(({ address }) => address);
const same = (a, b) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));

// With a key, other devices of the local network may read and post as well. They
// open the link with the key once and keep it in a cookie.
export async function serve({ port = 5300, file, tasks = join(root, "tasks"), watch = true, key } = {}) {
  const forum = await openForum(file), images = join(dirname(file), "images");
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
    const here = /^(::ffff:)?127\.|^::1$/.test(request.socket.remoteAddress), { origin, host, cookie = "" } = request.headers;
    const own = (here ? ["localhost", "127.0.0.1"] : [...addresses(), hostname().toLowerCase()]).map((name) => `${name}:${server.address().port}`);
    if (!own.includes(host?.toLowerCase()) || (origin && !own.includes(origin.replace("http://", "").toLowerCase()))) return reply(403, { error: "Not from here" });
    const url = new URL(request.url, "http://localhost");
    if (!here) {
      const given = url.searchParams.get("key");
      if (given && same(given, key)) return response.writeHead(303, { location: "/", "set-cookie": `crew=${key}; HttpOnly; SameSite=Strict; Path=/; Max-Age=2592000`, "cache-control": "no-store" }).end();
      if (!same(cookie.match(/(?:^|; )crew=([a-z0-9]+)/)?.[1] ?? "", key)) return reply(403, "Open the forum with the whole link, including its key. It stands at the foot of the forum on the computer.", "text/plain; charset=utf-8");
    }
    if (request.method === "POST" && url.pathname === "/images") {
      if (!request.headers["content-type"]?.match(/^(image|audio|video)\//)) return reply(415, { error: "Send a picture or a sound" });
      const parts = [];
      let size = 0;
      for await (const part of request) {
        if ((size += part.length) > mostBytes) return reply(413, { error: "Pictures and sounds can have 12 MB" });
        parts.push(part);
      }
      const bytes = Buffer.concat(parts), type = mediaType(bytes);
      if (!type) return reply(415, { error: "Pictures are PNG, JPEG, WebP or GIF, sounds M4A, MP3, WAV, OGG or WebM" });
      const name = createHash("sha256").update(bytes).digest("hex").slice(0, 20) + "." + type;
      mkdirSync(images, { recursive: true });
      if (!existsSync(join(images, name))) writeFileSync(join(images, name), bytes);
      return reply(201, { name, tag: tagOf(type) });
    }
    if (request.method === "POST" && ["/messages", "/marks"].includes(url.pathname)) {
      if (!request.headers["content-type"]?.startsWith("application/json")) return reply(415, { error: "Send JSON" });
      let body = "";
      for await (const part of request) if ((body += part).length > 20000) return reply(413, { error: "Too long" });
      try {
        if (url.pathname === "/messages") return reply(201, post(JSON.parse(body)));
        const { id, mark } = JSON.parse(body), done = forum.mark(Math.trunc(id), mark);
        send("mark", done);
        return reply(200, done);
      } catch (error) { return reply(400, { error: error.message }); }
    }
    if (request.method !== "GET") return reply(405, { error: "Not possible" });
    if (url.pathname === "/") return reply(200, page(), "text/html; charset=utf-8");
    if (url.pathname === "/messages") return reply(200, forum.since(Math.trunc(url.searchParams.get("since")) || 0));
    const [, file, type] = url.pathname.match(/^\/images\/([0-9a-f]{20}\.([a-z0-9]{3,4}))$/) ?? [];
    if (file && media[type] && existsSync(join(images, file))) {
      const bytes = readFileSync(join(images, file)), all = { "content-type": media[type], "x-content-type-options": "nosniff", "cache-control": "private, max-age=31536000, immutable", "accept-ranges": "bytes" };
      // Safari plays a sound only from a server that hands it out in parts.
      const [, from, to] = request.headers.range?.match(/^bytes=(\d+)-(\d*)$/) ?? [];
      if (from === undefined) return response.writeHead(200, { ...all, "content-length": bytes.length }).end(bytes);
      // Small parts, so that no player keeps a connection for itself.
      const end = Math.min(to ? +to : Infinity, +from + 5e5 - 1, bytes.length - 1);
      if (+from > end) return response.writeHead(416, { "content-range": "bytes */" + bytes.length }).end();
      return response.writeHead(206, { ...all, "content-length": end - from + 1, "content-range": `bytes ${from}-${end}/${bytes.length}` }).end(bytes.subarray(+from, end + 1));
    }
    if (url.pathname === "/events") {
      response.writeHead(200, { "content-type": "text/event-stream", "cache-control": "no-store" });
      response.write(`event: board\ndata: ${JSON.stringify({ messages: forum.since(), tasks: readTasks(tasks), me, ...(key && here && { phone: addresses().map((address) => `http://${address}:${server.address().port}/?key=${key}`)[0] }) })}\n\n`);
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
  return new Promise((ready, failed) => server.once("error", failed).listen(port, key ? "0.0.0.0" : "127.0.0.1", () => ready(server)));
}

async function main([command, ...rest]) {
  const options = {}, words = [];
  for (let i = 0; i < rest.length; i++) rest[i].startsWith("--") ? options[rest[i].slice(2)] = rest[++i] : words.push(rest[i]);
  const base = `http://127.0.0.1:${process.env.CREW_PORT ?? 5300}`;
  const shared = dirname(execFileSync("git", ["rev-parse", "--path-format=absolute", "--git-common-dir"], { cwd: root, encoding: "utf8" }).trim());
  if (command === "serve") {
    // "--network on" opens it to phones in the same network. The key stays the same.
    const file = options.file ?? join(shared, ".crew/forum.db"), keep = join(dirname(file), "key");
    if (options.network === "on" && !existsSync(keep)) { mkdirSync(dirname(keep), { recursive: true }); writeFileSync(keep, newKey(), { mode: 0o600 }); }
    const key = options.network === "on" ? readFileSync(keep, "utf8").trim() : undefined;
    const server = await serve({ key, port: +(process.env.CREW_PORT ?? 5300), file, tasks: options.tasks, watch: options.watch !== "off" });
    console.log("Crew forum: http://127.0.0.1:" + server.address().port + (key ? " (link for phones at the foot of the page)" : ""));
  } else if (command === "say" || command === "status") {
    for (const path of [options.image, options.sound].flatMap((list) => list?.split(",") ?? [])) {
      const bytes = readFileSync(path), type = mediaType(bytes);
      if (!type) throw Error(path + " is no picture or sound that a browser knows");
      const response = await fetch(base + "/images", { method: "POST", headers: { "content-type": media[type] }, body: bytes }), result = await response.json();
      if (!response.ok) throw Error(result.error);
      words.push(`\n[${result.tag}]${result.name}[/${result.tag}]`);
    }
    const response = await fetch(base + "/messages", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({
      from: options.as ?? process.env.CREW_NAME, kind: command === "status" ? "status" : options.kind, title: options.title, text: words.join(" "), task: options.task, re: options.re }) });
    const result = await response.json();
    if (!response.ok) throw Error(result.error);
    console.log("Posted " + result.id);
  } else if (["archive", "pin", "reopen"].includes(command)) {
    const mark = { archive: "archived", pin: "pinned" }[command];
    for (const id of words) {
      const response = await fetch(base + "/marks", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id: +id, mark }) });
      if (!response.ok) throw Error((await response.json()).error);
    }
    console.log(`${words.length} topics: ${mark ?? "open again"}`);
  } else if (["read", "open", "rules", "find"].includes(command)) {
    const all = await (await fetch(base + "/messages")).json(), topic = topics(all);
    let list = all.filter(({ kind }) => kind !== "status" && kind !== "commit");
    const last = new Map(list.map((message) => [topic(message).id, message])), put = (message) => archived(topic(message), last.get(topic(message).id));
    const wanted = words.join(" ").toLowerCase();
    if (command === "rules") list = list.filter((message) => topic(message).kind === "rule" && !put(message));
    else if (command === "find") list = list.filter(({ title = "", text }) => wanted && (title + " " + text).toLowerCase().includes(wanted));
    else if (command === "open") list = list.filter((message) => unanswered(message, all) && !put(message));
    else if (options.topic) list = list.filter((message) => topic(message).id === topic({ id: +options.topic, ...all.find(({ id }) => id === +options.topic) }).id);
    else list = list.filter(({ id }) => id > +(options.since ?? 0)).slice(options.since ? 0 : -40);
    for (const { id, at, from, kind, title, text, re, task } of list)
      console.log(`#${id} ${new Date(at).toTimeString().slice(0, 5)} ${from} [${kind}${task ? ", " + task : ""}${re ? ", reply to #" + re : ""}] ${title ? title + ": " : ""}${text.replace(/\[(img|sound)\]([0-9a-f]+\.\w+)\[\/\1\]/g, (_, tag, name) => `[${tag === "img" ? "picture" : tag} ${join(shared, ".crew/images", name)}]`)}`);
    if (!list.length) console.log("Nothing new.");
  } else console.log("Use: serve, status, say, read, open, rules, find, archive, pin or reopen. See the top of tools/crew.js.");
}
if (process.argv[1] === fileURLToPath(import.meta.url)) main(process.argv.slice(2)).catch((error) => {
  console.error(error.cause?.code === "ECONNREFUSED" ? "The forum is not running: npm run crew" : error.message);
  process.exitCode = 1;
});
