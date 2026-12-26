// One of the quick checks: npm run test:contracts
import { Session } from "../application/session.js";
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
  deferredOpening,
  streetOpening,
} from "../domain/fleet-assets.js";
import {
  vehicleInstances,
  uploadVehicle,
  lightInstances,
  uploadLights,
} from "../fleet-instances.js";

test("worker requests and ride options agree with the vehicle profile", () => {
  assert.deepEqual(openingModes, ["bus", "tram", "train", "ferry"]);
  assert.deepEqual([...streetOpening, ...deferredOpening].sort(), [...openingModes].sort());
  assert(deferredOpening.every(mode => !vehicleProfiles[mode].cabin));
  assert.deepEqual(shellRequest.modes, [
    "train",
    "tram",
    "bus",
    "ferry",
    "cars",
  ]);
  assert.deepEqual(cabinGroups, { street: ["bus", "tram"], rail: ["train"], metro: ["metro"] });
  for (const [mode, profile] of Object.entries(vehicleProfiles)) {
    assert.equal(!!rideView(mode, "passenger"), interiorReady(profile, true));
    assert.equal(!!rideView(mode, "operator"), interiorReady(profile, true) && mode !== "metro");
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
  assert.deepEqual(
    detailedTrains([train], {
      selected: train,
      eye: { x: 0, z: 0 },
      range: 20,
      seated: true,
    }),
    [train],
  );
});

test("selection survives a saturated batch, filtering and a handover between local lists", () => {
  const selected = { mode: "bus", id: "rider" };
  const buses = Array.from({ length: 1100 }, (_, id) => ({ mode: "bus", id }));
  const reports = [...buses, { mode: "metro" }, { mode: "unknown" }, selected];
  const order = [];
  visitFleet(reports, selected, (v) => order.push(v));
  assert.equal(order[0], selected);
  assert.deepEqual(order.slice(1), buses);
  const local = [];
  const session = new Session();
  session.select(selected,true);
  visitFleet(session.display(buses, "tram"), selected, (v) => local.push(v));
  assert.deepEqual(local, [selected]);
  session.select(null);
  visitFleet(session.display(reports, "tram"), { mode: "metro" }, (v) => local.push(v));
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

import { Scene, ShaderMaterial } from "three";
import { fleetBatches } from "../presentation/fleet-batches.js";
import { linkCity } from "../optics.js";

function cabinFixture(link) {
  const scene = new Scene(),
    base = new ShaderMaterial();
  const batches = fleetBatches({
    scene,
    paint: () => base,
    link,
    dashboard: { uniforms: {} },
  });
  function part() {
    return {
      index: new Uint16Array([0, 1, 2]),
      bounds: [0, 0, 0, 1],
      attributes: { position: { array: new Float32Array(9), itemSize: 3 } },
    };
  }
  const packet = { mode: "bus", parts: { body: part(), glass: part() } };
  return { scene, base, batches, packet };
}

test("cabin is absent from both drawing passes until both layers link", async () => {
  const ready = Promise.withResolvers();
  let calls = 0;
  const { scene, batches, packet } = cabinFixture((group) => {
    calls++;
    assert.equal(group.parent, null);
    assert.equal(group.children.length, 2);
    return ready.promise;
  });
  const result = batches.install(packet);
  await batches.install(packet);
  assert.equal(calls, 1);
  assert.equal(batches.has("bus", detail.interior), false);
  assert.equal(scene.children.length, 0);
  assert.deepEqual([...batches.values()], []);
  assert.throws(() => batches.batch("bus", detail.interior), /unavailable/);
  batches.offerShell({ ...packet, kind: "shell" });
  const fallback = batches.batch("bus", detail.exterior);
  assert.equal(fallback.parent, scene);
  ready.resolve();
  await result;
  const body = batches.batch("bus", detail.interior);
  assert.equal(body.parent.parent, scene);
  assert.equal(body.glazing.parent, body.parent);
  assert.equal(body.instanceMatrix, body.glazing.instanceMatrix);
  assert.equal(body.glazing.scale.x, body.scale.x);
  assert.deepEqual([...batches.values()], [fallback, body]);
  await batches.install(packet);
  assert.equal(calls, 1);
});

for (const failure of ["timeout", "publish", "compile"]) {
  test("cabin rollback and clean retry after " + failure, async (t) => {
    t.mock.timers.enable({ apis: ["setTimeout"] });
    const delayed = Promise.withResolvers();
    const released = new Set();
    let fail = true;
    const { scene, base, batches, packet } = cabinFixture((group) => {
      if (!fail) return;
      for (const layer of group.children)
        for (const resource of [layer, layer.geometry, layer.material])
          resource.addEventListener("dispose", () => released.add(resource));
      if (failure === "timeout") return delayed.promise;
      if (failure === "compile") throw Error("compile");
    });
    let sharedDisposals = 0;
    base.addEventListener("dispose", () => sharedDisposals++);
    scene.addEventListener("childadded", () => {
      if (fail && failure === "publish") throw Error("publish");
    });
    const first = batches.install(packet);
    if (failure === "timeout") t.mock.timers.runAll();
    await assert.rejects(
      first,
      failure === "timeout" ? /timed out/ : new RegExp(failure),
    );
    assert.equal(released.size, 6);
    assert.equal(sharedDisposals, 0);
    assert.equal(scene.children.length, 0);
    assert.equal(batches.has("bus", detail.interior), false);
    fail = false;
    await batches.install(packet);
    const current = batches.batch("bus", detail.interior);
    delayed.resolve();
    await Promise.resolve();
    t.mock.timers.runAll();
    assert.equal(scene.children.length, 1);
    assert.equal(batches.batch("bus", detail.interior), current);
  });
}

test("a distant body stands in while the fallback models load", async () => {
  const { model } = await import("../vehicle-model.js");
  const arrived = Promise.withResolvers();
  let loads = 0;
  const linked = [];
  const scene = new Scene(), base = new ShaderMaterial();
  const batches = fleetBatches({
    scene, paint: () => base,
    link() { const one = Promise.withResolvers(); linked.push(one); return one.promise; },
    load() { loads++; return arrived.promise; },
  });
  assert.equal(batches.batch("bus", detail.distant), undefined);
  assert.equal(scene.children.length, 0);
  const position = { array: new Float32Array(9), itemSize: 3 };
  batches.offerShell({ kind: "opening", mode: "bus", parts: { body: {
    index: new Uint16Array([0, 1, 2]), bounds: [0, 0, 0, 1], attributes: { position },
  } } });
  const far = batches.batch("bus", detail.exterior);
  assert.equal(far, batches.batch("bus", detail.distant));
  assert.equal(batches.has("bus", detail.exterior), false);
  assert.equal(loads, 1);
  arrived.resolve({ model });
  await arrived.promise;
  // And while its pipeline is built.
  assert.equal(batches.batch("bus", detail.exterior), far);
  assert.equal(linked.length, 1);
  assert.equal(batches.batch("bus", detail.exterior), far);
  assert.equal(batches.deckReady("bus"), false);
  linked[0].resolve();
  await new Promise(setImmediate);
  assert.equal(batches.deckReady("bus"), true);
  const near = batches.batch("bus", detail.exterior);
  assert.equal(linked.length, 1);
  assert.notEqual(near, far);
  assert(near.geometry.index.count > 300);
  assert.equal(batches.has("bus", detail.exterior), true);
});

test("required linking restores the render target before waiting and propagates failure", async () => {
  const prior = {},
    pending = Promise.withResolvers();
  let target = prior,
    disposed = 0;
  const renderer = {
    sceneSamples: 2,
    getRenderTarget: () => target,
    setRenderTarget: (t) => {
      target = t;
    },
    compileAsync() {
      assert.notEqual(target, prior);
      target.addEventListener("dispose", () => disposed++);
      return pending.promise;
    },
  };
  const link = linkCity(renderer, {}, {}, 1, {});
  assert.equal(target, prior);
  assert.equal(disposed, 1);
  pending.reject(Error("link rejected"));
  await assert.rejects(link, /link rejected/);
});

import { fleetBodies } from "../domain/fleet.js";
import { streetAudio } from "../simulation/street-audio.js";
import { createWalkSweep } from "../walk-clearance.js";
import { transitModes } from "../presentation/transit-modes.js";

test("fleet surfaces agree with world bodies, Walk collisions and street sound", () => {
  const modes = Object.keys(vehicleProfiles).sort();
  for (const registry of [fleetBodies, transitModes])
    assert.deepEqual(Object.keys(registry).sort(), modes);
  const sweep = createWalkSweep();
  const eye = { x: -20, y: 1.7, z: 0, rightX: 1, rightZ: 0 };
  for (const mode of modes) {
    const { surface } = vehicleProfiles[mode];
    assert([null, "road", "rail", "water"].includes(surface), mode);
    const v = { mode, angle: 0, x: 0, z: 0, speed: 5 };
    const drawn = [];
    visitFleet([v], null, (body) => drawn.push(body));
    assert.equal(drawn.length, Number(surface !== null), mode);
    const occupied = sweep(eye, { x: 20, z: 0 }, [v], "", []);
    assert.equal(
      !!occupied?.(0, 0),
      surface === "road" || surface === "rail",
      mode,
    );
    const heard = streetAudio().sample(0, { x: eye.x, z: eye.z, height: 1.7 }, [v]);
    assert.equal(heard.rails.length, Number(surface === "rail"), mode);
    assert.equal(heard.engines.length, Number(surface === "road"), mode);
    assert.equal(heard.boats.length, Number(surface === "water"), mode);
  }
});

test("inspecting another mode does not close nearby carriages", () => {
  const local = { mode: "train", x: 4, z: 0, angle: 0 };
  const bus = { mode: "bus", x: 80, z: 10, angle: 0 };
  assert.deepEqual(
    detailedTrains([local, bus], {
      selected: bus,
      eye: { x: 0, z: 0 },
      range: 10,
    }),
    [local],
  );
});

test("a carriage bending toward the platform outranks a nearer train centre at any bearing", () => {
  for (const angle of [0, 43, 90, 237]) {
    const a = (angle * Math.PI) / 180;
    const c = Math.cos(a),
      s = Math.sin(a);
    const straight = (x) => ({ mode: "train", x: x * c, z: x * s, angle });
    const bent = { ...straight(13), railOffsets: [-11, -4, 0, 0] };
    const near = straight(-4),
      other = straight(8);
    const eye = { x: 37 * s, z: -37 * c };
    assert.deepEqual(detailedTrains([near, other, bent], { eye, range: 8 }), [
      bent,
      near,
    ]);
  }
});
