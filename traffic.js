import { workerJob } from "./infrastructure/worker-job.js";
import { uploadSlot } from "./uploads.js";
import { assetFetch as fetch } from "./asset-url.js";
import { compactDevice } from "./device.js";
import * as T from "three";
import { streetTraffic } from "./application/street-traffic.js";
import { trafficRange } from "./application/street-frame.js";
import { makeCars } from "./simulation/traffic-routes.js";

async function sampleRoutes(request) {
  await Promise.resolve();
  try {
    return await workerJob(
      () => new Worker(new URL("./traffic.worker.js", import.meta.url), { type: "module" }),
      request,
    );
  } catch {
    return makeCars(await request, false);
  }
}

// Meshes normally come from the exterior worker. Build them here if it has
// not delivered by the time the routes and the shaders are ready.
async function buildModels() {
  const { carLevels } = await import("./car-model.js");
  const { indexVehicle } = await import("./fleet-buffers.js");
  return Object.values(carLevels()).map(indexVehicle);
}

// `primed` links the programs of an object and draws it once off screen.
export function roadTraffic(scene, renderer, primed) {
  let drive, fleet, sample, parked, cycles, deliver, actors;
  const road = [];
  const compact = compactDevice();
  const delivered = new Promise((resolve) => { deliver = resolve; });
  // Start the tiny sampler before survey downloads fill the request queue.
  const routes = fetch("/traffic.json").then((r) => r.json());
  const sampled = sampleRoutes(routes);
  const prepared = Promise.all([import("./car-fleet.js"), routes]).then(async ([{ carFleet }]) => {
    const late = new Promise((resolve) => setTimeout(resolve, 6000)).then(() => null);
    const models = (await Promise.race([delivered, late])) ?? (await buildModels());
    // Compile while the worker samples the routes. Landmark geometry can
    // arrive on the same frame as the cars, so keep setup out of that draw.
    await uploadSlot(32);
    const group = new T.Group();
    const fleet = carFleet(group, models, compact);
    renderer.initTexture(fleet.map);
    await primed(group);
    return { group, fleet };
  });
  Promise.all([prepared, sampled, routes])
    .then(async ([{ group, fleet: ready }, cars, routes]) => {
      await uploadSlot(32);
      const loadPrediction = async (advance) => {
        if (navigator.connection?.saveData) return;
        const { ahead } = await import("./traffic-ahead.js");
        return ahead(routes, cars, { advance });
      };
      sample = streetTraffic(cars, loadPrediction);
      fleet = ready;
      drive = fleet.moving(cars.length);
      scene.add(group);
      performance.mark("hsl-traffic", { detail: cars.length });
      const { kerbside } = await import("./parked-cars.js");
      const { streetCycles } = await import("./street-cycles.js");
      cycles = await streetCycles(fleet, primed);
      parked = await kerbside(fleet, cycles);
    })
    .catch((e) => console.warn("Simulated traffic unavailable", e));
  return {
    prepare(meshes) {
      deliver(Object.values(meshes));
    },
    sample(street, platform, people, period) {
      if (!sample) return;
      // Cyclists look at the cars of the last frame, then the cars at them.
      const riders = cycles?.step(street, platform, actors, people);
      if (riders?.length) {
        road.length = 0;
        if (people) for (const p of people) road.push(p);
        for (const r of riders) road.push(r);
        people = road;
      }
      return (actors = sample(street, platform, people, period));
    },
    draw(cars, street, eye, frustum, mirror) {
      if (!fleet) return;
      fleet.begin(eye, frustum, mirror);
      if (cars) drive(cars, street);
      if (street.range < trafficRange) parked?.(street, eye);
      fleet.finish();
    },
  };
}
