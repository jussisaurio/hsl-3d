import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";

// A card skips the ground behind a wall only when it knows that the wall has no
// holes. A shader that says `discard` anywhere might have some, so all that it covers
// is shaded twice. On WebGPU that cost a fifth to a quarter of the main pass before the
// walls and streets went without. Cut the shape into the mesh instead, end it at the
// corners in the vertex shader, or give what has holes a material of its own.
// How often each file says it, and why it may.
const blended = "is blended, and hides nothing anyway", covers = "covers part of a sample, for which the card has to look anyway";
const allowed = {
  "ais-wash.js": [1, blended],
  "car-paint.js": [2, "cars come and go in a pattern of dots; the second is a blended shadow"],
  "catenary.js": [1, blended],
  "christmas.js": [3, blended + ", or " + covers],
  "crowd-paint.js": [1, covers],
  "crowns-afar.js": [2, covers],
  "cycles.js": [1, "cycles come and go in a pattern of dots"],
  "doorway.js": [1, blended],
  "interior-finish.js": [3, "luggage racks, the driver's own arms and desk, inside one vehicle"],
  "market-front.js": [1, blended],
  "market.js": [1, blended],
  "meadow.js": [2, covers],
  "metro-cabin.js": [1, "names a line of vehicles.js to take it out"],
  "presentation/street-surface.js": [4, "kerbs, marks and rails, in a material without the streets"],
  "reflected-bank.js": [3, "crowns and the shore, only in the picture on the water"],
  "rider-finish.js": [1, "the tips of hair, inside one vehicle"],
  "roofs.js": [1, "ladders and railings; " + covers],
  "rooms.js": [1, blended],
  "vegetation.js": [2, covers],
  "vehicles.js": [7, "wheel housings and rear windows of trams, buses and trains"],
  "wall-props.js": [1, blended],
};

test("no other shader has holes, and none has more", () => {
  const root = new URL("../", import.meta.url), found = {};
  for (const folder of ["", "application/", "domain/", "infrastructure/", "presentation/"])
    for (const name of readdirSync(new URL(folder, root))) {
      if (!name.endsWith(".js")) continue;
      const count = readFileSync(new URL(folder + name, root), "utf8").replace(/^\s*\/\/.*$/gm, "").match(/(?<![.\w])discard\s*;/g)?.length;
      if (count) found[folder + name] = count;
    }
  assert.deepEqual(found, Object.fromEntries(Object.entries(allowed).map(([name, [count]]) => [name, count])));
});

test("walls, ground and streets have none", async () => {
  // Whatever fills the picture. These files hold the text of those shaders.
  for (const name of ["world.js", "island-walls.js", "island-spans.js", "facade-engine.js", "municipal.js", "paving.js", "look.js", "sunlight.js", "stops.js", "signals.js"])
    assert.doesNotMatch(readFileSync(new URL("../" + name, import.meta.url), "utf8"), /discard/, name);
});
