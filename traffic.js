import { workerJob } from "./infrastructure/worker-job.js";
import { uploadSlot } from "./uploads.js";
import { assetFetch as fetch } from "./asset-url.js";
import { compactDevice, touchScreen } from "./device.js";
import { compileCity } from "./optics.js";
import { warmDistant } from "./presentation/pipelines.js";
import { warmup } from "./presentation/warmup-state.js";
import * as T from "three";
import { withRiders } from "./domain/street.js";
import { trafficRange } from "./application/street-frame.js";
import { roadLevel, taxiLevel } from "./crowd-hours.js";

// The tours of these areas and the cars on them, sampled away from the camera.
async function loadAreas(keys) {
  const { areaPath, unpackTour } = await import("./domain/traffic-area.js");
  const request = Promise.all(keys.map(async (key) => {
    const answer = await fetch(areaPath(key));
    if (!answer.ok) throw Error("No traffic for " + key);
    return (await answer.json()).map(unpackTour);
  }));
  let cars;
  try {
    cars = await workerJob(
      () => new Worker(new URL("./traffic.worker.js", import.meta.url), { type: "module" }),
      request,
    );
  } catch {
    const { makeCars } = await import("./simulation/traffic-routes.js");
    cars = (await request).map((rows) => makeCars(rows, false));
  }
  return (await request).map((rows, i) => ({ rows, cars: cars[i] }));
}

// Meshes normally come from the exterior worker. Build them here if it has
// not delivered by the time the routes and the shaders are ready.
async function buildModels() {
  const { carLevels } = await import("./car-model.js");
  const { indexVehicle } = await import("./fleet-buffers.js");
  return Object.values(carLevels()).map(indexVehicle);
}

// The worker brings four. The fifth has fourteen triangles and is only for phones.
async function speckModel() {
  const [{ carModel }, { indexVehicle }] = await Promise.all([import("./car-model.js"), import("./fleet-buffers.js")]);
  return indexVehicle(carModel(4));
}

export function roadTraffic(scene, skyline, renderer, camera, quality) {
  let drive, fleet, sample, parked, cycles, deliver, actors, visit, rows, cars, place;
  const road = [], hour = { level: 1, taxis: 1 };
  const compact = compactDevice();
  const delivered = new Promise((resolve) => { deliver = resolve; });
  // Start the tiny sampler before survey downloads fill the request queue.
  const index = fetch("/traffic.json").then((r) => r.json());
  const sampled = new Promise((resolve, reject) => {
    Promise.all([index, import("./application/traffic-areas.js")]).then(([boxes, { population, trafficAreas }]) => {
      visit = trafficAreas(boxes, loadAreas, (areas) => {
        rows = areas.map((area) => area.rows);
        cars = population(areas.map((area) => area.cars));
        sample?.populate(cars);
        resolve();
      });
      if (place) visit(place.x, place.z);
    }).catch(reject);
  });
  // Download the predictor as soon as the routes arrive. Waiting for the
  // models can put this request behind several megabytes of city imagery.
  const forecast = Promise.all([sampled, import("./application/street-traffic.js")]).then(([, { streetTraffic }]) => {
    sample = streetTraffic(cars, async (advance) => {
      if (navigator.connection?.saveData) return;
      const { ahead } = await import("./traffic-ahead.js");
      return ahead(rows, cars, { advance });
    });
    if (place?.range <= trafficRange) sample.prime();
  });
  const prepared = Promise.all([import("./car-fleet.js"), index]).then((parts) => warmup.follow(() => prepare(parts)));
  async function prepare([{ carFleet }]) {
    const late = new Promise((resolve) => setTimeout(resolve, 6000)).then(() => null);
    const models = [...(await Promise.race([delivered, late])) ?? (await buildModels())];
    if (touchScreen) models.push(await speckModel());
    // Compile while the worker samples the routes. Landmark geometry can
    // arrive on the same frame as the cars, so keep setup out of that draw.
    await uploadSlot(32);
    const group = new T.Group();
    const fleet = carFleet(group, models, compact);
    compileCity(renderer, group, camera, quality(), scene);
    renderer.initTexture(fleet.map);
    if (touchScreen && !warmup.ready) {
      try { warmDistant(renderer, fleet.distant, camera); }
      catch (error) { console.warn("Car preview unavailable", error); }
    }
    return { group, fleet };
  }
  // All of it joins the scene inside one `follow`, so that the first minute
  // links and draws every kind once while the camera still waits.
  Promise.all([prepared, forecast])
    .then(([{ group, fleet: ready }]) => warmup.follow(async () => {
      await uploadSlot(32);
      fleet = ready;
      drive = fleet.moving();
      scene.add(group);
      performance.mark("hsl-traffic", { detail: cars.length });
      const [{ kerbside }, { streetCycles }] = await Promise.all([
        import("./parked-cars.js"), import("./street-cycles.js"),
      ]);
      const bikes = streetCycles(fleet, (part) => {
        compileCity(renderer, part, camera, quality(), scene);
        group.add(part);
      });
      [parked, cycles] = await Promise.all([kerbside(fleet, bikes), bikes]);
    }))
    .catch((e) => console.warn("Simulated traffic unavailable", e));
  return {
    prepare(meshes) {
      deliver(Object.values(meshes));
    },
    sample(street, platform, people) {
      place = street;
      visit?.(street.x, street.z);
      if (!fleet) return;
      // Cyclists look at the cars of the last frame, then the cars at them.
      const riders = cycles?.step(street, platform, actors, people);
      people = withRiders(road, people, riders);
      hour.level = roadLevel();
      hour.taxis = taxiLevel();
      // The worker can start while programs are building, but its first
      // forecast must stay fresh until a driver could actually appear.
      return (actors = sample(street, platform, people, hour, warmup.ready));
    },
    riders: (eye) => cycles?.people(eye),
    draw(actors, street, eye, frustum, mirror) {
      if (!fleet) return;
      fleet.begin(eye, frustum, mirror);
      let until;
      if (actors) drive(actors, street);
      else if (street.range >= trafficRange) until = drive.prepare(cars, street, hour);
      if (street.range < trafficRange) parked?.(street, eye);
      else if (until && performance.now() < until) parked?.prepare(street, until);
      fleet.finish();
    },
  };
}
