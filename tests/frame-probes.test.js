import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parseAst } from "vite";
import {
  frameStages,
  routeProbe,
  streetProbe,
  trackpadProbe,
} from "../tools/frame-probes.js";
const main = readFileSync(new URL("../main.js", import.meta.url), "utf8");
const route = readFileSync(
  new URL("../presentation/route-overlay.js", import.meta.url),
  "utf8",
);
const names = frameStages(main);
test("diagnostic transforms compile against the current frame and route renderer", () => {
  assert.deepEqual(names, [
    "begin",
    "feed",
    "camera",
    "tiles",
    "hud",
    "stops",
    "crowd",
    "traffic",
    "lights",
    "sun",
    "fleet",
    "render",
    "overlay",
  ]);
  const profile = trackpadProbe(names).transform(main, "/main.js");
  const calls = [...profile.matchAll(/window\.markStage\((\d+),(\d+)\)/g)];
  assert.equal(calls.length, names.length + 1);
  calls.forEach(([, index, size], i) => {
    assert.equal(+index, i);
    assert.equal(+size, names.length);
  });
  const street = streetProbe.transform(main, "/main.js");
  assert.match(street, /window\.sample\(camera\.position/);
  const overlay = routeProbe.transform(route, "/presentation/route-overlay.js");
  assert.match(overlay, /window\.useBlur/);
  for (const src of [
    profile,
    street,
    overlay,
    routeProbe.transform(main, "/main.js"),
  ])
    parseAst(src);
});
test("missing and duplicate frame boundaries cannot silently mislabel samples", () => {
  const probe = trackpadProbe(names);
  for (const stage of names) {
    const changed = main.replace("// @frame " + stage, "");
    assert.throws(() => probe.transform(changed, "/main.js"));
  }
  assert.throws(() =>
    frameStages(main.replace("// @frame sun", "// @frame lights")),
  );
});
