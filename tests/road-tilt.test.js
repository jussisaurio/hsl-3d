import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { addDecks } from "../deck-height.js";
import { coachGrade } from "../domain/coach-grade.js";
import { coaches } from "../domain/coach.js";
import { project } from "../domain/grid.js";
import { acrossRoad, alongRoad, tilts } from "../domain/road-tilt.js";
import { loadTerrain, roadAlong, useDecks } from "../terrain.js";

const degrees = Math.PI / 180;

test("a gentle slope passes and a cliff beside the road does not", () => {
  const { across, along } = tilts.tram;
  assert(Math.abs(acrossRoad(1.5 * degrees, across) - 1.5 * degrees) < 0.1 * degrees);
  assert(Math.abs(alongRoad(4 * degrees, along) - 4 * degrees) < 0.1 * degrees);
  assert(acrossRoad(80 * degrees, across) < 0.1 * degrees);
  for (let a = -89; a < 90; a += 0.5) {
    assert(Math.abs(acrossRoad(a * degrees, across)) < across);
    assert(Math.abs(alongRoad(a * degrees, along)) < along);
    assert(acrossRoad(a * degrees, across) * a >= 0);
    // No step on the way, or a vehicle would twitch as it moves on.
    assert(Math.abs(acrossRoad((a + 0.5) * degrees, across) - acrossRoad(a * degrees, across)) < 0.6 * degrees);
  }
});

// Every tram and bus line of the recording, in both directions, on the real
// ground and the real bridges.
test("no vehicle of the recorded lines leans more than its road could", async () => {
  const { fetch } = globalThis;
  globalThis.fetch = async (path) => new Response(readFileSync(new URL("../public" + path, import.meta.url)));
  try { await loadTerrain(); } finally { globalThis.fetch = fetch; }
  useDecks(addDecks(JSON.parse(readFileSync("public/decks.json"))));
  const lines = new Set(JSON.parse(readFileSync("public/replay.json")).filter(([, mode]) => coaches[mode]).map(([, mode, , line]) => mode + line));
  let places = 0, raw = 0;
  for (const name of lines) {
    let routes;
    try { routes = JSON.parse(readFileSync(`public/routes/${name}.json`)); } catch { continue; }
    const mode = name.startsWith("tram") ? "tram" : "bus", { across, along } = tilts[mode];
    for (const { line } of routes) for (let i = 1; i < line.length; i++) {
      const [a, b] = [line[i - 1], line[i]].map((p) => { const q = project(...p); return [q.x ?? q[0], q.z ?? q[1]]; });
      const long = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (long < 0.5) continue;
      const dx = (b[0] - a[0]) / long, dz = (b[1] - a[1]) / long, yaw = Math.atan2(-dx, -dz), ground = roadAlong(-dx, -dz);
      for (let t = 0; t < long; t += mode === "tram" ? 4 : 25) {
        const v = { mode, x: a[0] + dx * t, z: a[1] + dz * t };
        const { bank, slope } = coachGrade(v, yaw, coaches[mode].length, ground, ground(v.x, v.z));
        assert(Math.abs(bank) <= across && Math.abs(slope) <= along, `${name} at ${v.x.toFixed()}, ${v.z.toFixed()}`);
        places++;
        if (Math.abs(ground(v.x + dz, v.z - dx) - ground(v.x - dz, v.z + dx)) > 2 * Math.tan(10 * degrees)) raw++;
      }
    }
  }
  // The sweep has to meet the ground that used to tip them over.
  assert(lines.size > 50 && places > 50000 && raw > 300, `${lines.size} lines, ${places} places, ${raw} steep`);
});
