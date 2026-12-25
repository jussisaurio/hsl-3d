import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { networkInterfaces, tmpdir } from "node:os";
import { join } from "node:path";
import { request } from "node:http";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { archived, entry, topics, unanswered } from "../tools/crew.js";

test("a question is open until somebody else replies in its topic", () => {
  const all = [{ id: 1, from: "a", kind: "say" }, { id: 2, from: "b", kind: "question", re: 1 }, { id: 3, from: "b", kind: "say", re: 1 }];
  assert(unanswered(all[1], all));
  all.push({ id: 4, from: "c", kind: "say", re: 1 });
  assert(!unanswered(all[1], all));
  assert.equal(topics(all)(all[1]).id, 1);
});

test("a new topic has a title, a status needs none", () => {
  assert.throws(() => entry({ from: "a", text: "b" }), /--re/);
  assert.equal(entry({ from: "a", text: "b", kind: "status" }).text, "b");
});

const tool = fileURLToPath(new URL("../tools/crew.js", import.meta.url));

// Older versions of Node need a flag for SQL, so the forum runs as its own process.
async function start(file, ...more) {
  const child = spawn(process.execPath, ["--experimental-sqlite", tool, "serve", "--file", file, "--watch", "off", ...more], { env: { ...process.env, CREW_PORT: "0" } });
  let said = "";
  child.stderr.on("data", (part) => { said += part; });
  const base = await new Promise((ready, failed) => {
    child.stdout.on("data", (part) => ready(String(part).match(/http:\S+/)[0]));
    child.on("exit", () => failed(Error(said)));
  });
  return { base, stop: () => new Promise((done) => { child.on("exit", done); child.kill(); }) };
}

test("the forum keeps posts, threads and strangers apart", async () => {
  const folder = mkdtempSync(join(tmpdir(), "crew-")), file = join(folder, "forum.db");
  let server = await start(file);
  const post = (body, headers = {}) => fetch(server.base + "/messages", { method: "POST", headers: { "content-type": "application/json", ...headers }, body: JSON.stringify(body) });
  try {
    assert.equal((await post({ from: "roofs", title: "Roofs", text: "Copper'); DROP TABLE posts;--", kind: "question" })).status, 201);
    assert.equal((await post({ from: "houses", text: "Copper", re: 1 })).status, 201);
    assert.equal((await post({ from: "houses", text: "Lost", re: 99 })).status, 400);
    assert.equal((await post({ from: "", text: "Who?" })).status, 400);
    assert.equal((await post({ from: "houses", text: "An answer without --re" })).status, 400);
    const mark = async (id, mark) => (await fetch(server.base + "/marks", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id, mark }) })).status;
    assert.deepEqual([await mark(1, "archived"), await mark(2, "archived"), await mark(1, "lost")], [200, 400, 400], "only a topic can be archived");
    assert.equal((await post({ from: "web", text: "Hello" }, { origin: "https://example.com" })).status, 403);
    assert.equal((await post({ from: "web", text: "Hello" }, { "content-type": "text/plain" })).status, 415);
    const status = await new Promise((done) => request(server.base + "/messages", { headers: { host: "example.com" } }, (r) => { r.resume(); done(r.statusCode); }).end());
    assert.equal(status, 403, "another name for this address");
    await server.stop();
    server = await start(file);
    const kept = await (await fetch(server.base + "/messages")).json();
    assert.deepEqual(kept.map(({ id, from, title, re }) => [id, from, title, re]), [[1, "roofs", "Roofs", undefined], [2, "houses", undefined, 1]]);
    assert(archived(kept[0], kept[1]), "an archived topic stays archived");
    assert(!archived(kept[0], { id: 3 }), "until somebody writes in it");
    assert.equal(kept[0].text, "Copper'); DROP TABLE posts;--");
    assert.equal((await (await fetch(server.base + "/messages?since=1")).json()).length, 1);
    assert.match(await (await fetch(server.base)).text(), /HSL 3D Crew Forum/);
  } finally {
    await server.stop();
    rmSync(folder, { recursive: true });
  }
});

test("a picture is kept by what it holds, and nothing else is taken for one", async () => {
  const folder = mkdtempSync(join(tmpdir(), "crew-")), server = await start(join(folder, "forum.db"));
  const send = (body, type = "image/png", headers = {}) => fetch(server.base + "/images", { method: "POST", headers: { "content-type": type, ...headers }, body });
  const png = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64");
  try {
    const sent = await send(png), { name } = await sent.json();
    assert.equal(sent.status, 201);
    assert.match(name, /^[0-9a-f]{20}\.png$/);
    assert.equal((await (await send(png, "image/jpeg")).json()).name, name, "the same picture is kept once");
    const back = await fetch(`${server.base}/images/${name}`);
    assert.equal(back.headers.get("content-type"), "image/png");
    assert.deepEqual(Buffer.from(await back.arrayBuffer()), png);
    assert.equal((await send("<svg onload='alert(1)'/>", "image/svg+xml")).status, 415);
    assert.equal((await send(png, "text/plain")).status, 415);
    assert.equal((await send(png, "image/png", { origin: "https://example.com" })).status, 403);
    assert.equal((await send(Buffer.concat([png, Buffer.alloc(12e6)]))).status, 413);
    const wave = Buffer.concat([Buffer.from("RIFF\x24\0\0\0WAVEfmt "), Buffer.alloc(100, 7)]), sound = await (await send(wave, "audio/wav")).json();
    assert.equal(sound.tag, "sound");
    const part = await fetch(`${server.base}/images/${sound.name}`, { headers: { range: "bytes=4-9" } });
    assert.deepEqual([part.status, part.headers.get("content-range"), part.headers.get("content-type")], [206, `bytes 4-9/${wave.length}`, "audio/wav"]);
    assert.deepEqual(Buffer.from(await part.arrayBuffer()), wave.subarray(4, 10));
    assert.equal((await fetch(`${server.base}/images/${sound.name}`, { headers: { range: "bytes=900-" } })).status, 416);
    for (const path of ["/images/forum.db", "/images/..%2fforum.db", "/images/" + "0".repeat(20) + ".png"]) assert.equal((await fetch(server.base + path)).status, 404, path);
  } finally { await server.stop(); rmSync(folder, { recursive: true }); }
});

const address = Object.values(networkInterfaces()).flat().find(({ family, internal }) => family === "IPv4" && !internal)?.address;
test("a phone in the network needs the key", { skip: !address }, async () => {
  const folder = mkdtempSync(join(tmpdir(), "crew-")), file = join(folder, "forum.db");
  let server = await start(file);
  const outside = (path = "/", headers = {}) => fetch(server.base.replace("127.0.0.1", address) + path, { headers, redirect: "manual" });
  try {
    await assert.rejects(outside());
    await server.stop();
    server = await start(file, "--network", "on");
    const board = await fetch(server.base + "/events"), reader = board.body.getReader();
    const { phone } = JSON.parse(new TextDecoder().decode((await reader.read()).value).match(/data: (.+)/)[1]);
    await reader.cancel();
    const key = new URL(phone).searchParams.get("key");
    assert.match(key, /^[a-z0-9]{10}$/);
    for (const path of ["/", "/messages", "/events", "/?key=wrong", "/?key=" + "a".repeat(10)]) assert.equal((await outside(path)).status, 403, path);
    const welcome = await outside("/?key=" + key);
    assert.equal(welcome.status, 303);
    const cookie = welcome.headers.get("set-cookie");
    assert.match(cookie, /HttpOnly; SameSite=Strict/);
    assert.equal((await outside("/messages", { cookie: cookie.split(";")[0] })).status, 200);
    const seen = await outside("/events", { cookie: cookie.split(";")[0] }), part = seen.body.getReader();
    assert(!new TextDecoder().decode((await part.read()).value).includes(key), "the key is shown only on the computer itself");
    await part.cancel();
  } finally { await server.stop(); rmSync(folder, { recursive: true }); }
});
