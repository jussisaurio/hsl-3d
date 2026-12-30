import "./idle-time.js";
import { aerialRange, cachedRange, cityCache, createStreetSchedule, overviewRange, streetSampling } from "./application/street-frame.js";
import { createRegionalMap } from "./application/regional-map.js";
import { regionalStart, mapLens, mapPitch, metresPerPixel, obliquePitch, overheadPitch, overheadView } from "./domain/projection.js";
import { mapInstruments } from "./presentation/map-instruments.js";
import { ridePanelResource } from "./application/mode-resource.js";
import { vehicleProfiles, hasBody, isCoach, interiorReady } from "./domain/fleet-assets.js";
import { seats } from "./domain/metro-stretch.js";
import { installSearchPanel } from "./presentation/search-panel.js";
import { movementFeatures } from "./application/movement-features.js";
import { createWalkSweep } from "./walk-clearance.js";
import { createWalkAccess } from "./application/walk-access.js";
import { installTransitControls } from "./presentation/transit-controls.js";
import { streetRegister } from "./street-register.js";
import { walkingProfile, crowdRange } from "./domain/street.js";
import { doorstep, onceOpen } from "./domain/hall-door.js";
import { carried, deepFloor } from "./domain/indoors.js";
import { mountMapViewport } from "./presentation/map-viewport.js";
import { installMapActivity } from "./presentation/map-activity.js";
import { installMapGestures } from "./presentation/map-gestures.js";
import { createCameraInput } from "./application/camera-input.js";
import { installCameraControls } from "./presentation/camera-controls.js";
import { WalkLens, RideLens } from "./application/camera-lens.js";
import { navigationPose } from "./application/navigation-pose.js";
import { FlightCamera } from "./application/flight-camera.js";
import { placeLink } from "./application/place-link.js";
import { installMapNotices } from "./presentation/map-notices.js";
import { quietFeed, recordedEvening } from "./presentation/quiet-feed.js";
import { travelKeys } from "./application/travel.js";
import { installMapKeyboard } from "./presentation/map-keyboard.js";
import { colors, labels as names } from "./presentation/transit-modes.js";
import { linkedPanel, prepareMap } from "./application/map-launch.js";
import { installRideControls } from "./presentation/ride-controls.js";
import { dismissMap } from "./application/map-dismissal.js";
import { createTransitFrame } from "./application/transit-frame.js";
import { createRideEntry } from "./application/ride-entry.js";
import { activeMount, rideView } from "./application/ride-view.js";
import { Session } from "./application/session.js";
import { homeView } from "./domain/home-view.js";
import { streetRadius } from "./domain/street-coverage.js";
import { createOpening } from "./application/opening-shot.js";
import { createSelfStart } from "./application/self-start.js";
import { warmup as shaders } from "./presentation/warmup-state.js";
import { arrival, eyeOf, landing } from "./presentation/arrival.js";
import { workedOff } from "./presentation/worked-off.js";
import { rideFor } from "./domain/replay.js";
import { createStreetPlatform } from "./application/street-platform.js";
import { createNavigation } from "./application/navigation.js";
import { createSideTrips } from "./application/side-trips.js";
import { resolveOffer } from "./domain/service.js";
import { createRideSelection } from "./application/ride-selection.js";
import { createBoarding } from "./application/boarding.js";
import { project, limits } from "./domain/grid.js";
import { marineMap } from "./marine-map.js";
import { mountMapLoop } from "./presentation/map-loop.js";
import { used, sampleCounts, countsControl } from "./metrics.js";
import { own as gpu, renderer } from "./renderer.js";
import { prepareAssets } from "./prepare.js";
import { invalidateAerial, prepareAerial, sceneryVersion, terrainLayer } from "./aerial-cache.js";
import { keepPrograms } from "./presentation/keep-programs.js";
import { layoutOf } from "./presentation/pipelines.js";
import { prepareDetailIndex } from "./asset-url.js";
import { warmRoutes } from "./route-data.js";
import { titleNotes } from "./presentation/title-notes.js";
import { drawUnseen } from "./presentation/unseen.js";
import { below, cityWaits, inTheDark, rehearseCity } from "./presentation/underground.js";
import { windowTemplate } from "./street-fronts.js";
import { createMapOverlay, cities } from "./presentation/map-overlay.js";
import "./pages-client.js";
import {gestureWork,navigating,scaling,zoomWork,zooming,rideUploadCut} from "./uploads.js";
import { streetFocus, walkerDetailRange, crowdSight } from "./visibility.js";
import { compactDevice, phoneFloor, plainTouch, smoothTouch, touchScreen } from "./device.js";
import { cadence, pacing } from "./pacing.js";
import { installAmbience } from "./ambience.js";
import { cameraRig, sightline } from "./presentation/camera-rig.js";
import { rideCut, rideBearing, rideAnchor } from "./ride-framing.js";
import { updateVehicleEnvironment } from "./vehicle-reflections.js";
import { isChristmas } from "./domain/christmas.js";
import { onDemand } from "./application/on-demand.js";
import { followVariants, holdVariants, isBuilt, markBuilt, variantNow } from "./lit-shader.js";
import { shownMoment } from "./shown-moment.js";
import { followSnow, loadSnow, setSnow, snowMoving } from "./snow.js";
import { snowNear } from "./season.js";
import { navigationWarmup } from "./presentation/navigation-warmup.js";
import { roadTraffic } from "./traffic.js";
import { updateReflection } from "./reflection.js";
import { renderCity, compileCity, linkReady, prepareMotion, loadMovingLayer, sceneSize, cityCollected, cityKept, otherWays } from "./optics.js";
import { wetUniforms } from "./wet-street.js";
import { waterSeen } from "./water-view.js";
import { drawCrowd, forwardCrowd, peopleReady, prepareCompany, sampleCrowd } from "./street-crowd.js";
import { stopLift } from "./islands.js";
import { missedLight, prepareSun, sunDrawnSince, updateSun } from "./sunlight.js";
import { updateCityLight } from "./city-light.js";
import { lineHops } from "./line-hops.js";
import { createMapSelection } from "./application/map-selection.js";
import { createMapFocus } from "./application/map-focus.js";
import { tourButton } from "./presentation/tour-button.js";
import { daylight, inTwilight, sky, twilightTurns } from "./lighting.js";
import { installLook, updateWakes, waveTime } from "./look.js";
import { seaSky } from "./sea-sky.js";
import { loadTerrain, heightAt, surfaceAt, topAt } from "./terrain.js";
import {
  hiddenByBuilding,
  slideEye,
  roofFloor,
  translateGround,
  walkLanding,
} from "./domain/camera.js";
import { fleet, skyline } from "./vehicles.js";
import * as T from "three";
import {
  createElement,
  Search,
  Shuffle,
  Sun,
  Moon,
  Plus,
  Minus,
  LocateFixed,
  X,
  CircleHelp,
  RotateCcw,
  RotateCw,
  Map as MapIcon,
} from "lucide";
import { lampsOnWater, primeStreetField, streetLights, updateStreet } from "./streets.js";
import { landmarks, landmarksAt } from "./landmarks.js";
import { route } from "./path.js";
import {
  build,
  bindTile,
  atCentralStation,
  blocksInView,
  streetPending,
  housesComing,
  partsComing,
  trafficSignals,
  detail,
  suspendStreet,
  roofAt,
  underfoot,
  raceStreetReady,
  freeCameraGround,
  wayGround,
  walkRoof,
  closedAt,
  entranceFloor,
  nearbyObstacles,
  treesNear,
  setDaylight,
  setCityTime,
  crossCity,
  samplesFromAbove,
  housesStand,
} from "./world.js";
import { lookAhead, startHiding } from "./presentation/behind-houses.js";
import { createSkyClock } from "./application/sky-clock.js";
import { skyNote } from "./presentation/sky-note.js";
import { parseHelsinki } from "./domain/helsinki-day.js";
import { recentRide } from "./domain/ride-candidates.js";
import { connect, read, canReplayIntro, replayIntro, history, hasReports } from "./feed.js";
const $ = (q) => document.querySelector(q);
for (const [id, icon] of Object.entries({
  search: Search,
  plus: Plus,
  minus: Minus,
  home: LocateFixed,
  close: X,
  help: CircleHelp,
  region: MapIcon,
  left: RotateCcw,
  right: RotateCw,
}))
  $("#" + id).append(createElement(icon));
const scene = new T.Scene(),
  camera = new T.PerspectiveCamera(mapLens.fov, 1, mapLens.near, 90000);
scene.background = new T.Color("#314b70");

const covered = () => document.body.classList.contains("first") && !document.body.classList.contains("open");
keepPrograms(renderer);
gpu.drawWhatIsThere(renderer, {
  layoutOf, wake: () => wake(),
  minor: ({ material }) => shaders.holds(material),
  views: [scene, terrainLayer, below.scene],
  missed(root) {
    root.overrideMaterial ? missedLight(root.overrideMaterial) : invalidateAerial();
    wake();
  },
});
streetLights(terrainLayer, (meshes) => linkReady(renderer, meshes, camera, mapView.quality, scene), scene);
// Link new materials before they can appear, so no frame waits for a shader.
async function linked(build) {
  const group = new T.Group();
  const result = await build(group);
  await shaders.follow(() => compileCity(renderer, group, camera, mapView.quality, scene));
  scene.add(group);
  return result;
}
const drawRoute = onDemand(async () => {
  const { installRoute } = await import("./route-line.js");
  return linked(installRoute);
}, { needed: Boolean, ready: () => wake() });
streetRegister.load();
// Stops show within 540 m. Their code follows the first picture, or a camera
// that is on its way down.
let stops;
const updateStops = onDemand(async () => {
  stops = await import("./stops.js");
  stops.installStops(terrainLayer);
  return stops.updateStops;
}, { needed: (x, z, range) => range < 900, ready: () => wake() });
// Panes show the street from 155 m on.
let glazing;
const planGlazing = onDemand(async () => {
  glazing = await import("./glazing.js");
  return glazing.planGlazing;
}, { needed: (eye, range) => range <= 155, ready: () => wake() });
// Leave time to paint labels in slices before the title lifts.
shaders.preparing.then(updateStops.prepare);
shaders.opened.then(() => {
  for (const late of [planGlazing, updateVehiclePanel]) late.prepare();
  warmup.beforeReveal({
    covered, sheltersReady: platform.prepare(), company: prepareCompany, sun: prepareSun,
    shelters(x, z) {
      if (platform.shelters?.canPrepare && streetRegister.count)
        platform.shelters.prepareShelters(streetRegister.nearest(x, z));
    },
  });
});
shaders.opened.then(prepareDetailIndex);
shaders.opened.then(warmRoutes);
const receiveCrowd = ({ near, far }) => shaders.follow(async () => {
  const { installCrowd, paintCrowd } = await peopleReady();
  const batches = installCrowd(scene)(near, far);
  await paintCrowd();
  warmup.crowd(batches, covered());
});
const traffic = roadTraffic(scene, skyline, renderer, camera, () => mapView.quality);
build(scene, renderer, camera);
const updateAmbience = installAmbience();
const skyNoise = installLook(scene);
const updateStars = onDemand(async () => {
  const { installStars } = await import("./stars.js");
  return linked(installStars);
},
  { needed: (share) => share > 0, ready: () => wake() });
// Clouds come once the first picture stands, and fade in.
const updateClouds = onDemand(async () => (await import("./clouds.js")).createClouds(renderer), {
  needed: () => shaders.ready && !regional, ready: () => wake(),
});
const paintSeaSky = seaSky(renderer);
let weatherTool, activeWeather;
const updateGulls = onDemand(async () => (await import("./gulls.js")).installGulls(scene), {
  needed: () => daylight.value && camera.position.y < 320,
});
const linkedChristmas = new URLSearchParams(location.search).has("christmas");
const updateChristmas = onDemand(async () => {
  const { christmas } = await import("./christmas.js");
  return linked((group) => christmas(group, linkedChristmas));
}, {
  needed: ({ position: p }, ms) => Math.hypot(p.x - 450, p.z - 550) < 6000 && (linkedChristmas || isChristmas(ms)),
  ready: () => wake(),
});
const switchLight = $("#lighting");
let shownDay;
function dressCity() {
  const day = daylight.value;
  if (day === shownDay) return;
  shownDay = day;
  document.body.classList.toggle("day", day);
  const label = document.createElement("span");
  label.textContent = day ? "Night" : "Day";
  switchLight.replaceChildren(createElement(day ? Moon : Sun), label);
  switchLight.title = day ? "Switch to night" : "Switch to daylight";
  switchLight.setAttribute("aria-label", switchLight.title);
}
const skyClock = createSkyClock({
  now: Date.now,
  fixed(day) {
    // Trees keep today's leaves. Image checks always see summer.
    setDaylight(day, navigator.webdriver ? 0 : Date.now());
    dressCity();
  },
  place(ms) {
    const changed = setCityTime(ms);
    dressCity();
    return changed;
  },
  cross(day) {
    const step = crossCity(day);
    return (t) => {
      const changed = step(t);
      dressCity();
      return changed;
    };
  },
  changed: () => dial?.render(),
});
// Browser automation compares images. Keep its light independent of the
// hour unless the link asks for a sky.
let savedLight = navigator.webdriver ? "night" : "live";
try {
  savedLight = localStorage.getItem("hsl3d-light") ?? savedLight;
} catch {}
function saveLight(mode) {
  try {
    localStorage.setItem("hsl3d-light", mode);
  } catch {}
}
let dial;
// Prepare twilight before anything can lead there.
let twilight, twilightSoon = false;
// A film draws what it needs beforehand, when it does not show.
const mapQuiet = () => !gpu.held && (twilightSoon || covered() || (!document.hidden && !mapFocus.film && !session.follow && !navigating() &&
  dist >= overviewRange && clockRate.rests(performance.now())));
const afterOpening = () => !opening.playing && mapQuiet();
const warm = (quiet, variant) => import("./variant-warmup.js")
  .then(({ warmVariant }) => warmVariant(renderer, scene, camera, quiet, variant))
  .catch(error => console.warn("Shader warmup failed", error));
// Link the winter materials first, then let the snow settle.
let winter = 0;
function snowfall(cover) {
  if (cover === winter) return;
  winter = cover;
  const ready = cover ? loadSnow().then(() => warm(() => true, { ...variantNow(), snow: true })) : Promise.resolve();
  Promise.race([ready, new Promise(resolve => setTimeout(resolve, 3000))]).then(() => {
    if (winter !== cover) return;
    setSnow(cover);
    wake();
  });
}
// Built beside the first pictures, after the city as it is: the vehicles from
// inside, rain, the city from high above, the other light, and where snow is near
// both lights with it. Whatever else has to do with snow is built at rest.
function workAhead() {
  // A phone builds only what it shows. On the owner's iPhone these steps stopped the
  // picture for up to 1.5 s each, on a night without rain. Rain, the other light and
  // snow are built when they come.
  if (compact) return [];
  const { dusk, snow } = variantNow(), prepare = loadSnow, near = snowNear(skyClock.time);
  const light = (dusk, snow, more) => ({ variant: { dusk, snow }, ...more,
    name: (dusk ? "twilight" : "day and night") + (snow ? " with snow" : "") });
  return [
    { name: "rides", prepare: () => models.warmFleet() },
    { name: "rain", prepare: async () => (await import("./precipitation.mjs")).rainSamples({ compact, noise: skyNoise, heightAt: surfaceAt, roofAt }) },
    { name: "the view from above", prepare: samplesFromAbove },
    light(!dusk, snow, { done: () => markBuilt(!dusk) }),
    // For what has arrived since the first time.
    light(!dusk, snow),
    ...near && !snow ? [light(dusk, true, { prepare }), light(!dusk, true, { prepare })] : [],
  ];
}
let snowLeft = !navigator.webdriver;
async function otherSnow() {
  if (!snowLeft || compact) return;
  snowLeft = false;
  await loadSnow();
  const { dusk, snow } = variantNow();
  await warm(afterOpening, { dusk, snow: !snow });
  await warm(afterOpening, { dusk: !dusk, snow: !snow });
}
const prepareTwilight = () => prepareTurn(true);
function prepareTurn(soon, dusk = soon || !inTwilight()) {
  twilightSoon ||= soon;
  twilight ??= warm(mapQuiet, { ...variantNow(), dusk })
    .finally(() => { markBuilt(dusk); twilight = undefined; twilightSoon = false; });
}
// Image checks wait for the exact light instead.
if (!navigator.webdriver) holdVariants((dusk) => prepareTurn(false, dusk));
const query = new URLSearchParams(location.search);
let monitor;
if(query.has("perf"))
  import("./frame-monitor.js").then(({frameMonitor})=>{ monitor=frameMonitor(renderer); });
const tourLight = query.get("flyover");
const crossing = query.get("crossing");
const linkedPlace = placeLink(query);
const replayCrossing = crossing === "day" || crossing === "night";
const ride = replayCrossing ? null : query.get("ride");
const ridePlan = rideFor(ride, query.get("line"));
const rideId = ridePlan?.id;
const session = new Session();
let cabSignal, radioLoading;
function radioReading(v, time) {
  if (cabSignal) return cabSignal(v, time);
  if (!v || radioLoading || !isCoach(v.mode)) return;
  radioLoading = import("./vehicle-radio.js")
    .then(m => { cabSignal = m.cabSignal; })
    .catch(() => setTimeout(() => { radioLoading = null; }, 30000));
}
// A URL can describe both a camera and a planner recovery. Keep the two
// together until the feed supplies a service or user input cancels the link.
const updateToken = query.get("appUpdate");
const launch = replayCrossing || rideId
  ? { update: updateToken, crossing: replayCrossing, view: query.get("view") }
  : null;
const startTour = !launch && (tourLight === "day" || tourLight === "night");
const linkedLight = rideId
  ? query.get("light")
  : replayCrossing ? crossing : startTour ? tourLight : linkedPlace?.light ?? query.get("light");
const linkedSky = query.has("sunset")
  ? parseHelsinki("2026-06-21T21:50")
  : parseHelsinki(query.get("sky") ?? (query.has("aurora") ? "2026-12-24T22:30"
    // The rest of the year the Christmas lights need a December evening.
    : linkedChristmas && !linkedPlace?.light && !isChristmas(Date.now()) ? "2026-12-20T17:00" : null), Date.now());
if (linkedSky !== null) skyClock.set(linkedSky);
else if (query.get("sky") === "live") skyClock.live();
else if (linkedLight) skyClock.fixed(linkedLight !== "night");
// A recorded ride runs in the light of its own hour.
else if (rideId) skyClock.set(ridePlan.departure * 1000);
else if (savedLight === "live") skyClock.live();
else skyClock.fixed(savedLight === "day");
const linkedAurora = query.has("aurora"), linkedSnow = linkedAurora || query.has("snow");
if (linkedSnow) { winter = 1; setSnow(1, true); loadSnow(); }
// The present light stays until the other can show without a long frame.
let turning, afterRender;
const lightChange = () => import("./light-change.js");
switchLight.addEventListener("pointerenter", () => {
  if (!daylight.value && !navigator.webdriver) lightChange().then(m => m.prepareDay(renderer, scene)).catch(() => {});
});
switchLight.onclick = () => {
  const day = !document.body.classList.contains("day"), { mode } = skyClock;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fixed = () => { skyClock.fixed(day); wake(); };
  // A second press takes the first one back.
  const own = turning = turning ? undefined : {};
  switchLight.ariaBusy = !!own;
  if (own) saveLight(day ? "day" : "night");
  else if (mode !== "set") saveLight(mode);
  // Image checks switch at once.
  if (navigator.webdriver) { turning = undefined; switchLight.ariaBusy = false; fixed(); }
  else if (own) lightChange().then(m => m.changeLight({
    renderer, scene, day, fixed,
    wanted: () => turning === own && skyClock.mode === mode,
    rendered: (run) => { afterRender = () => run(calm); wake(); },
    crossing: () => !calm && isBuilt(true),
    cross: () => { skyClock.cross(day, performance.now()); wake(); },
  })).catch(() => { if (turning === own) fixed(); }).finally(() => {
    if (turning !== own) return;
    turning = undefined;
    switchLight.ariaBusy = false;
  });
  wake();
};
const recordingReady = connect(replayCrossing, ridePlan, query.get("from"));
const canvas = $("#overlay"),
  ctx = canvas.getContext("2d");
const compact = compactDevice();
const roadView = new T.Frustum(), roadMatrix = new T.Matrix4();
const budget = pacing(compact, window.__hslTicks);
let nextQuality = budget.ceiling;
// A visit with a title measures what the phone can afford, others remember it
// and look again if that was little. The passes cost up to half a drawing, the
// samples as well.
const pace = (smoothTouch || plainTouch) && import("./presentation/phone-pace.js").then((found) => {
  if (!covered()) affords(found.knownPace());
  return found;
});
function affords(found) {
  budget.limit(found);
  clockRate.afford(found / budget.most);
}
const measurePace = pace && ((shown) => pace.then(({ paceOf }) =>
  paceOf(renderer.getContext(), () => renderCity(renderer, scene, camera, mapView.quality), mapView.quality,
    { most: budget.most, shown, spared: plainTouch ? 2 : mapView.quality < phoneFloor ? 1.5 : 1 })).then(affords).catch(console.warn));
delete window.__hslTicks;
const clockRate = cadence(compact);
const wake = () => clockRate.wake(performance.now());
const sea = marineMap(scene, camera, project, wake);
const viewport = $("#viewport");
const mapView = mountMapViewport({
  root: viewport, renderer, camera, context: ctx, compact, initialQuality: budget.ceiling, wake,
});
let dist,
  targetDist,
  el,
  yaw,
  x,
  z;
const walkObstacles = createWalkSweep();
const walkAccess = createWalkAccess({
  position: () => session.walking && !session.selected && !sprint && { x, z, y: camera.position.y },
  // From the platform of the metro nobody waits for a tram overhead.
  nearby: (x, z) => below.afoot ? [] : streetRegister.nearby(x, z),
  route,
  guidance: () => !trips.active && !search.visible && !notices.visible &&
    movement.hud?.guidance(transitControls.filter),
});
const boarding = createBoarding({
  supersede() {
    navigation.cancel();
    sprint?.close();
    trips.close();
    interruptTour();
  },
  ready: v => readyToBoard(v),
  reachable: walkAccess.reachable,
  prepare(v) {
    models.expectRide(v.mode);
    search.hide();
    const name = names[v.mode] + " " + v.line;
    say(name + " is on its way");
    const done = hops.waiting(v, name) ?? notices.boarding("Boarding " + name + "…");
    return () => {
      say("");
      done();
    };
  },
  enter: enterRide,
});
let regional = false;
let motion;
const atlas = createRegionalMap({
  touch: touchScreen,
  distance: () => dist,
  // The opening looks from high up on a phone, but it is on its way down.
  target: () => opening.playing ? 0 : targetDist,
  clock: () => performance.now(),
  idle: () => !document.hidden && !session.follow && !mapFocus.playing &&
    dist > 1000 && !navigating() && clockRate.rests(performance.now()),
  calm: () => !navigating(),
  load: async (needed, idle) => (await import("./overview.js")).loadOverview($("#atlas"), needed, idle),
  report: error => console.warn("Regional map unavailable", error),
});
const skyChip = $("#clock .sky-chip");
const toggleDial = onDemand(async () => {
  dial = (await import("./presentation/sky-dial.js")).skyDial({
    root: $("#sky-dial"), trigger: $("#clock"), sky: skyClock, now: Date.now,
    wake() {
      // A chosen hour is a visit. Only "Now" becomes the saved preference.
      if (skyClock.mode === "live") saveLight("live");
      wake();
    },
  });
  // First the browser paints the dial. It builds its shaders with the same
  // compiler, and waited 150 ms behind the programs of the city.
  setTimeout(prepareTwilight, 700);
  return dial.toggle;
}, { needed: () => true, retry: 0 });
$("#clock").onclick = () => toggleDial();
const clamp = (a, b, c) => Math.min(c, Math.max(a, b));
const surfaces = {
  terrain: surfaceAt, top: topAt, bare: heightAt, ground: freeCameraGround, roof: roofAt, entrance: entranceFloor,
};
const rig = cameraRig(camera, surfaces);
const streetSchedule = createStreetSchedule();
const openingView = { renderer, camera };
const warmup = navigationWarmup({
  renderer, scene, camera, compact, atlas, signals: trafficSignals,
  template: windowTemplate, field: primeStreetField, stops: (...view) => stops?.primeStops(...view),
  stationReady: atCentralStation, saveData: () => navigator.connection?.saveData,
  cabins: () => models.warmCabins(),
  offered: () => covered() || opening.playing ? undefined : hops.suggestedMode, expect: mode => models.expectRide(mode),
  allowed: () => shaders.complete && !document.hidden && !regional && !navigating() &&
    !mapFocus.playing && !session.follow && !boarding.pending,
  view: () => ({ x, z, distance: dist, now: performance.now(), quality: mapView.quality }),
});
function cutCamera() {
  warmup.cancel();
  rig.cut();
  streetSchedule.invalidate();
}
const mapFocus = createMapFocus(tourButton($("#flyover"), toggleTour));
const interruptTour = mapFocus.interrupt;
function leaveShip() {
  sea.dismiss();
  mapFocus.leaveShip();
}
function home() {
  cutCamera();
  mapFocus.clear();
  stand(homeView);
  session.releaseFollow();
}
home();
// The graphics card was lost and the page had to start over: back to the same place.
Object.assign(gpu, { stand, pose: () => ({ x, z, elevation: el, yaw, distance: dist }) });
if (gpu.view) {
  stand(gpu.view);
  document.body.classList.add("linked");
}
const say = text => { $("#loading").textContent = text; };
const cardClear = workedOff({ queue: renderer.getContext().device.queue, counts: renderer.getContext().counts });
const opening = createOpening(document.body.classList, {
  // First all that follows is up, then the card is through with it.
  busy: () => shaders.following || !cardClear(),
  draw: part => globalThis.hslTitle?.(part),
  end: () => say(""),
  painted: performance.getEntriesByType("paint")[0]?.startTime,
});
shaders.subscribe(opening.report);
// Only then has this browser seen it all.
shaders.subscribe(({ complete }) => {
  if (!complete) return;
  globalThis.hslWarmed?.();
  otherSnow().catch((error) => console.warn("Snow not prepared", error));
});
const blocksHere = arrival(blocksInView);
if (covered()) {
  const [joke, fact] = $("#title small").children;
  const tell = titleNotes((text, truth) => {
    if (fact.textContent !== truth) fact.textContent = truth;
    if (joke.textContent === text) return;
    joke.textContent = text;
    joke.getAnimations().forEach(rise => { rise.currentTime = 0; rise.play(); });
  }, [
    ["buildings", () => !regional && blocksHere.note()],
    ["shaders", () => {
      const { ready, work } = shaders.state;
      return !ready && work && `compiling shaders for ${work.name}, ${work.done} of ${work.total} pieces ready`;
    }],
    ["feed", () => !transit.current.online && "connecting to the live HSL feed"],
  ]);
  const telling = setInterval(() => covered() ? tell(performance.now()) : clearInterval(telling), 200);
}
const selfStart = createSelfStart(document.body.classList, { saveData: () => navigator.connection?.saveData });
function playTour() {
  leaveShip();
  cutCamera();
  mapFocus.play();
}
if (startTour) playTour();
function toggleTour() {
  const { film, playing, paused } = mapFocus;
  steer("pan");
  if (film) return interruptTour();
  if (playing) return mapFocus.pause();
  resetSelection();
  search.hide();
  notices.close();
  if (paused) return playTour();
  openFilm();
}
// `alone`: nobody asked for it.
function openFilm(alone = false) {
  navigation.open(() => import("./presentation/film.js"), ({ openFilm }) => {
    if (alone && document.body.classList.contains("touched")) return;
    leaveShip();
    mapFocus.show(openFilm({
      viewport, route, stand, cut: cutCamera, stop: interruptTour, night: () => !daylight.value, names, colors,
      roof: (a, b) => roofAt(a, b, false), ground: topAt, terrain: surfaceAt, cabin: (mode) => models.cabinLinked(mode), trees: treesNear, posts: nearbyObstacles, underfoot, standing: raceStreetReady, stops: streetRegister,
      drawn: (run) => { afterRender = run; wake(); }, compact, renderer, scene, camera, quality: () => mapView.quality, alone,
    }));
  }, () => alone || popup("The film is unavailable. Try again."));
}
const instruments = mapInstruments($("#north svg"), $("#tilt"), $("#scale"));
const walkLens = new WalkLens();
const rideLens = new RideLens();
const flyCamera = new FlightCamera({
  ground: freeCameraGround, roof: roofAt, walkRoof, entrance: entranceFloor, regionalStart,
});
const orbit = {
  get x() { return x; },
  get z() { return z; },
  get yaw() { return yaw; },
  set yaw(angle) { yaw = angle; },
  get elevation() { return el; },
  set elevation(angle) { el = angle; },
  get distance() { return dist; },
  set distance(value) { dist = value; },
  get targetDistance() { return targetDist; },
  set targetDistance(value) { targetDist = value; },
  shift(dx, dz) { x += dx; z += dz; },
};
const cameraInput = createCameraInput({
  session, viewport: mapView, walk: walkLens, ride: rideLens, fly: flyCamera,
  now: () => performance.now(), gestureWork, zoomWork, moveGround,
  shipTracked: () => mapFocus.tracking,
  lookedAround: () => hops.lookedAround(),
  motion: () => motion,
  orbit,
});
const { targets } = cameraInput;
const navigation = createNavigation();
const rides = createRideSelection({
  session, boarding, navigation,
  online: () => transit.current.online,
  prepareSelection(vehicle) {
    leaveShip();
    overlay.clear();
    search.finder?.clear();
    if (vehicle) mapFocus.clear();
  },
  stopSteering: () => steer("pan"),
  publish: syncRide,
});
const { selectVehicle, trackCamera, untrack } = rides;
let buried = false;
const rideControls = installRideControls({session, touchScreen, trackCamera, leave: () => selectVehicle(null)});
const rideExit = ridePanelResource({
  load: () => import("./ride-exit.js"),
  install: ({ installExit }) => installExit({
    rideControls,
    state: () => {
      const ride = session.stopRide;
      const v = ride && session.observed;
      const rows = v ? streetRegister.nearby(v.x, v.z) : [];
      return { v, ride, request: session.request, passenger: session.passenger, ...serviceState(), cars: platform.cars, rows, history, board, frame: renderer.info.render.frame };
    },
    route,
    clear: (a,b) => {
      const y = freeCameraGround(a, b, camera.position.y) + walkingProfile.eyeHeight;
      return roofFloor(a,b,walkRoof,y,freeCameraGround) <= y;
    },
    island: stopLift,
    walk: point => {
      used("alight");
      steer("walk", session.stopRide);
      x = point.x;
      z = point.z;
      yaw = point.yaw;
      if (point.onward) {
        if (transitControls.filter !== point.onward.mode) transitControls.select("");
        onward = point.onward;
        yaw = 0;
        walkLens.faceStop(true);
      }
      wake();
    },
  }),
  refresh: panel => panel.refresh(),
  clear: panel => panel.reset(),
  failed: error => console.warn("Stop exit unavailable", error),
});
function syncRide({ selectionChanged, chasingChanged, enteredRide, options }) {
  // Hide the previous line and actions until the new selection is sampled.
  if (selectionChanged) vehiclePanel?.hide();
  rideLens.centre();
  if (enteredRide) {
    used("ride");
    if (session.seated) used("board");
    used(session.mode);
  }
  if (chasingChanged || (selectionChanged && session.chasing)) travel.clear();
  camera.userData.riding = session.chasing;
  rideControls.render(options);
  rideExit.sync(session.stopRide);
  if (session.follow) {
    ({ targetDist, el, yaw } = rideCut(session.request, session.pose, mapView.width, mapView.height, yaw));
    if (motion) dist = targetDist;
  }
}
const overlay = createMapOverlay({
  ctx, screen, stopLift,
  obscured: v => hiddenByBuilding(camera.position, v.x, topAt(v.x,v.z)+4, v.z, roofAt),
});
const entry = createRideEntry(navigation, replayIntro, launch);
const transit = createTransitFrame({
  read, entry, boarding, session, crossing: replayCrossing, arrive,
});
const { serviceState } = transit;
function arrive(arrival) {
  if (arrival.kind === "intro") board(arrival.vehicle, "intro");
  else if (arrival.kind === "link") {
    if (arrival.vehicle) {
      selectVehicle(arrival.vehicle, { view: arrival.view });
      dist = targetDist;
    } else popup("This ride is unavailable in the recording.");
    restoreLink(arrival.update);
  }
}
const mac = /Mac/.test(navigator.platform);
const notices = installMapNotices({
  panel: $("#source"), help: $("#help"), status: $("#status"),
  session, mac, steer, countsControl,
  source: () => rideId ? "recording" : replayCrossing ? "crossing" : transit.current.online ? "live" : "replay",
  onOpen() {
    navigation.cancel();
    boarding.cancel();
    search.hide();
    sea.dismiss();
  },
});
const popup = notices.message;
const tellQuiet = quietFeed((text, label) => notices.suggest(text, label, recordedEvening));
let vehiclePanel;
const updateVehiclePanel = onDemand(async () => {
  const { installVehiclePanel } = await import("./presentation/vehicle-panel.js");
  vehiclePanel = installVehiclePanel(session, { touchScreen, navigation, history, route, popup });
  return vehiclePanel.update;
}, { needed: () => session.selected, ready: () => wake() });
const search = installSearchPanel({
  root: $("#finder"), trigger: $("#search"), navigation,
  onShow() {
    boarding.cancel();
    notices.close();
  },
  onToggle() {
    sea.dismiss();
    used("search");
  },
  async create(panel) {
    const { createFinder } = await import("./finder.js");
    return createFinder({
      panel,
      navigation,
      cities, colors, limits, project, goToPlace, board,
      myLocation, showStationBoard,
      walkingStops: () => session.walking && !sprint && movement.hud ? streetRegister.nearby(x,z) : [],
      walkTo(row, line) {
        if (!session.walking || sprint || !movement.hud) return;
        if (transitControls.filter !== row.mode) transitControls.select("");
        movement.hud.walkTo(row, line, transit.current.online);
        wake();
      },
      state: () => ({ ...serviceState(), x, z, w: mapView.width, h: mapView.height, history }),
      followService,
    });
  },
});
const transitControls = installTransitControls({
  nav: $("nav"), status: $("#status"), clock: $("#clock time"), station: $("#station-board"),
  openBoard: showStationBoard,
  change(mode) {
    // A view filter must not terminate a ride, an in-flight boarding,
    // a walking route or a followed ship. Only retire a hidden inspection.
    if (mode && session.selected && !session.follow && !boarding.pending && session.mode !== mode)
      selectVehicle(null);
    else {
      navigation.cancel();
      overlay.clear();
    }
    wake();
  },
});
function resetSelection() {
  transitControls.select("");
  selectVehicle(null);
}
rideControls.render();
recordingReady.then(service => {
  entry.loaded(service);
  if (ride && !ridePlan) popup("This ride is unavailable in the recording.");
}, error => {
  console.error(error);
  entry.loaded();
});
$("#region").onclick = () => {
  steer("pan");
  mapFocus.clear();
  selectVehicle(null);
  travelTo({ x: -2800, z: -7800, distance: 30000, yaw: 0, elevation: overheadPitch });
};
$("#home").onclick = () => {
  steer("pan");
  mapFocus.clear();
  resetSelection();
  travelTo(homeView);
};
function fly(view) {
  if (!motion?.voyage(view)) return false;
  const eye = eyeOf(view);
  landmarksAt(eye);
  models.heads(eye);
  return true;
}
function travelTo(view) {
  if (fly(view)) return;
  cutCamera();
  stand(view);
}
function stand(view) {
  ({ x, z, elevation: el, yaw, distance: dist } = view);
  targetDist = dist;
}
const cameraControls = installCameraControls($, {
  input: cameraInput, steer: descend,
  tilt() {
    steer("pan");
    if (session.chasing) untrack();
    if (regional) targetDist = 1800;
    cameraInput.nudge(0, el - (overheadView(el, regional) ? obliquePitch : overheadPitch));
  },
});
// Commit the resolved observation directly. Clearing the filter must not
// publish a second, empty selection or look the vehicle up again by ID.
function revealService(v, options) {
  if (transitControls.filter) transitControls.select("");
  selectVehicle(v, options);
}
function followService(v) {
  revealService(v, { view: "follow" });
}
$("#follow").onclick = () => {
  if (session.follow) return untrack();
  if (session.observed) trackCamera("follow");
};
const travel = travelKeys();
const destination = {x:0, z:0};
const foot = {x:0, y:0, z:0};
let sprint, onward;
const movement = movementFeatures({
  touch: touchScreen, viewport, scene, ground: wayGround, roof: walkRoof,
  loadHud: () => import("./walk-hud.js"),
  loadStick: () => import("./touch-stick.js"),
  loadBoards: () => import("./departures.js"),
  position: () => transit.current.online && !search.finder?.watchingStop && { x, z },
  failed(feature, error) {
    console.warn("Movement feature unavailable", feature, error);
    if (feature === "stick") popup("Movement stick unavailable. Switch to Pan and try again.");
    if (feature === "hud") popup("Walk controls unavailable. Switch to Pan and try again.");
  },
});
const travelControls = {
  get mode() { return session.view; },
  get distance() { return dist; },
  get stick() { return movement.stick; },
  turn(left, up) { (motion?.spin ?? cameraInput.turnView)(left, up); },
  move(right, back) { (sprint ? stepAway : motion?.push ?? stepAway)(right, back); },
};
function stepAway(right, back) {
  if (session.view === "fly") flyCamera.move(yaw, el, right, back, regional);
  else if (sprint && movement.stick?.active) sprint.stick(right, back, moveGround);
  else moveGround(right, back);
}
const walkEye = {x:0, y:0, z:0};
function obscured(a,b) {
  return hiddenByBuilding(walkEye, a, freeCameraGround(a, b, walkEye.y) + 2, b, walkRoof);
}
function walkSurvey(feed) {
  const result = walkAccess.survey(feed);
  if (!result || result.options.length) return result;
  walkEye.x = x;
  walkEye.z = z;
  walkEye.y = freeCameraGround(x, z, camera.position.y) + walkingProfile.eyeHeight;
  return { ...result, lastExit: session.lastExit, blocked: obscured };
}
function faceStop(angle, path) {
  if (!session.walking || sprint || session.selected || trips.active) return;
  yaw -= angle;
  walkLens.faceStop(path);
  wake();
}
function getOn(offer) {
  const v = walkAccess.resolve(offer, transit.current);
  if (!v) return;
  if (!seats(v)) return followService(v);
  board(v, hops.continuing(session.lastExit, transit.current.online) ? "transfer" : "walk", offer.station);
}
// From above, Walk first comes down to the pavement.
function descend(mode) {
  // Already on foot: see walk-hud.js.
  if (mode === "walk" && session.walking && !sprint) {
    movement.hud?.toggleDashboard();
    return wake();
  }
  if (mode !== "walk" || regional || !motion?.descend(walkRoof, steer)) steer(mode);
}
function takeOver() {
  if (motion?.flying) leaveShip();
  motion?.stop();
}
function steer(mode, exit) {
  motion?.stop();
  const enabled = mode !== "pan", onFoot = mode === "walk";
  navigation.cancel();
  boarding.cancel();
  if (enabled) leaveShip();
  if (!onFoot) sprint?.close();
  if (session.steering === enabled && session.walking === onFoot) return;
  const pose = navigationPose(mode, session, targets, sightline(camera), surfaces, {
    x, z, yaw, elevation: el, distance: dist, regional,
  });
  if (enabled) {
    interruptTour();
    if (onFoot || session.follow) selectVehicle(null);
    mapFocus.clear();
    used(mode);
  } else travel.clear();
  ({ x, z, yaw, elevation: el, distance: dist } = pose);
  targetDist = dist;
  session.navigate(mode, exit);
  onward = undefined;
  movement.setMode(mode);
  cutCamera();
  cameraControls.render(mode);
}
function positionFly() {
  const focus = flyCamera.resolve(camera.position, yaw, el);
  x = focus.x;
  z = focus.z;
  el = focus.elevation;
  dist = targetDist = focus.distance;
}
function moveGround(dx, dy) {
  if (mapFocus.tracking && (dx || dy)) leaveShip();
  if (sprint?.locked) return;
  session.releaseFollow();
  destination.x = x;
  destination.z = z;
  translateGround(destination, yaw, dx, dy);
  if (session.walking) {
    foot.x = x;
    foot.y = freeCameraGround(x, z, camera.position.y) + walkingProfile.eyeHeight;
    foot.z = z;
  }
  const safe = session.walking && slideEye(
    foot, destination.x, destination.z, walkRoof, entranceFloor,
    // Trams and poles of the street are in nobody's way below it.
    deepFloor(x, z, foot.y) > -Infinity ? null : walkObstacles(
      foot, destination, transit.current.actors, transitControls.filter,
      platform.cars, streetRegister.nearby(foot.x, foot.z),
    ),
    freeCameraGround,
  );
  x = safe ? safe.x : destination.x;
  z = safe ? safe.z : destination.z;
}
installMapActivity(window, {
  wake: () => { warmup.cancel(); wake(); },
  cancelNavigation(event) {
    navigation.cancel();
    if (event.target === canvas) takeOver();
  },
  cancelBoarding: boarding.cancel,
  interruptTour, resetCameraInput,
  closeTrips: () => trips.close(),
});
const mapSelection = createMapSelection({ session, navigation, feed: serviceState });
const gestures = installMapGestures(canvas, {
  mac, session,
  view: mapView, targets,
  actions: {
    ...cameraInput.gestures, tap: tapMap,
    captureTap(e) {
      return opening.playing ? undefined : mapSelection.capture(overlay.capture(
        mapView.localX(e), mapView.localY(e), e.pointerType === "touch",
      ));
    },
    start() {
      search.hide();
      notices.close();
    },
    hover(event) {
      const target = hit(event);
      canvas.style.cursor = target ? "pointer" : "grab";
      const hint = target?.kind === "route-stop" ? target.stop[2] + " · Watch stop" : "";
      if (canvas.title !== hint) canvas.title = hint;
    },
  },
});
function resetCameraInput() {
  movement.hud?.releaseGuide();
  gestures.reset();
  cameraInput.reset();
  travel.clear();
}
const mapLoop = mountMapLoop({
  clock: clockRate, budget, targetRate: requestedRate, render: frame, held: () => renderer.getContext().behind(),
  idle() { if (!regional) bindTile(renderer, camera, true); },
  pause() {
    warmup.cancel();
    stops?.cancelStopLabels();
    movement.suspend(true);
    resetCameraInput();
    sprint?.pause();
  },
  resume() {
    mapView.sync();
    movement.suspend(false);
    // Give the worker a full reconnect window after each suspension.
    session.resume(performance.now());
    wake();
  },
});
function inspectStop({ offer: { service }, group, current }) {
  return navigation.open(search.load, finder => {
    if (current()) finder.inspect(group, service.mode, service.line, current);
  }, () => popup("Stop data unavailable. Try again."));
}
function hit(e) {
  return overlay.hit(mapView.localX(e), mapView.localY(e), e.pointerType === "touch");
}
function shielded(eye, p) {
  return hiddenByBuilding(eye, p.x, p.y, p.z, roofAt);
}
function followShip(request) {
  goToPlace(request.x, request.z, request.distance, request.yaw, request.elevation);
  mapFocus.follow(request);
  wake();
}
function tapMap(e, press) {
  const target = mapSelection.resolve(press);
  switch (target?.kind) {
    case "route-stop":
      if (!trips.active) return inspectStop(target);
      return;
    case "pole":
      if (search.finder?.map === target.map) return search.finder.pick(target.pole);
      return;
    case "vehicle":
      trips.close();
      return selectVehicle(target.vehicle);
    case "unavailable":
      return popup("Service changed or unavailable. Tap a current marker.");
    case "background":
      if (!regional && !mapFocus.tracking && (!trips.active || trips.water) && !sprint &&
          sea.inspect(mapView.ndcX(e), mapView.ndcY(e), shielded, followShip)) return;
      if (!trips.active) selectVehicle(null);
  }
}
function showStationBoard(event) {
  const button = event.currentTarget;
  return navigation.open(() => import("./rail-board.js"), ({ openRailBoard }) => {
    if (!button.isConnected || !button.getClientRects().length) return;
    openRailBoard((...view) => {
      search.hide();
      search.finder?.clear();
      goToPlace(...view);
    });
  }, () => popup("Station board unavailable. Try again."), button);
}
function myLocation() {
  const ride = session.follow && session.pose;
  const point = ride || (session.steering && !session.walking ? flyCamera.eye : { x, z });
  const source = ride ? ride.mode + " " + ride.line : session.walking ? "on foot" : session.steering ? "below camera" : "map centre";
  return { x: point.x, z: point.z, name: "My location · " + source };
}
function goToPlace(a, b, d, angle, elevation, aim, indoors) {
  steer("pan");
  resetSelection();
  if (indoors) {
    const arrive = (...pose) => {
      [x, z, yaw, el] = pose;
      cutCamera();
      wake();
    };
    steer("walk");
    if (indoors === "mouth") return arrive(a, b, angle, elevation);
    // Until the hall is there one waits before its doors, and goes in unless
    // one has walked on meanwhile.
    arrive(doorstep.x, doorstep.z, doorstep.yaw, doorstep.elevation);
    return onceOpen(() => {
      if (session.walking && yaw === doorstep.yaw && Math.hypot(x - doorstep.x, z - doorstep.z) < 3) arrive(a, b, angle, elevation);
    });
  }
  mapFocus.place(a, b, aim);
  travelTo({ x: a, z: b, distance: d, yaw: angle ?? yaw, elevation: elevation ?? (angle === undefined ? obliquePitch : 0.39) });
}
const shuffle = search.shuffle;
shuffle.prepend(createElement(Shuffle));
function readyToBoard(v) {
  const profile = vehicleProfiles[v.mode];
  return interiorReady(profile, models.cabinLinked(v.mode)) &&
    (profile.deck ? models.deckReady(v.mode) : !streetPending(v.x, v.z));
}
const backLive = $("#back-live");
backLive.onclick = () => {
  if (!session.returnLive(transit.current.connected, boarding.pending)) return;
  onward = undefined;
  wake();
};
const hops = lineHops($("#hop"), names, offer => {
  if (offer.replay) {
    entry.introduce();
    wake();
    return;
  }
  const v = resolveOffer(offer, serviceState());
  if (v && recentRide(v, transit.second) && !boarding.pending) board(v, "hop");
}, canReplayIntro, touchScreen);
function board(service, origin = "direct", station) {
  const accepted = boarding.begin(service, transit.current, origin, performance.now(), station);
  if (accepted) wake();
  return accepted;
}
function surpriseRide() {
  if (boarding.surprise(transit.current, session.observed, performance.now())) return wake();
  if (boarding.pending) return;
  if (shuffle.hidden || !search.visible) popup("No moving services near central Helsinki right now.");
  else $("#shuffle small").textContent = "No nearby rides yet · Try again";
}
function enterRide(v, options) {
  const { pass, onFoot } = options;
  if (pass) hops.boarded(v, transit.current.online, transit.second, onFoot);
  cutCamera();
  revealService(v, { ...options, view: "passenger" });
  search.hide();
  notices.close();
  dist = targetDist;
}
shuffle.onclick = surpriseRide;
const tripsButton = $("#trips");
const weather = create => weatherTool ??= create({
  skyNoise, scene, camera, renderer, heightAt: topAt, roofAt, daylight, compact, wake,
  live: () => transit.current.online,
  attach: tool => { activeWeather = tool; },
  snowfall, shown: shownMoment,
});
const trips = createSideTrips({
  navigation, boarding, search, session, transit, trigger: tripsButton,
  load: () => import("./excursions.js"),
  board, follow: followService,
  dismissForeground() {
    sea.dismiss();
    sprint?.close();
    notices.close();
    interruptTour();
  },
  failed(error) {
    console.error(error);
    popup("Side trips could not load. Try again.");
  },
  adapters: () => ({
    weatherBounds: limits,
    weather,
    myLocation, history,
    sprint(run) {
      sprint = run;
      if (run) {
        walkLens.reset();
        travel.clear();
        wake();
      }
    },
    sea: {
      ...sea, pin: screen, eye: camera.position,
      track: followShip,
      leaveShip,
    },
    state: () => ({ ...serviceState(), observed: session.observed, w: mapView.width, h: mapView.height }),
    project: (a,b) => screen(a,b,5),
    view: (...place) => {
      goToPlace(...place);
      wake();
    },
    walk: (a, b, angle, lens) => {
      if (!lens) trips.close();
      resetSelection();
      steer("walk");
      if (lens) walkLens.reset(lens);
      x = a;
      z = b;
      yaw = angle;
      cutCamera();
      wake();
    },
    board: surpriseRide,
    sky() {
      trips.close();
      toggleDial(true);
    },
  }),
});
tripsButton.onclick = () => trips.open();
$("#punch").onclick = () => trips.open({ kind: "ticket" });
installMapKeyboard(window, {
  session,
  travel,
  actions: {
    dismiss: () => dismissMap({
      navigation, boarding, notices, search, sea, sprint, trips,
      session, interruptTour, steer, selectVehicle,
    }),
    search: search.focus,
    inTrips: () => !!trips.active,
    panelOpen: () => search.visible || notices.visible,
    walkCode: key => movement.hud?.enterCode(key),
    rideControl: action => rideExit.active?.control(action),
    hop() {
      if (!$("#hop").getClientRects().length) return false;
      $("#hop").click();
      return true;
    },
    boardNearby: () => !sprint && movement.hud?.boardNearest(),
    exitRide: () => rideExit.active?.exit(),
    manual() {
      navigation.cancel();
      boarding.cancel();
      interruptTour();
      takeOver();
    },
    steer(mode) {
      notices.close();
      steer(mode);
    },
    trips: trips.open,
    surprise: surpriseRide,
  },
});
const vector = new T.Vector3();
function screen(x, z, y = 4, out = {}) {
  vector.set(x, regional ? 0 : topAt(x, z) + y, z).project(camera);
  out.x = ((1 + vector.x) * mapView.width) / 2;
  out.y = ((1 - vector.y) * mapView.height) / 2;
  out.visible = vector.z < 1 && vector.z > 0;
  return out;
}
const platform = createStreetPlatform({
  sampleCars: traffic.sample,
  history, height: topAt, ground: freeCameraGround, closed: closedAt,
  shelterHeight: (x, z) => topAt(x, z) + stopLift(x, z),
});
const linkedWeather = linkedAurora ? "frost" : linkedSnow ? "snow" : ["rain", "fog", "shower"].find((key) => query.has(key));
if (linkedWeather)
  import("./weather-link.js").then(m => weather(m.weatherWithBadge).select(linkedWeather));
const models = fleet({
  scene, renderer, card: $("#portrait"),
  receiveCrowd, receiveCars: traffic.prepare,
  doors: platform.doors, wheels: platform.wheels, quality: () => mapView.quality,
  ready: () => wake(),
});
const street = {};
let resting = false, seatedBefore = false;
// The moving stair under a walker, as metres a second.
const stairs = () => session.walking && !sprint ? carried(x, z, camera.position.y) : undefined;
function requestedRate(now) {
  if (travel.active && (mapFocus.playing || trips.active)) travel.clear();
  const moving = snowMoving() || skyClock.moving || !!turning || (session.walking && movement.hud?.holdingGuide) || mapFocus.sailing || motion?.moving || sprint?.running || travel.active || !!stairs() || movement.stick?.active || mapFocus.playing || opening.moving || session.follow || gestures.active ||
    Math.abs(dist-targetDist) > .001 * dist || navigating(now);
  resting = clockRate.rests(now, moving);
  return clockRate.rate(now, moving, dist);
}
// @ride setup
function frame(now, elapsed, targetRate, rate) {
  // A new size empties the canvas, so it has to come before the drawing.
  if (nextQuality !== mapView.quality && !navigating()) mapView.setQuality(nextQuality);
  const { width: w, height: h, quality } = mapView;
  // @frame begin
  monitor?.begin(now, targetRate);
  // One animation instant for the ferry camera, vehicle poses,
  // reflections, terrain and sky, regardless of pass order.
  waveTime.value = now * 0.001;
  skyClock.sample(now);
  followSnow(now, scene, camera, linkedAurora);
  followVariants();
  dial?.render();
  const chip = skyNote(skyClock, transit.current.time * 1000, daylight.value, linkedSnow && winter === 1);
  if (skyChip.textContent !== chip) skyChip.textContent = chip;
  updateStars(regional ? 0 : sky.skyParams.value[3], sceneSize(renderer).height, camera);
  gestures.step(elapsed);
  if (session.walking && movement.hud?.heldPointer != null) movement.hud.followGuide(now, elapsed, motion?.push ?? moveGround,
    movement.stick?.active || travel.active || gestures.active || sprint || trips.active || session.selected || search.visible || notices.visible);
  if (travel.active || movement.stick?.active) {
    gestureWork(now);
    travel.step(elapsed, travelControls);
  }

  const along = stairs();
  if (along) {
    // Not farther than a walker's step after a pause, so that nobody lands beyond the end.
    const seconds = Math.min(0.1, elapsed * 0.001);
    x += along[0] * seconds;
    z += along[1] * seconds;
  }

  const shot = opening.sample(now, regional || blocksHere.stands());
  // The test of ?report=parts holds the camera and the quality.
  if (!gpu.held && selfStart(now)) openFilm(true);
  if (shot) {
    ({ distance: dist, elevation: el, yaw } = shot);
    targetDist = dist;
  } else if (motion?.flying) motion.step(elapsed);
  else if (mapFocus.film) targetDist = dist;
  else if (mapFocus.playing) {
    const shot = mapFocus.sampleTour(now, atCentralStation(), document.hidden, w, h);
    // Fly to the first picture. The tour waits until the camera is there.
    if (shot && !(mapFocus.fresh && fly(shot))) stand(shot);
  } else if (motion) motion.step(elapsed);
  else dist += (1 - Math.exp(-11.9 * Math.min(.09, elapsed * .001))) * (targetDist - dist);
  if (session.view === "fly") positionFly();
  const sampling = streetSampling({
    distance: dist, elevation: el, resting, regional, planes: roadView.planes,
    pending: entry.pending || boarding.pending, selected: session.selected,
    exploring: trips.active || search.visible,
  });
  const idleLocal = !sampling.moving;
  // @frame feed
  // `sampling` says 0 for the distance when every vehicle is wanted. How far
  // the eye is decides how often each of them is planned.
  const { feed, vehicle: v, waitingChanged, lost } = transit.sample(now, {
    x, z, ...sampling, ferry: sea.ferry, eye: { x, z, distance: dist, pinned: session.selected },
  });
  const { vehicles, online, time: feedTime } = feed;
  const feedSecond = transit.second;
  const take = mapFocus.film?.sample(now, feed, w, h);
  if (take) stand(take);
  // Advance the followed hull once, before the camera and reflection passes.
  const trackingShip = mapFocus.tracking;
  if (trackingShip) {
    sea.update(now, vehicles, online, regional, x, z);
    const hull = mapFocus.sampleShip(now, regional || dist >= regionalStart);
    if (hull && motion?.flying) motion.follow(hull.track);
    else if (hull) {
      x = hull.track.x;
      z = hull.track.z;
      dist = Math.max(dist, hull.minRange);
      targetDist = Math.max(targetDist, hull.minRange);
    }
  }
  if (!motion?.flying) mapFocus.moved(x, z);
  monitor?.mark('feed');
  // @frame camera
  if (lost) {
    const message = rides.retire(lost);
    if (message) popup(message);
  }
  if (session.buried !== buried) {
    buried = session.buried;
    if (session.chasing && v?.surfaced === false) {
      trackCamera("follow");
      popup("The ride ends here for now.");
    } else rideControls.render();
  }
  // A held pose is visual only. Sound, traffic and boarding must not
  // treat the last camera position as a fresh transit observation.
  const { filter } = transitControls;
  const inRange = session.display(feed.draw, filter);
  hops.update(feed.actors, feedSecond, online, x, z, filter, session.seated && v,
    !!(boarding.pending || session.held || session.steering || (session.selected && !session.seated) || regional ||
      mapFocus.playing || mapFocus.subject || trips.active || sprint?.running),
    session.lastExit);
  const showLive = session.canReturnLive(feed.connected, boarding.pending);
  if (backLive.hidden === showLive) backLive.hidden = !showLive;
  transitControls.update(now, feed, session);
  tellQuiet(now, feed, covered() || opening.playing || mapFocus.playing || !!session.selected || session.walking ||
    search.visible || notices.visible || trips.active || document.hidden);
  const activePath = route(v);
  const ride = session.request;
  const priority = radioReading(online && ride?.radio ? session.observed : null, feedTime);
  // Read the HUD and physical instrument screens from the same feed sample.
  const tick = Math.floor(now / 250);
  if (v) {
    if (session.follow) {
      yaw = rideBearing(ride.bearing, v, yaw, targetDist, w, elapsed * 0.001, nearbyObstacles, roofAt, motion);
      ({ x, z } = rideAnchor(ride, v));
    }
    // Refresh immediately across a feed gap even inside a single tick.
    if (waitingChanged) rideControls.render();
    if (ride?.stops) rideExit.active?.refresh(waitingChanged ? undefined : tick);
    updateVehiclePanel(tick, feedSecond, activePath, priority);
  }
  x = clamp(x, limits[0] + 100, limits[1] - 100);
  z = clamp(z, limits[2] + 100, limits[3] - 100);
  const enabled = atlas.update(x, z, yaw, w, h, idleLocal);
  if (enabled !== regional) {
    regional = enabled;
    if (regional) stops?.cancelStopLabels();
    document.body.classList.toggle("regional", regional);
  }
  // Compose above the vehicle panel without moving the tracked ground point.
  // A film can sit in a vehicle as well. Nobody has chosen that one.
  const seat = mapFocus.film?.aboard, carriage = seat && vehicles.find(({ id }) => id === seat), rider = carriage || v;
  const mount = carriage ? activeMount(rideView(carriage.mode, "passenger"), 0, models.cabinLinked(carriage.mode)) :
    activeMount(ride, dist, session.inside && v && models.cabinLinked(v.mode));
  const seated = !!mount?.interior, aboard = seated || seatedBefore;
  seatedBefore = seated;
  camera.userData.cabin = seated && mount.sheltered;
  document.body.classList.toggle("coming", !seated && session.inside);
  if (session.walking) {
    const landing = walkLanding(x, z, walkRoof, freeCameraGround, camera.position.y);
    if (landing === false) {
      steer("fly");
      popup("No open ground nearby. Try Walk over a street or square.");
    } else if (landing) {
      x = landing.x;
      z = landing.z;
    }
  }
  const view = rig.place({
    session, targets, mount, vehicle: v, subject: mapFocus.subject, regional,
    travelling: mapFocus.tracking || mapFocus.playing || opening.playing || motion?.flying,
    x, z, yaw, distance: dist, targetDistance: targetDist, elevation: el, pitch: mapPitch(el, dist),
    width: w, height: h, time: waveTime.value, elapsed: elapsed * .001, motion,
    film: mapFocus.film?.lens,
  });
  ({ x, z, yaw } = view);
  const { range, cab, bearing } = view;
  if (seated && !carriage) models.lean(camera);
  transitControls.place(x, z, dist, !!session.selected || regional || mapFocus.playing);
  if (session.walking) {
    movement.hud?.update(now, x, z, yaw, walkSurvey, getOn, faceStop, history, feed);
    if (onward && movement.hud) {
      movement.hud.walkTo(onward.row, onward.line, online);
      onward = undefined;
    }
  }
  monitor?.mark('camera');
  // @frame tiles
  // A long way from the open air a metro needs no street above it.
  const city = !regional && !cityWaits();
  const underTitle = opening.playing && covered();
  const work = streetSchedule.sample(now, session, regional, idleLocal, dist);
  if (work.rideCut) rideUploadCut(now);
  // @ride scheduled
  if (work.tiles) {
    if (!city) suspendStreet(renderer, now, x, z);
    else detail(x, z, quality, dist, camera, renderer, mapFocus.film?.ahead ??
      (opening.playing && x === homeView.x ? landing(camera, homeView, streetRadius(quality, gpu.less)) : undefined), underTitle);
  }
  monitor?.mark('tiles');
  // @frame hud
  instruments(bearing, overheadView(el, regional), range, h,
    regional ? mapLens.fov : camera.fov);
  if (!regional) monitor?.gpu();
  // @ride passes
  let cars, pedestrians, panes = false;
  if (city) {
    // @ride focus
    streetFocus(street, x, z, range, camera.position);
    street.preparing = underTitle;
    // @frame stops
    updateStops(street.x, street.z, street.range, underTitle ? openingView : undefined);
  }
  const localRange = regional ? Infinity : street.range;
  const transferStops = localRange < crowdRange
    ? streetRegister.nearby(street.x, street.z)
    : undefined;
  platform.sample(feed, now * 0.001, localRange, transferStops);
  if (city) {
    // @ride signals
    trafficSignals.update(street.x, street.z, street.range, platform.clock);
    // Include offscreen actors only on frames that redraw a visible pane.
    roadView.setFromProjectionMatrix(roadMatrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    // Before people and lamps ask what is hidden: a house that goes hides nothing from this picture on.
    lookAhead(camera.position, terrainLayer, sceneryVersion(), housesStand(), now, { x, z });
    // @ride glazing
    // No pane is seen from below the street, and none is drawn there.
    const mirrorView = below.deep ? null : planGlazing(camera, dist, quality, now);
    panes = !!mirrorView;
    // @frame crowd
    // Whoever is not seen is worked out less often.
    platform.view = crowdSight(camera.position, roadView, mirrorView);
    const crowd = sampleCrowd(street, now * 0.001, platform);
    // @frame traffic
    // @ride cars
    cars = platform.resolve(crowd, session.walking ? camera.position : null);
    // @frame streetdraw
    pedestrians = crowd.actors;
    drawCrowd(crowd, {
      fineRange: walkerDetailRange(sceneSize(renderer).height, camera.projectionMatrix.elements[5]),
      eye: camera.position, frustum: roadView, mirrorView, filter, pinned: v, benchVisible: (row) => stops?.benchVisible(row), date: skyClock.time,
      riders: traffic.riders(camera.position),
      umbrellas: activeWeather?.prepareCrowd(now, online),
    });
    traffic.draw(cars, street, camera.position, roadView, mirrorView);
  }
  // @ride sound
  updateAmbience(now, camera, {
    vehicles: feed.actors, cars, pedestrians, regional, mount, aboard: mount && rider, roofAt, underfoot,
    walking: session.walking, clock: platform.clock,
    ride: session.announcementRide, stop: rideExit.active?.nextStop, weather: activeWeather, scene: mapFocus.film?.shot, metro: below.ride ?? below.place,
  });
  // @frame lights
  if (city) updateStreet(street.x, street.z, street.range, quality, sceneSize(renderer).height, camera.position,
    { eye: camera.position, frustum: roadView, focal: 0.5 * sceneSize(renderer).height * camera.projectionMatrix.elements[5] });
  // @frame sun
  // Houses that arrive together bring their light together, under the title at its end.
  const coming = city && housesComing(), parts = city && partsComing();
  // No sun gets to somebody under the ground, and its map holds 300,000 triangles.
  if (city && !below.afoot) updateSun(renderer, scene, x, z, dist, zooming() || work.rideCut, coming ? covered() ? 6000 : 700 : parts ? 2000 : 0, scaling());
  // Both draw the city from elsewhere, so not in the same picture.
  if (city && !below.afoot && !sunDrawnSince(now)) updateCityLight(renderer, scene, x, z, dist, zooming() || work.rideCut, mapFocus.film?.next, coming || parts ? 6000 : 0);
  // The flat map covers the sky and the sea. Under it the wind goes on.
  updateClouds(now, camera.position, !regional && !below.deep);
  if (!regional) {
    paintSeaSky(now);
    lampsOnWater(renderer, camera, now);
  }
  // @ride street-ready
  monitor?.mark('street');
  const windscreen = mount?.view === "windscreen";
  updateVehicleEnvironment(
    renderer,
    scene,
    windscreen ? x + cab.aim.x : x,
    windscreen ? z + cab.aim.z : z,
    dist,
    quality,
    now,
    work.reflections && !below.deep && rider && hasBody(rider.mode),
    !!windscreen,
  );
  // @frame fleet
  models.draw({
    panes,
    path: activePath, instrumentTime: tick * 0.25, priority: priority?.label, next: rideExit.active?.call,
    vehicles: inRange, selected: rider, x, z, dist, mount, lens: camera, regional,
    hidePreview: !!carriage || session.chasing || rideControls.folded || h <= 650,
  });
  // The people of a platform, seen from the train. It has its place by now.
  if (!city && below.company) {
    const eye = camera.position;
    roadView.setFromProjectionMatrix(roadMatrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    drawCrowd(sampleCrowd({ x: eye.x, z: eye.z, range: 20 }, now * 0.001), { eye, frustum: roadView, filter, date: skyClock.time, fineRange: walkerDetailRange(sceneSize(renderer).height, camera.projectionMatrix.elements[5]) });
  }
  const ribbon = !session.chasing && activePath && !regional && dist < aerialRange && hasBody(v.mode);
  drawRoute(
    ribbon ? activePath : null,
    v && colors[v.mode],
    sceneSize(renderer).height / h,
  );
  // @ride fleet-ready
  monitor?.mark('fleet');
  if (!trackingShip) sea.update(now, vehicles, online, regional, x, z);
  const between = !regional && aboard && motion?.waiting;
  if (regional) {
    activeWeather?.update(now, { online, regional });
    atlas.draw(x, z, yaw, w, h);
  } else if (between) {
    // The camera still sits in the old seat, but the ride is the new one already. The
    // last picture stays instead of a bare shell.
    forwardCrowd();
  } else if (below.deep) {
    if (city) rehearseCity(renderer, [scene, terrainLayer], camera);
    // Its people may still be counted for a pane of the street.
    forwardCrowd();
    inTheDark(() => renderCity(renderer, below.scene, camera, quality));
  } else {
    updateWakes(inRange, x, z);
    trips.water?.(now, vehicles);
    updateGulls(camera, now * 0.001, inRange);
    updateChristmas(camera, skyClock.time, renderer);
    // @ride reflection
    updateReflection(
      renderer,
      scene,
      camera,
      dist,
      quality,
      now,
      session.chasing && vehicleProfiles[v?.mode]?.surface === "water",
    );
    // @ride glass
    glazing?.renderGlazing(renderer, scene, models.mirror);
    // @ride forward
    forwardCrowd();
    // @ride bind
    bindTile(renderer, camera);
    const { parked, panning, settling, settleAge } = cityCache({
      now, distance: dist, resting, samples: renderer.sceneSamples, compact,
      tracking: session.follow || mapFocus.playing || opening.playing || motion?.flying,
      pan: cameraInput.panning(now, travel.active),
      travelling: travel.active, gesturing: gestures.active || motion?.moving,
      collected: cityCollected(), mirrors: wetUniforms.roadFilm.value > 0, waves: waterSeen.share > 0.03,
      pixel: metresPerPixel(dist, sceneSize(renderer).height),
    });
    if (!below.sheltered) activeWeather?.update(now, {
      online, regional, view: roadView, cars, actors: feed.actors, filter, pinned: v,
      cabin: mount?.sheltered ? rider : null, outdoors: !!mapFocus.film,
    });
    try {
      drawUnseen();
      // @frame render
      renderCity(renderer, scene, camera, quality, parked ? now : 0, panning ? now : 0, settling ? now : 0, settleAge);
    } finally {
      activeWeather?.hide();
    }
  }
  // A postcard needs a picture that was drawn just now.
  const rendered = between ? undefined : afterRender;
  if (!between) afterRender = undefined;
  rendered?.();
  cameraInput.endFrame();
  // @ride rendered
  monitor?.mark('render');
  const incoming = session.walking && movement.hud?.incoming;
  // @frame overlay
  overlay.draw({
    online, path: activePath, vehicle: v, inRange, ribbon, finder: search.finder,
    hidden: session.chasing || below.afoot || trips.quiet || mapFocus.playing || mapFocus.paused,
    selected: session.selected, incoming, suggested: incoming || hops.suggested,
    regional, dist, x, z, w, h, age: opening.since(now),
  });
  if (sprint) {
    if (!session.walking || session.selected || search.visible || notices.visible) sprint.close();
    else if (sprint.running)
      sprint.frame(x, z, ctx, screen, raceStreetReady(x,z) && (!touchScreen || !!movement.stick));
  }
  trips.frame(now);
  monitor?.mark('overlay');
  monitor?.finish(regional, dist, x, z, work.rideFrame);
  // @frame end
  const cached = resting && dist >= cachedRange;
  if (gpu.held) nextQuality = gpu.held(nextQuality);
  else if (now > 2700 && !regional) {
    // Frames that wait for new shaders, or take the scenery from its cache,
    // say nothing about the graphics card.
    nextQuality = budget.sample(now, cached || cityKept() || !shaders.complete || mapFocus.film?.learning, clockRate.spacing(targetRate), () => clockRate.ease(now));
  }
  if (rate !== undefined) {
    if (!cached) sampleCounts(rate,online);
    $("#fps").textContent = rate + " FPS" + (resting && dist >= overviewRange ? " · idle" : "");
    warmup.sample(now);
    search.refresh();
  }
}
const openingPanel = linkedPanel(query, startTour || rideId || replayCrossing);
const initialPlace = !startTour && !replayCrossing && !rideId && !gpu?.view && linkedPlace;
prepareMap(navigation, loadTerrain(), initialPlace && {
  load: () => import("./places.js"),
  apply({ preset, focusPlace }) {
    focusPlace(preset(initialPlace, mapView.width, mapView.height), goToPlace);
  },
  failed: () => console.warn("Camera preset unavailable"),
}).then(startMap);
function openLinkedPanel() {
  if (openingPanel?.trip) return trips.open(openingPanel.trip);
  if (openingPanel?.stop) search.openLink(openingPanel.stop);
}

function restoreLink(update) {
  if (!update) return openLinkedPanel();
  // Consuming a recovery token changes the URL and session storage. Only
  // do it while this intent still owns navigation. A valid journey wins
  // over any older stop link, including if its view fails to load.
  const failed = () => popup("Could not restore the journey. Try search.");
  return navigation.open(
    () => import("./api-client.js"),
    ({ recoverApp }) => {
      const record = recoverApp(update);
      if (record?.feature !== "journey") return openLinkedPanel();
      navigation.open(search.load, finder => finder.recover(record).catch(failed), failed);
    },
    failed,
  );
}
function startMap(restore) {
  // A passenger can restore the planner on top of a ride. Let the camera
  // commit first, since selecting a vehicle invalidates pending requests.
  if (restore && !entry.pending) restoreLink(updateToken);
  if (query.has("film") && !startTour && !launch) toggleTour();
  if (hasReports()) models.prepareOpening();
  // Submit static shader variants before generating meshes on the CPU.
  if (!covered()) compileCity(renderer, scene, camera, mapView.quality);
  warmup.start();
  landmarks(terrainLayer, shaders.preparing).catch((error) => console.warn("Landmarks unavailable", error));
  import("./harbor.js").then(({ waterside }) => waterside(terrainLayer,
    smoothTouch ? { renderer, camera, preparing: () => covered() && !shaders.ready } : undefined))
    .catch(error => console.warn("Harbour unavailable", error));
  import("./presentation/first-whole.js").then(({ firstWhole }) => firstWhole({
    renderer, scene, camera, covered, quality: () => mapView.quality,
    arrived: () => regional || blocksHere.stands(), measure: measurePace || undefined,
    quiet: afterOpening, turns: workAhead, ways: otherWays,
    passes: () => compact && !smoothTouch ? prepareAerial(renderer, scene, camera, null) : prepareMotion(renderer, scene, camera),
  }));
  shaders.opened.then(loadMovingLayer).then(({ prepareMovingLayer }) =>
    prepareMovingLayer({ renderer, scene, scenery: terrainLayer, camera, quiet: afterOpening, wanting: () => mapView.quality >= 0.8 && !compact }),
  ).catch(console.warn);
  mapLoop.start(() => {
    // Automation compares pictures and positions, so it gets no camera with a
    // will of its own unless it asks.
    if (!navigator.webdriver || query.has("motion"))
      import("./presentation/camera-motion.js").then(({ cameraMotion }) => {
        motion = cameraMotion({
          camera, canvas, orbit, gestures, mapFocus, input: cameraInput, session, move: stepAway, zoomWork, roof: roofAt, ground: freeCameraGround, land: heightAt,
        });
      }).catch(console.warn);
    prepareAssets();
    import("./presentation/smaller-pictures.js").then(({ startSmallerPictures }) => startSmallerPictures(renderer, () => gestures.active || motion?.moving)).catch((error) => console.warn("Pictures stay large", error));
    startHiding().catch((error) => console.warn("Everything is drawn, also behind houses", error));
    drawRoute.prepare();
    // A second set of programs takes the driver several seconds. Only build it
    // ahead when the live sky is about to need it, or on reaching for the switch.
    const watchSky = () => {
      const now = Date.now();
      if (skyClock.mode === "live" && twilightTurns(now, now + 15 * 60000)) prepareTurn(false);
    };
    setTimeout(watchSky, 12000);
    setInterval(watchSky, 5 * 60000);
    import("./market.js").then(async ({ market }) => {
      const stalls = market(terrainLayer);
      stalls.visible = false;
      await shaders.follow(() => compileCity(renderer, stalls, camera, mapView.quality, scene));
      stalls.visible = true;
      wake();
    }).catch(error => console.warn("Market unavailable", error));
    import("./keisarinnankivi.js").then(async ({ memorial }) => {
      const stone = memorial();
      await shaders.follow(() => compileCity(renderer, stone, camera, mapView.quality, scene));
      terrainLayer.add(stone);
      wake();
    }).catch(error => console.warn("Memorial unavailable", error));
  });
}
