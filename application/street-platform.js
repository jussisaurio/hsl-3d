import { crowdRange, walkingProfile } from "../domain/street.js";
import { onDemand } from "./on-demand.js";
import { createWheelMotion } from "../simulation/wheel-motion.js";
import { createDoorMotion } from "../simulation/bus-door-motion.js";

// The local street simulation has a bounded footprint. Door state and
// existing riders continue across changes in detail and transport filters.
export function createStreetPlatform({ history, height, ground = height, closed, shelterHeight = height, sampleCars },
  loadTransfers = () => import("../simulation/bus-transfer.js"),
  loadShelters = () => import("../simulation/shelter-life.js")) {
  const wheels = createWheelMotion();
  const doors = createDoorMotion();
  const offscreen = [];
  let loading = false, retryAt = 0;
  const platform = {
    history, height, closed, shelterHeight,
    wheels, doors, sample, resolve,
    prepare: () => waitAtStops.prepare(),
    // Who sits and stands under the roofs of the stops. Nobody does before the first stops are near.
    shelters: undefined,
    transfers: null,
    cars: undefined,
    // The first-person observer while on the pavement, as of the last frame.
    visitor: undefined,
  };

  const waitAtStops = onDemand(async () => {
    const shelters = platform.shelters = (await loadShelters()).createShelterLife();
    return shelters.placeShelters;
  }, { needed: Boolean });

  // The solver borrows this list for one step. Audio and rendering keep
  // the original crowd, which never contains the first-person observer.
  const crossings = [];
  const player = { player: true, px: 0, pz: 0, vx: 0, vz: 0, dx: 0, dz: 1, avoidX: 0, avoidZ: 0,
    // People keep a little more than an arm's length from whoever looks at them.
    size: 1.75, raise: 0, y: 0, locked: true };
  let lastWalk = -Infinity;
  function resetWalk() {
    crossings.length = 0;
    lastWalk = -Infinity;
    platform.visitor = undefined;
  }
  function trafficPeople(crowd, eye) {
    if (!eye || Math.abs(eye.y - ground(eye.x, eye.z, eye.y) - walkingProfile.eyeHeight) >= walkingProfile.streetTolerance) {
      resetWalk();
      return crowd;
    }
    const dt = platform.clock - lastWalk;
    // Ignore pauses and jumps beyond running speed with a little headroom
    // for corrections when sliding along a wall.
    const scale = dt > 0 && dt < 0.25 ? 1 / dt : 0;
    player.vx = (eye.x - player.px) * scale;
    player.vz = (eye.z - player.pz) * scale;
    if (player.vx ** 2 + player.vz ** 2 > (walkingProfile.runSpeed * 1.2) ** 2)
      player.vx = player.vz = 0;
    player.px = eye.x;
    player.pz = eye.z;
    player.y = eye.y - walkingProfile.eyeHeight;
    lastWalk = platform.clock;
    crossings.length = crowd.length + 1;
    for (let i = 0; i < crowd.length; i++) crossings[i] = crowd[i];
    crossings[crowd.length] = player;
    platform.visitor = player;
    return crossings;
  }

  // Cars yield to this frame's ground walkers. Door crossings are only
  // committed once we know where those cars actually ended up. Keep the
  // player out of the passenger pool and borrowed draw/audio lists.
  function resolve(crowd, eye) {
    const crossings = trafficPeople(crowd.actors, eye);
    platform.cars = sampleCars(crowd, platform, crossings);
    if (crowd.radius > 0)
      platform.transfers?.step(crowd.actors, platform, crowd.nearbySidewalks);
    return platform.cars;
  }

  function sample(feed, clock, range, stops) {
    platform.online = feed.online;
    platform.time = feed.time;
    platform.clock = clock;
    platform.vehicles = feed.actors;
    waitAtStops(stops, shelterHeight);
    platform.stops = stops;
    const local = Number.isFinite(range);
    wheels.sample(local ? feed.actors : offscreen, clock, feed.online);
    platform.open = doors.sample(local ? feed.actors : offscreen, clock, feed.online);
    platform.transfers?.begin(platform);
    if (!local) {
      resetWalk();
      platform.cars = undefined;
      return;
    }
    if (platform.transfers || loading || clock < retryAt ||
        !feed.online || range >= crowdRange || !platform.open.length) return;
    loading = true;
    loadTransfers().then(({ transfers }) => {
      platform.transfers = transfers();
    }).catch(() => {
      retryAt = platform.clock + 60;
    }).finally(() => { loading = false; });
  }
  return platform;
}
