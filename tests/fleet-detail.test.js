import test from "node:test";
import assert from "node:assert/strict";
import { InstancedMesh, BufferGeometry } from "three";
import { rideView, activeMount } from "../application/ride-view.js";
import {
  detail,
  cabinRange,
  vehicleTier,
  visitFleet,
  detailedTrains,
} from "../domain/fleet-detail.js";
import {
  vehicleProfiles,
  cabinGroups,
  interiorReady,
  shellRequest,
  openingModes,
} from "../domain/fleet-assets.js";
import {
  vehicleInstances,
  uploadVehicle,
  lightInstances,
  uploadLights,
} from "../fleet-instances.js";

test("worker requests and ride options agree with the vehicle profile", () => {
  assert.deepEqual(openingModes, ["bus", "tram", "train", "ferry"]);
  assert.deepEqual(shellRequest.modes, [
    "train",
    "tram",
    "bus",
    "ferry",
    "cars",
    "pedestrians",
  ]);
  assert.deepEqual(cabinGroups, { street: ["bus", "tram"], rail: ["train"] });
  for (const [mode, profile] of Object.entries(vehicleProfiles)) {
    assert.equal(!!rideView(mode, "passenger"), interiorReady(profile, true));
    assert.equal(!!rideView(mode, "operator"), interiorReady(profile, true));
    assert.equal(interiorReady(profile, false), mode === "ferry");
  }
});

test("a mounted camera keeps a usable model even at extreme apparent distance", () => {
  for (const mode of openingModes) {
    const profile = vehicleProfiles[mode];
    for (const seat of [
      "passenger",
      "operator",
      ...(mode === "train" ? ["cab"] : []),
    ]) {
      const request = rideView(mode, seat);
      for (const linked of [true, false]) {
        const mount = activeMount(request, cabinRange - 1, linked);
        const sample = {
          profile,
          range: 10000,
          previous: detail.distant,
          linked,
          mount,
          selected: true,
        };
        const tier = vehicleTier(sample);
        if (profile.deck) assert.equal(tier, detail.exterior);
        else if (linked) assert.equal(tier, detail.interior);
        else assert.notEqual(tier, detail.interior);
        assert.equal(
          vehicleTier({ ...sample, selected: false }),
          detail.distant,
        );
      }
    }
  }
  const train = { mode: "train", angle: 0, x: 900, z: 500 };
  assert.deepEqual(detailedTrains([train], train, 0, 0, 20, true), [train]);
});

test("selection survives a saturated batch, filtering and a handover between local lists", () => {
  const selected = { mode: "bus", id: "rider" };
  const buses = Array.from({ length: 1100 }, (_, id) => ({ mode: "bus", id }));
  const reports = [...buses, { mode: "metro" }, { mode: "unknown" }, selected];
  const order = [];
  visitFleet(reports, "", selected, (v) => order.push(v));
  assert.equal(order[0], selected);
  assert.deepEqual(order.slice(1), buses);
  const local = [];
  visitFleet(buses, "tram", selected, (v) => local.push(v));
  assert.deepEqual(local, [selected]);
  visitFleet(reports, "tram", { mode: "metro" }, (v) => local.push(v));
  assert.deepEqual(local, [selected]);
});

function mesh(capacity) {
  return new InstancedMesh(new BufferGeometry(), undefined, capacity);
}

test("every batch stream follows transform capacity and shares only glass inputs", () => {
  for (const capacity of [3, 1031])
    for (const mode of openingModes) {
      const body = mesh(capacity);
      const glass = vehicleProfiles[mode].cabin ? mesh(1) : null;
      vehicleInstances(body, mode, true, glass);
      if (glass) assert.equal(glass.instanceMatrix, body.instanceMatrix);
      body.count = capacity - 1;
      uploadVehicle(body);
      for (const [name, attr] of Object.entries(body.geometry.attributes)) {
        assert.equal(attr.count, capacity, name);
        assert.deepEqual(attr.updateRanges, [
          { start: 0, count: attr.itemSize * body.count },
        ]);
        if (["motion", "fleetCode"].includes(name))
          assert.equal(glass.geometry.attributes[name], undefined);
        else assert.equal(glass.geometry.attributes[name], attr);
      }
      const names = Object.keys(body.geometry.attributes).sort();
      assert.deepEqual(
        names,
        {
          bus: ["doorSlide", "fleetCode", "lineCode", "motion"],
          tram: ["doorSlide", "fleetCode", "hinges", "lineCode", "motion"],
          train: ["grades", "lineCode", "offsets"],
          ferry: [],
        }[mode],
      );
    }
});

test("shadow batches upload all footprints but only the active rail prefix", () => {
  const lights = mesh(5);
  lightInstances(lights);
  lights.count = 4;
  uploadLights(lights, 2);
  const { footprint, grades, offsets } = lights.geometry.attributes;
  for (const attr of [footprint, grades, offsets]) assert.equal(attr.count, 5);
  assert.equal(footprint.updateRanges[0].count, 4 * footprint.itemSize);
  assert.equal(grades.updateRanges[0].count, 2 * grades.itemSize);
  assert.equal(offsets.updateRanges[0].count, 2 * offsets.itemSize);
  assert.equal(lights.instanceMatrix.updateRanges[0].count, 4 * 16);
});
