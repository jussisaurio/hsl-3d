import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { bundledKeys } from "../domain/map-source.js";
import { joinedProps, readTopic, tileProps, topics } from "../tile-props.js";

test("every topic is a file of its own, with one line for each tile", () => {
  const known = new Set(bundledKeys());
  assert(topics().length >= 7);
  for (const topic of topics()) {
    const lines = readFileSync("props/" + topic + ".json", "utf8").split("\n"), keys = Object.keys(readTopic(topic));
    assert.deepEqual(lines.slice(1, -2).map((line) => line.slice(1, line.indexOf('"', 1))), keys, topic);
    assert.deepEqual(keys, keys.toSorted(), topic);
    assert(keys.every((key) => known.has(key)), topic);
  }
  assert(!existsSync("public/props"), "a second copy that every bake would have to keep in step");
});
test("the page gets the topics of a tile in one answer", () => {
  const files = new Map(), plugin = joinedProps();
  plugin.generateBundle.call({ emitFile: ({ fileName, source }) => files.set(fileName, source) });
  assert.equal(files.size, bundledKeys().length);
  for (const key of bundledKeys()) {
    const props = JSON.parse(files.get("props/" + key + ".json"));
    assert.deepEqual(props, tileProps(key));
    for (const topic of topics()) assert.deepEqual(props[topic], readTopic(topic)[key]);
  }
  let run, body;
  plugin.configureServer({ middlewares: { use: (path, handle) => { assert.equal(path, "/props/"); run = handle; } } });
  const ask = (url) => { let passed = false; body = undefined; run({ url, method: "GET" }, { setHeader() {}, end: (text) => { body = text; } }, () => { passed = true; }); return passed; };
  assert(!ask("/9327-4742.json?t=1"));
  assert.equal(body, files.get("props/9327-4742.json"));
  assert(ask("/1-1.json") && ask("/../finishes.json"));
});
