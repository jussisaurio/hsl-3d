import "./tools/in-turn.js";
import { deepStrictEqual } from "node:assert";
import { writeFileSync } from "node:fs";
import {
  artworkInputs,
  artworkOutputs,
  artworkRecord,
} from "./tools/route-artwork.js";

const inputs = artworkInputs();
await import("./bake-boards.js");
await import("./bake-stop-map.js");
await import("./bake-pulse.js");
deepStrictEqual(artworkInputs(), inputs, "Map data changed during bake");
writeFileSync(
  artworkRecord,
  JSON.stringify({ inputs, outputs: artworkOutputs() }, null, 2) + "\n",
);
