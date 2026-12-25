// One of the quick checks: npm run test:contracts
import test from "node:test";
import assert from "node:assert/strict";
import { Group } from "three";
import { stationTile, keyAt } from "../domain/grid.js";
import { compactStages, desktopStages } from "../domain/station-staging.js";
import {
  surveyLandmarks,
  landmarksFor,
  portTile,
  islandTile,
  surveyVariant,
} from "../domain/survey-landmarks.js";
import { kaivokatu } from "../roofs.js";
import {
  bringLattice,
  landmarkModels,
  mountLandmark,
  mountLandmarks,
  disposeLandmarks,
  updateLandmarks,
} from "../survey-landmarks.js";

function tile(key) {
  return {
    key,
    group: new Group(),
    ground: { material: { uniforms: { grain: { value: null } } } },
  };
}

test("survey variants follow the apron and adjacent boarding galleries", () => {
  assert.equal(portTile, "9325-4744");
  assert.equal(islandTile, "9329-4744");
  for (const column of [9324, 9325, 9326, 9327])
    for (const row of [4742, 4743, 4744, 4745])
      assert.equal(
        surveyVariant(column + "-" + row) === "WEST_TERMINAL",
        [9325, 9326].includes(column) && [4743, 4744].includes(row),
      );
  for (const [name, site] of Object.entries(surveyLandmarks))
    assert.ok(landmarksFor(keyAt(site.x, site.z)).includes(name));
});

test("the lattice comes to a station tile that already stands", async () => {
  await landmarkModels(stationTile);
  const entry = tile(stationTile);
  mountLandmarks(entry);
  assert.equal(entry.surveyModels.has("lattice"), false);
  bringLattice(kaivokatu);
  mountLandmarks(entry);
  mountLandmarks(entry);
  assert.equal(entry.surveyModels.size, 4);
  assert.equal(entry.group.children.length, 4);
  disposeLandmarks(entry);
  assert.equal(entry.group.children.length, 0);
});

test("station assembly survives short, extended and reordered upload schedules", async () => {
  await landmarkModels(stationTile);
  for (const count of [1, 6, 8, 10]) {
    const entry = tile(stationTile);
    const stages = compactStages(true, count).slice(0, count);
    assert.equal(!!stages[0].bind, count >= 8);
    assert.equal(desktopStages(true, count).filter((s) => s.compile).length, 1);
    const staged = new Map();
    for (const { landmark } of stages.reverse())
      if (landmark) {
        const model = mountLandmark(entry, landmark);
        assert.ok(model);
        staged.set(landmark, model);
      }
    mountLandmarks(entry);
    mountLandmarks(entry);
    assert.deepEqual(
      new Set(entry.surveyModels.keys()),
      new Set(["grill", "palace", "frontage", "lattice"]),
    );
    assert.equal(entry.group.children.length, entry.surveyModels.size);
    for (const [name, mesh] of staged)
      assert.equal(entry.surveyModels.get(name).mesh, mesh);
    const disposed = [];
    for (const [name, { mesh }] of entry.surveyModels)
      mesh.geometry.addEventListener("dispose", () => disposed.push(name));
    const reverse = [...entry.surveyModels.keys()].reverse();
    disposeLandmarks(entry);
    disposeLandmarks(entry);
    assert.deepEqual(disposed, reverse);
    assert.equal(entry.group.children.length, 0);
  }
});

test("an interrupted child attachment is still owned and released", async () => {
  const entry = tile(islandTile);
  await landmarkModels(islandTile);
  let released = 0;
  entry.group.addEventListener("childadded", ({ child }) => {
    child.geometry.addEventListener("dispose", () => released++);
    throw Error("interrupted");
  });
  assert.equal(mountLandmark(entry, "grill"), undefined);
  assert.throws(() => mountLandmark(entry, "jetty"), /interrupted/);
  disposeLandmarks(entry);
  assert.equal(released, 1);
  assert.equal(entry.group.children.length, 0);
});

test("visibility and photo activation use the named site's own position", async () => {
  await landmarkModels(stationTile);
  const entry = tile(stationTile);
  mountLandmarks(entry);
  let requests = 0;
  const { mesh, site } = entry.surveyModels.get("grill");
  mesh.updatePhoto = () => requests++;
  updateLandmarks(entry, site.x, site.z, site.photoWithin);
  assert.equal(requests, 0);
  updateLandmarks(entry, site.x, site.z, 0);
  assert.equal(requests, 1);
  for (const { mesh, site } of entry.surveyModels.values()) {
    if (!site.visibleWithin) continue;
    updateLandmarks(entry, site.x, site.z, site.visibleWithin);
    assert.equal(mesh.visible, false);
    updateLandmarks(entry, site.x, site.z, 0);
    assert.equal(mesh.visible, true);
  }
  disposeLandmarks(entry);
});

test("a tile fetches its own models once", async () => {
  assert.equal(landmarkModels("0-0"), undefined);
  const entry = tile(islandTile);
  await landmarkModels(islandTile);
  assert.equal(landmarkModels(islandTile), undefined);
  mountLandmarks(entry);
  assert.deepEqual([...entry.surveyModels.keys()], landmarksFor(islandTile));
  assert.equal(entry.group.children.length, landmarksFor(islandTile).length);
  disposeLandmarks(entry);
});
