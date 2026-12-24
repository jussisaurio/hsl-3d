// Offline. What the bakes found out about the bundled tiles, one file for each
// topic in props/ with one line for each tile. Two branches that bake different
// topics never meet in a file. The builds join the topics of a tile into what
// the tile worker reads, so a new topic is a new file and nothing else.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { bundledKeys } from "./domain/map-source.js";

const folder = new URL("./props/", import.meta.url), file = (topic) => new URL(topic + ".json", folder);
// The oldest topics keep their places. Packed tiles are named after their bytes,
// so another order would make every visitor load every tile again.
const first = ["grove", "lamps", "finishes", "yards", "ridges", "roofs", "kinds"];
const place = (topic) => (first.indexOf(topic) + 1 || first.length + 1) + topic;
export const topics = () => readdirSync(folder).filter((name) => name.endsWith(".json")).map((name) => name.slice(0, -5))
  .sort((a, b) => place(a) < place(b) ? -1 : 1);
// { tile: value } of one topic. A tile without a value has no line.
export const readTopic = (topic) => JSON.parse(readFileSync(file(topic)));

export function saveTopic(topic, values) {
  if (!/^[a-z]+$/.test(topic)) throw Error("Name of a topic " + topic);
  const known = new Set(bundledKeys()), lines = [];
  for (const key of Object.keys(values).sort()) {
    if (!known.has(key)) throw Error("Not a bundled tile " + key);
    if (values[key] !== undefined) lines.push(JSON.stringify(key) + ":" + JSON.stringify(values[key]));
  }
  writeFileSync(file(topic), "{\n" + lines.join(",\n") + "\n}\n");
}

export function tileProps(key, from = Object.fromEntries(topics().map((topic) => [topic, readTopic(topic)]))) {
  const props = {};
  for (const topic of Object.keys(from)) if (from[topic][key] !== undefined) props[topic] = structuredClone(from[topic][key]);
  return props;
}

// Serves and builds /props/<tile>.json for the page without Pages packing.
export function joinedProps() {
  return {
    name: "tile-props",
    generateBundle() {
      const all = Object.fromEntries(topics().map((topic) => [topic, readTopic(topic)]));
      for (const key of bundledKeys()) this.emitFile({ type: "asset", fileName: "props/" + key + ".json", source: JSON.stringify(tileProps(key, all)) });
    },
    configureServer(server) {
      server.middlewares.use("/props/", (req, res, next) => {
        const key = /^\/(\d+-\d+)\.json$/.exec(req.url.split("?")[0])?.[1];
        if (req.method !== "GET" || !bundledKeys().includes(key)) return next();
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify(tileProps(key)));
      });
    },
  };
}
