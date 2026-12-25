// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  artworkInputs,
  artworkOutputs,
  artworkRecord,
  routeFiles,
} from "../tools/route-artwork.js";
import { shelterPoster, posterLayout } from "../domain/shelter-poster.js";

test("route art matches current route, stop, projection and vector sources", () => {
  const record = JSON.parse(readFileSync(artworkRecord));
  assert.deepEqual(
    artworkInputs(),
    record.inputs,
    "Stale map inputs. Run npm run bake:boards",
  );
  assert.deepEqual(
    artworkOutputs(),
    record.outputs,
    "Stale artwork. Run npm run bake:boards",
  );
});

test("replacing a route under its existing filename invalidates the artwork", () => {
  const file = "public/routes/" + routeFiles()[0];
  const changed = artworkInputs((path) =>
    path === file ? Buffer.from("[]") : readFileSync(path),
  );
  assert.notEqual(changed.routes, artworkInputs().routes);
});

test("printed streets and shader pin use opposite vertical origins on the same paper", () => {
  const p = shelterPoster;
  assert.deepEqual([p.x(0), p.height - p.y(0)], [512, 752]);
  for (const [x, z] of [
    [1169, 1549],
    [-1169, -1549],
    [0, 0],
  ])
    assert(p.covers(x, z));
  for (const [x, z] of [
    [1170, 0],
    [-1170, 0],
    [0, -1550],
    [0, 1550],
  ])
    assert(!p.covers(x, z));
  const other = posterLayout({
    width: 800,
    height: 900,
    left: 30,
    top: 65,
    mapWidth: 600,
    mapHeight: 400,
    scale: 2,
    centreX: -102,
    centreZ: 53,
    insetX: 16,
    insetY: 17,
  });
  for (const sheet of [other, p]) {
    for (const u of [0, 0.5, 1])
      for (const v of [0, 0.5, 1]) {
        const x = sheet.frame.x(u),
          z = sheet.frame.z(v);
        assert.equal(sheet.x(x), sheet.left + sheet.mapWidth * u);
        assert.equal(sheet.y(z), sheet.top + sheet.mapHeight * v);
        assert.equal(
          sheet.height - sheet.y(z),
          sheet.height - sheet.y(0) - sheet.scale * z,
        );
        assert.equal(sheet.x(x), sheet.x(0) + sheet.scale * x);
      }
  }
});
