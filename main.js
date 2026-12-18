import { underPasila } from "./pasila.js";
import { used, sampleCounts, countsControl } from "./metrics.js";
import { renderer } from "./renderer.js";
import { timeText } from "./helsinki-time.js";
import { prepareAssets } from "./prepare.js";
import { terrainLayer } from "./aerial-cache.js";
import { windowTemplate } from "./rooms.js";
import { orderMarkers, markerArt, placeOffset, markerOverlap } from "./markers.js";
import { beginPrediction, finishPrediction } from "./city-detail.js";
import { warmPhotos } from "./pages-client.js";
import {gestureWork,navigating,zoomWork,zooming} from "./uploads.js";
import { streetFocus } from "./visibility.js";
import { compactDevice, touchScreen } from "./device.js";
import { cadence, pacing, flightClock } from "./pacing.js";
import { installAmbience } from "./ambience.js";
import { planGlazing, renderGlazing } from "./glazing.js";
import { memorial } from "./keisarinnankivi.js";
import { market } from "./market.js";
import { cabView, deckView, roofView } from "./cab-view.js";
import { updateVehicleEnvironment } from "./vehicle-reflections.js";
import { installRoute } from "./route-line.js";
import { primeHiddenMesh } from "./prime-mesh.js";
import { signals } from "./signals.js";
import { roadTraffic } from "./traffic.js";
import { updateReflection } from "./reflection.js";
import { installGulls } from "./gulls.js";
import { harbor } from "./harbor.js";
import { renderCity, cityCompileTarget, compileCity } from "./optics.js";
import { installCrowd, updateCrowd, forwardCrowd } from "./crowd.js";
import { stopLift } from "./islands.js";
import { installStops, updateStops, primeStops, nearbyStops } from "./stops.js";
import { updateSun } from "./sunlight.js";
import { flyover } from "./flyover.js";
import { daylight } from "./lighting.js";
import { installLook, updateWakes, waveTime } from "./look.js";
import { loadTerrain, heightAt } from "./terrain.js";
import {
  chaseBearing,
  sideAim,
  hiddenByBuilding,
  landmarkAim,
  orbitPitch,
  clearView,
  slideEye,
  roofFloor,
  groundOffset,
  trackpadZoom,
  travelKeys,
  translateGround,
  walkLanding,
  travelHint,
  wheelInput,
  twoFingerMotion,
} from "./camera.js";
import { fleet, dimensions, skyline } from "./vehicles.js";
import * as T from "three";
import {
  createElement,
  BusFront,
  TrainFront,
  TramFront,
  TrainFrontTunnel,
  Ship,
  Search,
  Shuffle,
  Plane,
  Pause,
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
import { primeStreetField, streetLights, updateStreet } from "./streets.js";
import { landmarks } from "./landmarks.js";
import { route, trace } from "./path.js";
import {
  build,
  bindTile,
  atCentralStation,
  signalPoles,
  project,
  limits,
  detail,
  roofAt,
  freeCameraGround,
  entranceFloor,
  nearbyObstacles,
  setDaylight,
} from "./world.js";
import { pickRide, offsetText, speedTrace } from "./ride.js";
import { doorLabel } from "./vehicle-instruments.js";
import { connect, read, modes, history, hasReports } from "./feed.js";
const $ = (q) => document.querySelector(q);
const colors = {
  bus: "#39adff",
  tram: "#23ed9a",
  train: "#ca90ff",
  metro: "#ff8849",
  ferry: "#5de5f5",
};
const names = {
  bus: "Bus",
  tram: "Tram",
  train: "Train",
  metro: "Metro",
  ferry: "Ferry",
};
const icons = [BusFront, TramFront, TrainFront, TrainFrontTunnel, Ship];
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
  camera = new T.PerspectiveCamera(45, 1, 1, 90000);
scene.background = new T.Color("#314b70");

streetLights(terrainLayer);
const drawRoute = installRoute(scene);
installStops(terrainLayer);
const installWalkers = installCrowd(scene, true);
function receiveCrowd(near, far) {
  const batches = installWalkers(near, far);
  // Worker completion can miss the one-time material scan. Resolve the
  // pedestrian body and shadow uniforms before the first close draw.
  window.requestIdleCallback?.((deadline) => {
    if (!document.hidden && (!navigating() || deadline.timeRemaining() > 8) &&
        !follow && !regional && renderer.extensions.has("KHR_parallel_shader_compile"))
      for (const batch of batches) linkStreetMaterial(batch, cityCompileTarget(renderer, quality), true);
  });
}
const updateTraffic = roadTraffic(scene, skyline, renderer, camera);
const updateSignals = signals(scene);
build(scene, renderer, camera);
const updateAmbience = installAmbience();
const skyNoise = installLook(scene);
let weatherTool, activeWeather;
const updateGulls = installGulls(scene);
const switchLight = $("#lighting");
let bazaar;
function lighting(day) {
  if (bazaar) bazaar.visible = day;
  setDaylight(day);
  document.body.classList.toggle("day", day);
  const label = document.createElement("span");
  label.textContent = day ? "Night" : "Day";
  switchLight.replaceChildren(createElement(day ? Moon : Sun), label);
  switchLight.title = day ? "Switch to night" : "Switch to daylight";
  switchLight.setAttribute("aria-label", switchLight.title);
}
let savedDay = false;
try {
  savedDay = localStorage.getItem("hsl3d-light") === "day";
} catch {}
const query = new URLSearchParams(location.search);
let monitor;
if(query.has("perf"))
  import("./frame-monitor.js").then(({frameMonitor})=>{ monitor=frameMonitor(renderer); });
const tourLight = query.get("flyover");
const crossing = query.get("crossing");
function harborViews() {
  const fit = Math.max(1, (1.47 * innerHeight) / innerWidth);
  return [
    ["palace", "Eteläranta 10 · Palace", 743, 1003, 76 * fit, 1.63, 0.118, 14],
    [
      "market",
      "Kauppatori · Market",
      824,
      752,
      105 * Math.sqrt(fit),
      0.28,
      0.72,
      1.3,
    ],
    [
      "obelisk",
      "Kauppatori · Keisarinnankivi",
      856.37,
      739.4,
      22,
      0.28,
      0.108,
      5.9,
    ],
    [
      "frontage",
      "Kauppatori · Pohjoisesplanadi 7",
      854,
      696,
      35 * Math.sqrt(fit),
      -0.324,
      0.116,
      11,
    ],
    ["knits", "Kauppatori · Textiles", 875.5, 744.0, 4.65, -0.62, 0.371, 1.306],
    ["fruit", "Kauppatori · Stalls", 804, 751.6, 7.8, -1.72, 0.23, 1.4],
    ["aisle", "Kauppatori · Aisle", 800, 750, 17, -1.525, 0.12, 1.75],
    ["waterline", "South Harbour · Waterline", 745, 927, 256, 1.074, 0.036, 10],
    ["windows", "Eteläranta 10 · Windows", 743, 1003, 19, 1.08, 0.54, 14],
    [
      "quay",
      "Eteläranta 10 · Quay",
      743,
      1003,
      105 * Math.sqrt(fit),
      2.24,
      0.15,
      12,
    ],
  ];
}
const harborLight = query.get("harbor");
const harborTour = harborLight === "day" || harborLight === "night";
const districtLight = query.get("district");
const districtTour = districtLight === "night" || districtLight === "day";
const streetLight = harborTour ? harborLight : districtTour ? districtLight : query.get("esplanadi");
const districtViews = [
  ["kasarmitori","Kaartinkaupunki · Kasarmitori",527.26,1039,13,1.63,.133,3.35],
  ["shopfronts","Eteläranta · Shopfronts",734.2,838,15,1.29,.135,3.4],
  ["ground-floor","Arkadiankatu · Street windows",-1008.7,342.16,19,-1.42,.12,4.2],
  ["sashes","Arkadiankatu · Window detail",-1008.7,342.16,6,-.62,.12,4.2],
  ["oak","Rautatientori · Oak doors",190.71,innerWidth < innerHeight ? 288.96 : 287.1,10.8,1.18,.084,2.9],
  ["north-wing","Rautatientori · North wing",190.71,287.6,20,1.54,.128,9.3],
  ["wood","Kumpula · Limingantie",885,-3403,41,2.1,.35,5],
  ["balconies","Pasila · Balcony rows",-317.359,-2548.746,26,2.4,.15,18],
  ["viiskulma","Punavuori · Viiskulma",146.31,1464.91,9,-.963,.19,3.05],
  ["roobertinkatu","Punavuori · Iso Roobertinkatu",72.4,1280.74,9,-1.886,.19,4],
  ["pasila","Pasila · Station approaches",-307.47,-2812.73,15,-2.913,.055,2.1],
  ["panel","Kalasatama · Concrete panels",2547.781,-1599.637,20,2.48,.12,10],
  ["brick","Lauttasaari · Brick courtyard",-3042.746,2730.285,16,.91,.16,8],
  ["west-roofs","Lauttasaari · West roofs",-4344,1802,145,-.63,.47,10],
  ["ridges","Lauttasaari · Harjakatot",-3310,1952,142,-.63,.48,12],
  ["ruusulankatu","Töölö · Ruusulankatu",-795.02,-835.05,15,2.64,.134,9.37],
  ["taivallahti","Töölö · Taivallahti",-1128.59,-139.66,25,-1.15,.095,11.27],
  ["leppasuo","Leppäsuo · Street",-808.99,604.19,20,.61,.11,10.36],
  ["jatkasaari","Jätkäsaari · Kanariankatu",-1563.18,2187.93,29,3.38,.13,11.4],
  ["toolo","Töölö · Naistenklinikka",-1497.13,-1693.19,16,-.88,.135,9.8],
  ["rooftops","Kaartinkaupunki · Rooftops",542,892,234,-1.08,.296,14],
  ["solar","Kaartinkaupunki · Solar roofs",453,899,76,-.88,.81,26],
  ["arrivals","Länsiterminaali 2 · Entrance",-1317.5,2677.8,37,2.43,.064,7.3],
  ["lounge","Länsiterminaali 2 · Departures",-1366,2770,95,-.22,.14,16],
  ["terminal","Länsiterminaali 2",-1357,2730,219,.93,.32,13],
  ["port","Länsisatama",-1337,2707,580,.65,.56,10],
  ["beacon","Suomenlinnan kirkko · Tower",2622.58,2941.96,56,-2.14,.68,31],
  ["church","Suomenlinnan kirkko",2622.58,2941.96,103,.08,.29,19],
  ["gate","Suomenlinna · Rantakasarmi",2558.06,2825.84,34,3.054,.084,3.6],
  ["berth","Suomenlinna · Ferry berth",2503,2785,62,-2.62,.17,4],
  ["landing","Suomenlinna · Päälaituri",2490,2785,196,-2.47,.19,11],
  ["span","Pikku Mustasaaren silta",2384.245,2793.895,52,-.72,.22,2.8],
  ["coast","Helsinki · Gulf of Finland",1710,1640,2180,-2.62,.29,8],
  ["islands","Suomenlinna",2270,2915,274,-1.7,.34,9],
  ["evening","Jätkäsaari · Upper floors",-1372,2224,165,-2.62,.32,23],
];
const streetTour = streetLight === "night" || streetLight === "day";
const stationLight = streetTour ? streetLight : query.get("station");
const streetViews = [
  ["west", "Esplanadi · West", 351, 723, 19, -0.06, 0.12, 11],
  ["south", "Esplanadi · South", 449, 801, 18, 3.2, 0.12, 10],
  ["north", "Esplanadi · North", 423, 719, 18, 0.05, 0.13, 9],
  ["east", "Esplanadi · East", 525, 717, 21, 0.06, 0.12, 9],
  ["oblique", "Esplanadi · Oblique", 419, 720, 19, 0.89, 0.12, 8],
  ["park", "Esplanadi · Park", 461, 739, 14, 0.18, 0.21, 9],
  ["bookhouse", "Kirjatalo · Esplanadi", 255, 726.27, 31, .49, .134, 13],
  ["kirjatalo", "Akateeminen Kirjakauppa · Pohjoisesplanadi 39", 262.8, 725.85, 13, 0.21, 0.13, 2.26],
  ["books", "Kirjatalo · Display window", 246.8, 726.64, 5.3, -0.57, 0.33, 1.65],
  ["arcade", "Kirjatalo · Entrance", 261.1, 725.93, 6.7, -0.4, 0.24, 1.65],
];
const replayCrossing = crossing === "day" || crossing === "night";
const ride = replayCrossing ? null : query.get("ride");
const rideId = ride === "bus" ? "6-1082" : ride === "tram" ? "40-633" : ride === "train" ? "90-1020" : null;
const coachRide = !!rideId && ride !== "train";
const trainRide = ride === "train" ? query.get("view") : null;
const initialView = query.get("view");
const startSeat = (!!rideId || replayCrossing) && ["passenger", "operator", "seat"].includes(initialView);
const startOperator = initialView === "operator" || (coachRide && initialView === "seat");
let operatorSeat = false;
const startDriver = startSeat || trainRide==="window" || (coachRide && query.get("view") === "driver");
let seatRide = false;
const frontRide = coachRide && query.get("view") === "front";
let driverRide = false;
const frontAngle = 2.99;
let startRide = replayCrossing || !!rideId;
const startTour = !startRide && (tourLight === "day" || tourLight === "night");
lighting(
  rideId
    ? query.get("light") !== "night"
    : replayCrossing
      ? crossing === "day"
      : startTour
        ? tourLight === "day"
        : stationLight === "night"
          ? false
          : stationLight === "day" || query.has("sunset") || savedDay,
);
switchLight.onclick = () => {
  const day = !document.body.classList.contains("day");
  lighting(day);
  try {
    localStorage.setItem("hsl3d-light", day ? "day" : "night");
  } catch {}
};
connect(replayCrossing, rideId).catch(console.error);
const canvas = $("#overlay"),
  ctx = canvas.getContext("2d");
const compact = compactDevice();
const roadView = new T.Frustum(), roadMatrix = new T.Matrix4();
const budget = pacing(compact, window.__hslTicks);
delete window.__hslTicks;
const clockRate = cadence(compact);
const wake = () => clockRate.wake(performance.now());
for (const name of ["pointerdown", "wheel", "keydown", "gesturechange", "click", "resize", "visibilitychange"])
  window.addEventListener(name, wake, {capture:true, passive:true});
window.addEventListener("pointermove", e => { if (e.buttons) wake(); }, {passive:true});
const flightStep = flightClock();
let quality = budget.ceiling;
let w,
  h,
  pixel,
  dist,
  targetDist,
  el,
  yaw,
  x,
  z,
  filter = "",
  selected,
  follow = false,
  vehicles = [],
  pins = [],
  online = false,
  stamp = 0,
  vehicleTick = -1;
const regionalStart = 3900;
let regional = false,
  overview, mountOverview,
  overviewLoading = false;
const needsOverview = () => regional || dist > 2700 || targetDist >= regionalStart;
const idleOverview = () => !document.hidden && !follow && flight === null &&
  dist > 1000 && !navigating() && clockRate.rate(performance.now(), false, dist) <= 12;
function prepareOverview() {
  if (overviewLoading) return;
  overviewLoading = true;
  import("./overview.js")
    .then((m) => m.loadOverview($("#atlas"), needsOverview, idleOverview))
    .then((fn) => {
      mountOverview = fn;
    })
    .catch(error => {
      console.warn("Regional map unavailable", error);
    });
}
// At an idle city overview, prepare the stop buffers and first regional view
// before the gesture crosses the boundary and reveals the map.
let stopsPrimed = false, regionPrimed = false;
// The first terrain pass misses meshes installed later by workers. Link
// their hidden street materials one at a time while the overview is idle.
let materialsPrimed = false;
function linkStreetMaterial(object, target, dispose = false) {
  const m = object.material;
  const previous = renderer.getRenderTarget();
  try {
    if (target) renderer.setRenderTarget(target);
    renderer.compileAsync(object, camera, scene).then(() => {
      // Three defers driver diagnostics and uniform discovery to first use.
      if (renderer.properties.has(m))
        renderer.properties.get(m).currentProgram?.getUniforms();
    }).catch(() => {});
  } finally {
    if (target) renderer.setRenderTarget(previous);
    if (dispose) target?.dispose();
  }
}
function primeStreetMaterials() {
  materialsPrimed = true;
  if (!renderer.extensions.has("KHR_parallel_shader_compile")) return;
  const pending = new Map(), shaders = new Set();
  const panes = windowTemplate();
  pending.set(panes.material, panes);
  function enqueue(object) {
    const m = object.material;
    if (object.isMesh && !object.children.length && m?.isMaterial &&
        !renderer.properties.has(m)) {
      if (m.isShaderMaterial) {
        const key = m.vertexShader + m.fragmentShader + JSON.stringify(m.defines) +
          !!object.isInstancedMesh + !!object.instanceColor + m.side;
        if (shaders.has(key)) return;
        shaders.add(key);
      }
      pending.set(m, object);
    }
  }
  // Shared traffic and pedestrian batches can appear on any ride. Visit
  // these before walking the large, location-specific terrain subtree.
  const instanced = o => o.isInstancedMesh || o.geometry?.isInstancedBufferGeometry;
  for (const child of scene.children) if (instanced(child)) enqueue(child);
  scene.traverse(object => {
    if (object.parent !== scene || !instanced(object)) enqueue(object);
  });
  const target = cityCompileTarget(renderer, quality);
  function next(deadline) {
    if (document.hidden || navigating() || regional || flight !== null || follow) {
      target?.dispose();
      materialsPrimed = false;
      return;
    }
    if (deadline.timeRemaining() > 2) {
      const [m, object] = pending.entries().next().value;
      pending.delete(m);
      if ((object === panes || (object.parent && scene.getObjectById(object.id) === object)) &&
          object.material === m && !renderer.properties.has(m)) {
        linkStreetMaterial(object, target);
      }
    }
    if (pending.size) requestIdleCallback(next);
    else target?.dispose();
  }
  if (pending.size) requestIdleCallback(next);
}
function warmNavigation(deadline) {
  if (document.hidden || navigating() || flight !== null || follow) return;
  if (compact && !atCentralStation() && performance.now() < 9500) return;
  if (dist >= 540 && dist < 1600) {
    if (!compact) primeStreetField(deadline);
    if (!materialsPrimed) primeStreetMaterials();
    models.warmCabins();
  }
  if (!stopsPrimed && dist >= 540 && dist < 1600) {
    stopsPrimed = primeStops(renderer, scene, camera, x, z, dist);
    if (stopsPrimed && signalPoles && Math.hypot(x - 195, z - 413) < 850) {
      const signalsMesh = updateSignals(x, z, dist, signalPoles, true);
      primeHiddenMesh(renderer, scene, camera, signalsMesh);
    }
    return;
  }
  // A low-core laptop can cross into the regional map in a single
  // trackpad swipe. Prepare its second GL context in idle time too.
  if (!regionPrimed && !overviewLoading && dist > (touchScreen ? 1800 : 1000) && !navigator.connection?.saveData) {
    regionPrimed = true;
    prepareOverview();
  }
}
function pitch(distance = dist) {
  const t = clamp((distance - 2300) / (regionalStart - 2300), 0, 1);
  return el + (Math.PI / 2 - 0.000001 - el) * t * t * (3 - 2 * t);
}
function focus(v) {
  steer(false);
  if (v.mode === "metro") {
    targetDist = 720;
    el = 1.5707;
    return;
  }
  const fit = (dimensions(v.mode)[0] * h) / (0.69 * w);
  targetDist = Math.max(v.mode === "bus" ? 53 : 125, fit);
  el = 0.64;
  yaw = -2.24 - (v.angle * Math.PI) / 180;
}
const clamp = (a, b, c) => Math.min(c, Math.max(a, b));
let freeEye = false;
let subject = null,
  aimHeight = 0;
function home() {
  freeEye = false;
  subject = null;
  x = 185;
  z = 515;
  targetDist = dist = 1370;
  el = 0.55;
  yaw = -2.38;
  follow = false;
}
home();
const tour = $("#flyover");

let flight = null,
  paused = null;
function tourState(enabled) {
  if (enabled) subject = null;
  flight = enabled ? (paused ?? 0) : null;
  tour.setAttribute("aria-pressed", String(enabled));
  tour.title = enabled ? "Pause flyover" : "Fly over Helsinki";
  tour.setAttribute("aria-label", tour.title);
  const label = document.createElement("span");
  label.textContent = enabled
    ? "Pause"
    : paused !== null
      ? "Resume"
      : "Flyover";
  tour.replaceChildren(createElement(enabled ? Pause : Plane), label);
}
tourState(startTour);
tour.onclick = () => {
  steer(false);
  if (flight !== null) {
    paused = flight;
    tourState(false);
    return;
  }
  setFilter("");
  $("#finder").hidden = $("#source").hidden = true;
  tourState(true);
  lastTiles = -Infinity;
};
function interruptTour() {
  if (flight === null && paused === null) return;
  paused = null;
  tourState(false);
}
for (const event of [
  "pointerdown",
  "wheel",
  "gesturestart",
  "keydown",
  "click",
]) {
  document.addEventListener(
    event,
    (e) => {
      if (
        (e.type !== "keydown" && e.target.closest?.("#flyover,#lighting")) ||
        (e.type === "keydown" &&
          ![
            "Escape",
            "ArrowLeft",
            "ArrowRight",
            "ArrowUp",
            "ArrowDown",
          ].includes(e.key))
      )
        return;
      interruptTour();
    },
    { capture: true, passive: true },
  );
}
const viewport = $("#viewport");
let viewportX = 0,
  viewportY = 0;
function syncViewport() {
  const v = window.visualViewport;
  viewportX = v?.offsetLeft || 0;
  viewportY = v?.offsetTop || 0;
  viewport.style.left = viewportX + "px";
  viewport.style.top = viewportY + "px";
  const width = Math.round(v?.width || innerWidth),
    height = Math.round(v?.height || innerHeight);
  if (width < 1 || height < 1 || (width === w && height === h)) return;
  w = width;
  h = height;
  viewport.style.width = w + "px";
  viewport.style.height = h + "px";
  resize();
}
function resize() {
  pixel = Math.min(devicePixelRatio, 1.6);
  renderer.setPixelRatio(
    quality * Math.min(pixel, Math.sqrt((compact ? 1350000 : 1950000) / (w * h))),
  );
  renderer.setSize(w, h);
  if (canvas.width === Math.floor(w * pixel) && canvas.height === Math.floor(h * pixel)) return;
  canvas.width = w * pixel;
  canvas.height = h * pixel;
  canvas.style.width = w + "px";
  canvas.style.height = h + "px";
  ctx.setTransform(pixel, 0, 0, pixel, 0, 0);
  camera.clearViewOffset();
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
syncViewport();
for (const name of ["resize", "pageshow", "focus"])
  window.addEventListener(name, syncViewport);
for (const name of ["resize", "scroll"])
  window.visualViewport?.addEventListener(name, syncViewport);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) syncViewport();
});
const ferryOffset = () => (innerWidth < 600 ? 0.225 : 0.41);
let chasing = false,
  alongside = false;
// Keep the lens on the vehicle. Apply head movement after the vehicle's
// pose so a turn in the road carries the current view through the turn.
let lookYaw = 0, lookPitch = 0, rideZoom = 1;
const head = new T.Euler(0, 0, 0, "YXZ");
function centreRide() {
  lookYaw = lookPitch = 0;
  rideZoom = 1;
}
function look(horizontal, vertical) {
  lookYaw += horizontal;
  lookPitch = clamp(lookPitch + vertical, -1.18, 1.18);
}
let rideExit, loadingExit;
function updateExit(inside) {
  if (rideExit) return rideExit.refresh();
  if (!inside || loadingExit) return;
  loadingExit = import("./ride-exit.js").then(({installExit}) => {
    rideExit = installExit(
      () => {
        const current = driverRide && vehicles.find(a => a.id === selected);
        const v = (seatRide || current?.mode === "train") && current;
        return {v, vehicles, time:feedTime, rows:nearbyStops, online, history, board, frame:renderer.info.render.frame};
      },
      dimensions, route,
      (a,b) => roofFloor(a,b,walkRoof) <= freeCameraGround(a,b) + 1.7,
      stopLift,
      point => {
        steer(true,true);
        x = point.x;
        z = point.z;
        yaw = point.yaw;
        wake();
      },
    );
    rideExit.refresh();
  }).catch(error => { loadingExit = null; console.warn("Stop exit unavailable", error); });
}
let foldedVehicle = false;
function foldVehicle(folded) {
  foldedVehicle = folded;
  const panel = $("#info"), toggle = $("#vehicle-details");
  panel.classList.toggle("vehicle-strip", folded);
  panel.scrollTop = 0;
  toggle.setAttribute("aria-expanded", String(!folded));
  toggle.setAttribute("aria-label", folded ? "Show vehicle details" : "Hide vehicle details");
  if (folded) $("#seat").textContent = "Ride";
  else if (!seatRide) $("#seat").textContent = "Seat";
}
$("#vehicle-details").onclick = () => foldVehicle(!foldedVehicle);
function setChase(enabled, side = false, cab = false, seated = false, operator = false) {
  centreRide();
  $("#north").title = enabled ? "Centre ride view" : "Face north";
  $("#follow").title = enabled ? "Unlock camera · Esc to leave ride" : "";
  seatRide = enabled && cab && seated;
  const mode = vehicles.find((a) => a.id === selected)?.mode;
  $("#info").classList.toggle("rail",mode==="train");
  if (enabled) { used("ride"); used(mode); }
  operatorSeat = seatRide && operator;
  const inside = seatRide || (mode === "train" && enabled && cab);
  document.body.classList.toggle("seated", inside);
  $("#seat-selector").hidden = !inside;
  $("#passenger").setAttribute("aria-pressed", String(seatRide && !operatorSeat));
  $("#operator").setAttribute("aria-pressed", String(operatorSeat));
  $("#operator").textContent = mode === "ferry" ? "Captain" : "Driver";
  $("#seat").setAttribute("aria-pressed", String(seatRide));
  $("#seat").textContent = seatRide ? "Orbit" : "Seat";
  $("#seat").title = seatRide
    ? "Return to orbit"
    : "Take a passenger seat";
  $("#line").dataset.id = "";
  driverRide = enabled && cab;
  updateExit(inside);
  alongside = enabled && side;
  const atSide = alongside && !driverRide;
  if(mode==="train"&&!seatRide)$("#seat").title="Ride in the passenger compartment";
  const ferry = mode === "ferry";
  $("#cab").setAttribute("aria-pressed", String(driverRide && !seatRide));
  $("#cab").textContent = driverRide && !seatRide ? "Orbit" : mode==="train" ? "Window" : "Cab";
  $("#cab").title =
    driverRide && !seatRide
      ? "Return to orbit"
      : mode==="train"?"Look out of the passenger window":"Look through the windscreen · Simulated driver";
  $("#alongside").setAttribute("aria-pressed", String(atSide));
  $("#alongside").textContent = atSide
    ? "Orbit"
    : mode === "train" ? "Roof" : ferry
      ? "Deck"
      : frontRide
        ? "Front"
        : "Side";
  $("#alongside").title = atSide
    ? "Return to orbit"
    : mode === "train" ? "Follow the overhead wire from the train roof" : ferry
      ? "Look forward from the upper deck"
      : frontRide
        ? "Track the cab from ahead"
        : "Travel alongside at street level";
  if (enabled) steer(false);
  if (chasing !== enabled) travel.clear();
  if (touchScreen && (enabled !== chasing || !enabled)) foldVehicle(!enabled && !!selected);
  if (touchScreen && chasing !== enabled) {
    $("#info").classList.toggle("ride-pocket", enabled);
    $("#close").title = enabled ? "Hide controls and stay aboard" : "Close";
    $("#close").setAttribute("aria-label", $("#close").title);
  }
  chasing = enabled;
  camera.userData.riding = enabled;
  document.body.classList.toggle("chasing", enabled);
  $("#chase").setAttribute("aria-pressed", String(enabled && !alongside));
  $("#chase").textContent = enabled && !alongside ? "Orbit" : "Chase";
}
$("#chase").onclick = () => trackCamera(false);
$("#alongside").onclick = () => trackCamera(true);
$("#cab").onclick = () => trackCamera(true, true);
$("#seat").onclick = () => trackCamera(true, true, true, operatorSeat);
function switchSeat(operator) {
  if (!seatRide || operatorSeat !== operator) trackCamera(true, true, true, operator);
}
$("#passenger").onclick = () => switchSeat(false);
$("#operator").onclick = () => switchSeat(true);
function trackCamera(side, cab = false, seated = false, operator = false) {
  const v = vehicles.find((a) => a.id === selected);
  if (!v || v.mode === "metro") return;
  follow = true;
  setChase(
    !chasing || side !== alongside || cab !== driverRide || seatRide !== seated || operatorSeat !== operator,
    side,
    cab,
    seated,
    operator,
  );
  if (!chasing) {
    focus(v);
    return;
  }
  if (alongside) {
    if (v.mode === "train") {
      targetDist = 6.2;
      el = 1.04;
      return;
    }
    if (v.mode === "ferry") {
      targetDist = 8.35;
      el = 0.9;
      yaw = (-v.angle * Math.PI) / 180 + Math.PI;
      return;
    }
    if (frontRide || driverRide) {
      targetDist =
        dimensions(v.mode)[0] / 2 +
        (driverRide ? (w < h ? 2.16 : 1.55) : w / h < 0.8 ? 11 : 6.4);
      el = Math.asin(2.05 / targetDist);
      yaw = (-v.angle * Math.PI) / 180 - frontAngle;
      return;
    }
    targetDist = v.mode === "bus" ? 14.9 : 25.5;
    el = Math.asin(2.73 / targetDist);
    yaw = (-v.angle * Math.PI) / 180 - 2.13;
    return;
  }
  targetDist = dimensions(v.mode)[0] * 0.5 + (v.mode === "bus" ? 15 : 22);
  if (v.mode === "train") targetDist -= 24;
  el = v.mode === "train" ? 0.215 : 0.19;
  if (v.mode === "ferry") {
    targetDist = innerWidth < 600 ? 63 : 48;
    el = 0.255;
  }
  yaw =
    (-v.angle * Math.PI) / 180 + (v.mode === "ferry" ? ferryOffset() : 0.095);
}
const routeMarks=[];
let routeCount=0, routeIntent=0;
let finder, pendingFinder, rideStream, waitingSince, heldPose;
document.addEventListener("visibilitychange", () => {
  // Give the worker a full reconnect window after each suspension.
  if (!document.hidden && waitingSince != null) waitingSince = performance.now();
});
function choose(id) {
  routeCount=0;
  routeIntent++;
  finder?.clear();
  if (id) subject = null;
  if (heldPose) stamp = 0;
  selected = id;
  rideStream = id && online ? history(id, true) : null;
  waitingSince = heldPose = null;
  setChase(false);
  follow = false;
  $("#info").hidden = !id;
}
function setFilter(m) {
  filter = m;
  choose(null);
  document
    .querySelectorAll("nav button")
    .forEach((b) => b.classList.toggle("active", b.dataset.mode === m));
}
const modeCounts = Object.create(null);
function setHidden(selector, hidden) {
  const button = $(selector);
  if (button.hidden !== hidden) button.hidden = hidden;
}
for (let [i, m] of ["", ...modes].entries()) {
  let b = document.createElement("button");
  b.dataset.mode = m;
  if (m) {
    b.append(createElement(icons[i - 1]));
    b.style.setProperty("--color", colors[m]);
    let label = document.createElement("span");
    label.textContent = names[m];
    b.append(label);
    b.title = names[m];
  } else b.textContent = "All";
  b.append(document.createElement("small"));
  b.onclick = () => setFilter(filter === m ? "" : m);
  $("nav").append(b);
}
setFilter("");
$("#region").onclick = () => {
  steer(false);
  subject = null;
  choose(null);
  yaw = 0;
  el = 1.5707;
  x = -2800;
  z = -7800;
  targetDist = dist = 30000;
};
$("#home").onclick = () => {
  steer(false);
  home();
  setFilter("");
};
// Positive yaw turns the view left. Positive pitch looks upwards.
function turnView(left, up) {
  if (chasing) look(left, up);
  else if (steering) turnCamera(left, -up);
  else {
    yaw += left;
    if (up) el = orbitPitch(el, -up);
  }
}
function rotate(direction) {
  turnView(-direction * Math.PI / 12, 0);
}
$("#left").onclick = () => rotate(-1);
$("#right").onclick = () => rotate(1);
$("#north").onclick = () => chasing ? centreRide() : steering ? turnCamera(-yaw, 0) : (yaw = 0);
$("#tilt").onclick = () => {
  steer(false);
  if (chasing) { setChase(false); follow = false; }
  if (regional) {
    targetDist = 1800;
    el = 0.76;
  } else el = el > 1.5 ? 0.76 : 1.5707;
};
$("#ride-open").onclick = () => {
  const panel = $("#info");
  if (panel.classList.contains("ride-mini")) $("#ride-fold")?.click();
  panel.classList.remove("ride-pocket");
  panel.scrollTop = 0;
};
$("#ride-leave").onclick = () => choose(null);
$("#close").onclick = () => {
  if (!touchScreen || !chasing) return choose(null);
  $("#info").classList.add("ride-pocket");
  const stops = $("#ride-stops");
  if (stops) stops.open = false;
};
$("#follow").onclick = () => {
  if (chasing) {
    setChase(false);
    follow = false;
    return;
  }
  follow = !follow;
  if (follow) {
    const v = vehicles.find((a) => a.id === selected);
    if (v) {
      focus(v);
    }
  }
};
function zoom(f) {
  if (walking) { walkZoom = clamp(walkZoom * f, .45, 1.3); return; }
  if (chasing) { rideZoom = clamp(rideZoom * f, 0.45, 1.25); return; }
  zoomWork(performance.now());
  if (steering) {
    const ground = freeCameraGround(eye.x,eye.z);
    eye.y = ground + (eye.y - ground) * f;
    return;
  }
  targetDist = clamp(targetDist * f, 5.5, 32000);
}
$("#plus").onclick = () => zoom(0.7);
$("#minus").onclick = () => zoom(1.43);
const mac = /Mac/.test(navigator.platform);
let classify = wheelInput(mac);
const travel = travelKeys();
let walkBoards;
let steering = false, walking = false, walkPitch = 0, walkZoom = 1;
// Fly owns a world-space eye. The map focus is derived from it for
// streaming and picking, never used to steer the camera back to ground.
const eye = new T.Vector3();
let altitudeScale = 1, flyFov = 45;
const destination = {x:0, z:0};
const foot = {x:0, y:0, z:0};
let walkHud, touchStick;
function walkChoices() {
  if (!walking || selected || trips?.active || !$("#finder").hidden || !$("#source").hidden) return [];
  return walkHud.boardingOptions(vehicles, feedTime, x, z, nearbyStops, dimensions, route, filter);
}
function getOn(id) {
  const match = walkChoices().find(({v}) => v.id === id);
  if (!match) return;
  const {v} = match;
  steer(false);
  if (v.mode === "metro") {
    setFilter("");
    choose(id);
    follow = true;
    focus(v);
  } else board(v);
}
function steer(enabled, onFoot = false) {
  if (steering === enabled && walking === onFoot) return;
  if (!enabled) travel.clear();
  if (onFoot) {
    interruptTour();
    choose(null);
    subject = null;
    aimHeight = 0;
    walkPitch = 0;
    walkZoom = 1;
    // Land at the map centre from above, or at the existing eye nearby.
    if (dist < 50 || (dist < 150 && camera.position.y - freeCameraGround(camera.position.x, camera.position.z) < 15)) {
      x = camera.position.x;
      z = camera.position.z;
    }
    dist = targetDist = 5.5;
    lastTiles = -Infinity;
  } else if (walking && !enabled) {
    // Only Pan needs an orbit centre on the ground.
    dist = targetDist = 5.5;
    el = Math.asin(1.7 / dist);
    x -= Math.sin(yaw) * dist * Math.cos(el);
    z -= Math.cos(yaw) * dist * Math.cos(el);
    view = {angle:el, lift:0};
  }
  if (enabled && !onFoot) {
    follow = false;
    subject = null;
    aimHeight = 0;
    eye.copy(camera.position);
    // Fly takes over the rendered eye and lens. Walk and Fly use
    // opposite pitch signs but the same yaw and YXZ rotation order.
    el = walking ? -walkPitch : Math.asin(clamp(camera.matrixWorld.elements[9], -1, 1));
    flyFov = walking ? camera.fov : 45;
    altitudeScale = clamp((eye.y - freeCameraGround(eye.x, eye.z)) / dist, .02, 4);
    targetDist = dist;
  } else if (!enabled && steering && !walking && !regional) {
    // Rejoin the ground orbit at the current eye, even after looking up.
    const rise = Math.max(1.4, eye.y - heightAt(x,z));
    const reach = dist * Math.cos(el);
    el = Math.atan2(rise, reach);
    dist = targetDist = Math.max(5.5, Math.hypot(reach,rise));
  }
  if (enabled) used(onFoot ? "walk" : "fly");
  walking = onFoot;
  if (walking && !walkBoards) import("./departures.js").then(module=>{
    walkBoards=module.walkBoards;
    if(walking)walkBoards(()=>online && {x,z});
  }).catch(()=>{});
  else walkBoards?.(walking ? ()=>online && {x,z} : null);
  if (walking && !walkHud) import("./walk-hud.js").then(m => walkHud = m).catch(() => {});
  if (!walking) walkHud?.update();
  freeEye = false;
  steering = enabled;
  if (touchScreen) {
    if (enabled && !touchStick) import("./touch-stick.js").then(({stick}) => {
      touchStick = stick;
      stick.show(steering);
    }).catch(() => {
      if (steering) popup("Movement stick unavailable. Switch to Pan and try again.");
    });
    else touchStick?.show(enabled);
  }
  // A mode switch takes effect even during trackpad momentum.
  classify = wheelInput(mac);
  $("#mode-pan").setAttribute("aria-pressed", String(!enabled));
  $("#mode-fly").setAttribute("aria-pressed", String(enabled && !walking));
  $("#mode-walk").setAttribute("aria-pressed", String(walking));
  $("#steer").hidden = !enabled;
}
$("#mode-pan").onclick = $("#steer").onclick = () => steer(false);
$("#mode-fly").onclick = () => steer(true);
$("#mode-walk").onclick = () => steer(true, true);
function turnCamera(dx, dy) {
  follow = false;
  if (walking) {
    yaw += dx;
    walkPitch = clamp(walkPitch - dy, -1.45, 1.45);
    return;
  }
  yaw += dx;
  el = clamp(el + dy, -1.5707, 1.5707);
}
function moveFly(right, back) {
  // Local +Z points backwards. Pitch rotates that axis, but strafing
  // always uses the level right vector, including during a turn.
  // Keep even boosted, shallow flight inside the collision sweep budget.
  // Regional views have no nearby geometry.
  if (eye.y < 150 && Math.hypot(right, back) > 180) {
    const scale = 180 / Math.hypot(right, back);
    right *= scale;
    back *= scale;
  }
  translateGround(eye, yaw, right, back * Math.cos(el));
  const rise = back * Math.sin(el);
  // Only an explicit zoom-out switches a 3D flight to the regional map.
  eye.y += rise;
  if (!regional && rise > 0) eye.y = Math.min(eye.y,
    freeCameraGround(eye.x, eye.z) + (regionalStart - 1) * altitudeScale);
}
function positionFly() {
  eye.x = clamp(eye.x, limits[0] + 100, limits[1] - 100);
  eye.z = clamp(eye.z, limits[2] + 100, limits[3] - 100);
  const safe = eye.y < 150 && slideEye(camera.position, eye.x, eye.z, roofAt, entranceFloor);
  if (safe) { eye.x = safe.x; eye.z = safe.z; }
  const ground = freeCameraGround(eye.x,eye.z);
  eye.y = clamp(eye.y, Math.max(ground + 1.4, roofFloor(eye.x, eye.z, roofAt)), 32000);
  dist = targetDist = clamp((eye.y - ground) / altitudeScale, 5.5, 32000);
  if (dist >= regionalStart) el = 1.5707;
  const reach = dist * Math.cos(el);
  x = eye.x - reach * Math.sin(yaw);
  z = eye.z - reach * Math.cos(yaw);
}
function walkRoof(x, z) {
  return underPasila(x,z) ? -Infinity : roofAt(x,z,false);
}
function moveGround(dx, dy) {
  follow = false;
  destination.x = x;
  destination.z = z;
  translateGround(destination, yaw, dx, dy);
  if (walking) {
    foot.x = x;
    foot.y = freeCameraGround(x,z) + 1.7;
    foot.z = z;
  }
  const safe = walking && slideEye(foot, destination.x, destination.z, walkRoof, entranceFloor,
    walkHud?.walkObstacles(foot, destination, vehicles, filter, dimensions));
  x = safe ? safe.x : destination.x;
  z = safe ? safe.z : destination.z;
}
let lastPan = -Infinity, pinchStart;
function pan(dx, dy) {
  lastPan = performance.now();
  if (dx*dx+dy*dy > 16) gestureWork(performance.now());
  const k = (2 * dist * Math.tan((camera.fov * Math.PI) / 360)) / h;
  dy /= Math.max(0.22, Math.sin(pitch()));
  moveGround(dx * k, dy * k);
}
function pinch(factor, px, py, rotation = 0, endX = px, endY = py) {
  if (steering) { zoom(factor); yaw += rotation; return; }
  if (chasing) {
    zoom(factor);
    look(rotation + (endX - px) * .004, (endY - py) * .004);
    return;
  }
  if (factor !== 1) pinchStart ??= dist;
  if (Math.abs(factor - 1) > .001) zoomWork(performance.now());
  else if (Math.abs(rotation) > .004) gestureWork(performance.now());
  px -= viewportX;
  py -= viewportY;
  const offset = camera.view?.enabled ? camera.view.offsetY : 0;
  py += offset;
  endY += offset;
  endX -= viewportX;
  endY -= viewportY;
  const before = groundOffset(px, py, w, h, yaw, pitch(), camera.fov);
  yaw += rotation;
  targetDist = clamp(dist * factor, 5.5, 32000);
  if (!follow) {
    const after = groundOffset(
      endX,
      endY,
      w,
      h,
      yaw,
      pitch(targetDist),
      camera.fov,
    );
    x += before[0] * dist - after[0] * targetDist;
    z += before[1] * dist - after[1] * targetDist;
  }
  dist = targetDist;
}
const magnify = trackpadZoom(pinch);
for (const name of ["pointerdown","wheel","keydown","gesturestart"])
  window.addEventListener(name,()=>routeIntent++,{capture:true,passive:true});
for (const name of ["pointerdown", "keydown", "blur", "gesturestart"])
  window.addEventListener(name, magnify.flush, true);
let gesture = null;
canvas.addEventListener(
  "wheel",
  (e) => {
    e.preventDefault();
    if (gesture) return;
    const mode = classify(e, steering);
    const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? h : 1;
    const dx = e.deltaX * unit,
      dy = e.deltaY * unit;
    if (chasing) {
      if (e.ctrlKey || e.metaKey) zoom(Math.exp(dy * .01));
      else look(-dx * .004, -dy * .004);
      return;
    }
    if (mode === "pinch") {
      magnify.push(dy * 0.01, e.clientX, e.clientY, dist);
      return;
    }
    magnify.flush();
    if (mode === "look" || (steering && mode === "orbit")) turnCamera(dx * .008, -dy * .003);
    else if (mode === "orbit") {
      yaw += dx * 0.004;
      el = orbitPitch(el, -dy * 0.003);
    } else if (mode === "pan") pan(dx, dy);
    else zoom(Math.exp(dy * 0.0018));
  },
  { passive: false },
);
// WebKit reports trackpad magnification and rotation as cumulative gestures.
const captureGesture = { passive: false, capture: true };
window.addEventListener(
  "gesturestart",
  (e) => {
    if (
      e.target !== canvas &&
      e.target !== document &&
      e.target !== document.body
    )
      return;
    e.preventDefault();
    if (pointers.size >= 2 || [...pointers.values()].some(p=>p.pointerType==="touch")) return;
    gesture = {
      scale: 1,
      rotation: 0,
      x: e.clientX ?? w / 2,
      y: e.clientY ?? h / 2,
    };
  },
  captureGesture,
);
window.addEventListener(
  "gesturechange",
  (e) => {
    if (!gesture) return;
    e.preventDefault();
    const scale = e.scale > 0 ? e.scale : gesture.scale;
    const rotation = Number.isFinite(e.rotation)
      ? e.rotation
      : gesture.rotation;
    magnify.push(Math.log(gesture.scale / scale), gesture.x, gesture.y, dist);
    if (rotation !== gesture.rotation)
      pinch(1, gesture.x, gesture.y, ((rotation - gesture.rotation) * Math.PI) / 180);
    gesture.scale = scale;
    gesture.rotation = rotation;
  },
  captureGesture,
);
window.addEventListener("gestureend", () => (gesture = null), true);
window.addEventListener("blur", () => {
  gesture = null;
  pointers.clear();
});
canvas.oncontextmenu = (e) => e.preventDefault();
let pointers = new Map(),
  moved = 0;
// The map already opts out of browser panning via touch-action. A
// cancelable touch listener makes Chromium wait for a main-thread reply
// on every move. Keep explicit cancellation for WebKit gesture handling
// and browsers without the CSS controls. System edge gestures remain native.
if ("GestureEvent" in window || !CSS.supports("touch-action", "none") ||
    !CSS.supports("overscroll-behavior", "none")) {
  canvas.addEventListener("touchmove", e => {
    if (e.cancelable) e.preventDefault();
  }, { passive: false });
  canvas.addEventListener("touchstart", e => {
    if (e.touches.length > 1 && e.cancelable) e.preventDefault();
  }, { passive: false });
}
canvas.onpointerdown = (e) => {
  if(canvas.title)canvas.title="";
  if(e.pointerType==="touch") gesture=null;
  canvas.setPointerCapture(e.pointerId);
  pointers.set(e.pointerId, e);
  moved = pointers.size>1 ? 10 : 0;
  $("#finder").hidden = $("#source").hidden = true;
};
canvas.onpointermove = (e) => {
  const old = pointers.get(e.pointerId);
  if (!old) {
    if(e.pointerType==="touch") return;
    const target=hit(e);
    canvas.style.cursor = target ? "pointer" : "grab";
    const hint=target?.stop ? target.stop[2]+" · Watch stop" : "";
    if(canvas.title!==hint)canvas.title=hint;
    return;
  }
  let dx = e.clientX - old.clientX,
    dy = e.clientY - old.clientY;
  moved += Math.abs(dx) + Math.abs(dy);
  if (pointers.size > 1) {
    if (pointers.size > 2) { pointers.set(e.pointerId,e); return; }
    let p;
    for(const point of pointers.values()) if(point!==old) p=point;
    const motion = twoFingerMotion(old, p, e, p);
    if (motion && !gesture) {
      const { scale, rotation, startX, startY, endX, endY } = motion;
      pinch(scale, startX, startY, rotation, endX, endY);
    }
    moved += 10;
  } else if (chasing) {
    look(dx * .005, dy * .005);
  } else if (!steering && e.pointerType!=="touch" && (e.buttons === 2 || e.shiftKey)) {
    yaw -= dx * 0.006;
    el = orbitPitch(el, dy * 0.005);
  } else {
    if (steering) turnCamera(-dx * .005, dy * .005);
    else pan(-dx, -dy);
  }
  pointers.set(e.pointerId, e);
};
function markStop(x,y,stop,label){
  const m=routeMarks[routeCount]??={};
  m.x=x;m.y=y;m.stop=stop;m.label=label?Math.min(69,stop[2].length*3.1):0;
  routeCount++;
}
function routeHit(e){
  let nearest, best=e.pointerType==="touch"?20:11;
  for(let i=0;i<routeCount;i++){
    const m=routeMarks[i], dx=Math.abs(m.x-e.clientX+viewportX),dy=e.clientY-viewportY-m.y;
    const d=m.label&&dx<m.label&&Math.abs(dy-17)<8?Math.min(7,Math.abs(dy-17)+dx*.06):Math.hypot(dx,dy);
    if(d<best){nearest=m;best=d;}
  }
  return nearest;
}
async function inspectStop(target){
  const intent=++routeIntent;
  const service=vehicles.find(v=>v.id===selected);
  if(!service)return;
  const {mode,line,id}=service;
  const group=[target.stop];
  for(let i=0;i<routeCount;i++){
    const m=routeMarks[i];
    if(m!==target&&Math.hypot(m.x-target.x,m.y-target.y)<7)group.push(m.stop);
  }
  if(!finder)await loadFinder();
  const current=()=>intent===routeIntent&&selected===id&&service.line===line;
  if(!current())return;
  if(!finder)return popup("Stop data unavailable. Try again.");
  finder.inspect(group,mode,line,()=>routeIntent);
}
function hit(e) {
  return pins.find(
    (p) =>
      Math.abs(p.x - e.clientX + viewportX) < p.w &&
      Math.abs(p.y - e.clientY + viewportY) < (p.h || 20),
  ) ?? routeHit(e);
}
canvas.onpointerup = (e) => {
  if(!pointers.delete(e.pointerId)) return;
  if (!chasing && moved < 6 && !e.button) {
    const target=hit(e);
    if(target?.stop&&!trips?.active)return inspectStop(target);
    const id = target?.id;
    if (id && typeof id === "object") return finder.pick(id);
    if (trips?.active && !id) return;
    if (id) trips?.close();
    choose(id);
  }
};
canvas.onlostpointercapture = canvas.onpointercancel = (e) => {
  if(pointers.delete(e.pointerId)) moved=10;
};
function popup(content) {
  let s = $("#source");
  s.hidden = !s.hidden && s.textContent === content;
  s.textContent = content;
}
const helpText = id => $("#help-" + id).content.textContent;
$("#help").onclick = () => {
  const panel = $("#source");
  if (!panel.hidden && panel.querySelector("button")) return panel.hidden = true;
  const touch = matchMedia("(pointer: coarse)").matches;
  const drag = chasing || steering ? "look around" : "pan";
  popup([
    helpText(touch ? "touch" : mac ? "mac" : "mouse").replace("ACTION", drag),
    touch && !chasing && "Choose Walk or Fly. Use the left stick to move and swipe the view to look around. Push the stick fully to speed up.",
    !touch && !chasing && helpText("move").replace("KEYS", travelHint()),
    !touch && helpText("keys"),
    helpText(chasing ? "ride" : "map"),
    helpText("counts"),
  ].filter(Boolean).join(" "));
  if (touch && !walking && !chasing) {
    const walk = document.createElement("button");
    walk.textContent = "Walk at street level";
    walk.onclick = () => { panel.hidden = true; steer(true, true); };
    panel.prepend(walk);
  }
  if (!touch && !chasing) {
    // Update only this help text, even if the user has since opened another panel.
    const hint = panel.firstChild;
    navigator.keyboard?.getLayoutMap?.().then(layout => {
      hint.data = hint.data.replace(travelHint(), () => travelHint(layout));
    }).catch(() => {});
  }
  const toggle = document.createElement("button");
  toggle.textContent = steering ? "Switch to pan" : "Look around";
  toggle.onclick = () => { steer(!steering); panel.hidden = true; };
  if (!chasing) panel.prepend(toggle);
  countsControl(panel);
};
$("#status").onclick = () =>
  popup(helpText(rideId ? "recording" : replayCrossing ? "crossing" : online ? "live" : "replay"));
async function showStationBoard(event) {
  const button = event.currentTarget;
  button.setAttribute("aria-busy", "true");
  try {
    const { openRailBoard } = await import("./rail-board.js");
    if (!button.isConnected || !button.getClientRects().length) return;
    openRailBoard((...view) => {
      $("#finder").hidden = true;
      $("input").blur();
      finder?.clear();
      goToPlace(...view);
    });
  } catch {
    popup("Station board unavailable. Try again.");
  } finally {
    button.removeAttribute("aria-busy");
  }
}
$("#station-board").onclick = showStationBoard;
$("#search").onclick = () => {
  used("search");
  finder?.clear();
  $("#finder").hidden = !$("#finder").hidden;
  if ($("#finder").hidden) return;
  $("input").focus();
  results();
};
$("input").oninput = results;
function results() {
  if (finder) return finder.results();
  loadFinder();
}
function myLocation() {
  const ride = follow && vehicles.find(v => v.id === selected);
  const point = ride || (steering && !walking ? eye : { x, z });
  const source = ride ? ride.mode + " " + ride.line : walking ? "on foot" : steering ? "below camera" : "map centre";
  return { x: point.x, z: point.z, name: "My location · " + source };
}
function loadFinder(){
  return pendingFinder ??= import("./finder.js").then(({ createFinder }) => {
    finder = createFinder({
      stationViews, harborViews, districtViews, streetViews, cities, colors, limits, project, goToPlace, board,
      myLocation, showStationBoard,
      state: () => ({ vehicles, time: feedTime, online, x, z, w, h, history }),
      followService(v) {
        setFilter("");
        choose(v.id);
        follow = true;
        focus(v);
      },
    });
    if (!$("#finder").hidden) finder.results(query.get("stop"));
  }).catch(() => {
    pendingFinder = null;
    $("#results").textContent = "Search unavailable. Try again.";
  });
}
function stationViews() {
  return [
    [
      "Station entrance",
      140.5,
      396,
      Math.min(56, Math.max(38, (48 * h) / w)),
      0.12,
      0.064,
      8.6,
    ],
    [
      "Railway clock",
      190.34,
      361.61,
      w < h ? 58 : 52,
      0.415,
      w < h ? 0.71 : 0.88,
      38.3,
    ],
    ["Station forecourt", 141, 405, 30, w < 660 ? -1.55 : -1.45, 0.076],
    [
      "Rautatientori · Entrance K",
      107.1,
      399.08,
      w < h ? 22 : 14,
      -1.13,
      0.158,
      1.52,
    ],
    [
      "Rautatientori · Entrance L",
      174.44,
      395.6,
      w < h ? 24 : 15,
      1.29,
      0.155,
      1.62,
    ],
    [
      "Station lantern bearers",
      w < h ? 124.65 : 125.76,
      401.67,
      w < h ? 11.6 : 10.8,
      -0.34,
      w < h ? 0.78 : 0.91,
      8.52,
    ],
    ["Station · Hall windows", 191.45, 348.35, w < h ? 17 : 10.1, 1.98, 0.125, 4.12],
    ["Rautatientori · Shelter H2044", 212.58, 360.41, w < h ? 9 : 5.7, 1.03, 0.239, 1.36],
    ["Rautatientori · Waiting", 212.48, 360.03, w < h ? 10.85 : 4.65, -1.375, .246, 1.24],
    ["Rautatientori · Tram map", 213.22, w < h ? 361.59 : 361.66, w < h ? 3.04 : 2.37, 1.74, .4, 1.52],
    ["Rautatientori · Line 23", 213.07, w < h ? 361.72 : 361.66, w < h ? 3.03 : 2.51, -1.78, .34, 1.57],
    ["Station · East wing", 194, 371, w < h ? 36 : 29, 1.36, .088, 8.6],
    ["Station · Clock base", 194, 361.61, w < h ? 11 : 7.8, 1.31, .057, 2.45],
    ["Station · East roof", 189, 348, w < h ? 61 : 48, 1.41, 1.19, 13],
    ["Rautatieaseman grilli", 219.56, 399.54, w < h ? 10.3 : 7.4, 1.18, .046, 1.36],
    ["Kaivokatu · Ateneum", 245, 420, 22, 1.53, 0.225],
    ["Kaivokatu · Traffic lights", w < h ? 238.25 : 235, w < h ? 419.45 : 420, w < h ? 17 : 10, 0.97, 0.201, 0.77],
    ["Rautatientori · Junction", 239, 422, 78, 0.1, 1.45],
    ["Rautatientori · Escalators", 109.12, 398.97, 5.85, -1.5168, 0.46, -0.5],
    ["Helsinki Central · Tracks 2–3",165.6,120.3,14,2.68,.207,1.08],
    ["Helsinki Central · Track 12",90.6,170.8,8.5,-2.61,.156,1.03],
    ["Helsinki Central · West platforms",67,166,43,3.54,.265,2],
    ["Lasipalatsi · H0101", -68.6, 430.4, 16, .7, .116, 2.45],
  ];
}
function goToPlace(a, b, d, angle, elevation, aim) {
  steer(false);
  freeEye = false;
  setFilter("");
  x = a;
  z = b;
  targetDist = d;
  subject = aim ? { x: a, z: b, height: aim } : null;
  if (angle !== undefined) yaw = angle;
  el = elevation ?? (angle === undefined ? 0.76 : 0.39);
  lastTiles = -Infinity;
}
let feedSecond, feedTime, lastReport, reportId, reportOnline;
$(".speed-history").onclick = async () => {
  const id = selected, source = online;
  try {
    const { recorder } = await import("./recorder.js");
    if (selected !== id || online !== source || heldPose) return;
    const stream = history(id, source);
    if (!stream || document.querySelector("#recorder")) return;
    recorder(stream, feedSecond, source, route(stream.pose), colors[stream.mode],
      line => online && selected === id && !heldPose && history(id, true)?.pose.line === line);
  } catch (error) {
    console.error(error);
    popup("Trip recorder unavailable");
  }
};
const shuffle = $("#shuffle");
shuffle.prepend(createElement(Shuffle));
let rideFrame = 0;
function board(service) {
  trips?.close();
  const v = service ?? pickRide(vehicles, feedSecond, vehicles.find(a => a.id === selected));
  if (!v) {
    if (shuffle.hidden || $("#finder").hidden) popup("No moving services near central Helsinki right now.");
    else $("#shuffle small").textContent = "No nearby rides yet · Try again";
    return;
  }
  interruptTour();
  freeEye = false;
  setFilter("");
  choose(v.id);
  $("#finder").hidden = $("#source").hidden = true;
  $("input").blur();
  lastTiles = -Infinity;
  rideFrame = 1;
  trackCamera(true, true, true);
  dist = targetDist;
}
shuffle.onclick = () => board();
// Keep games, print artwork and the quiz bank out of the map's startup bundle.
let trips, opening = false;
const tripsButton = $("#trips");
async function openTrips(ticket = false, challenge, sheet = false, ships = false) {
  if (trips?.active && !ticket) return trips.close();
  if (opening) return;
  finder?.clear();
  opening = true;
  tripsButton.setAttribute("aria-busy", "true");
  $("#finder").hidden = $("#source").hidden = true;
  $("input").blur();
  interruptTour();
  try {
    trips ??= (await import("./excursions.js")).excursions({
      weatherBounds: limits,
      weather(create) {
        return weatherTool ??= create({
          skyNoise, scene, camera, renderer, heightAt, roofAt, dimensions, daylight, compact, wake,
          live: () => online,
          attach: tool => { activeWeather = tool; },
        });
      },
      myLocation, history, colors, icons, modes,
      sea: {scene, camera, project, pin: screen},
      state: () => ({ vehicles, selected, online, time: feedTime, w, h }),
      project: (a,b) => screen(a,b,heightAt(a,b)+5),
      view: (...place) => {
        goToPlace(...place);
        dist = targetDist;
        aimHeight = landmarkAim(subject, x, z, dist);
        wake();
      },
      walk: (a, b, angle) => {
        trips.close();
        setFilter("");
        steer(true, true);
        x = a;
        z = b;
        yaw = angle;
        lastTiles = -Infinity;
        wake();
      },
      ride: id => {
        const v = vehicles.find(a => a.id === id);
        if (!v) return false;
        if (v.mode === "metro") {
          setFilter("");
          choose(v.id);
          follow = true;
          focus(v);
        } else board(v);
        return true;
      },
      board: () => board(),
    });
    trips.open(ticket,challenge,sheet,ships);
  } catch (error) {
    console.error(error);
    popup("Side trips could not load. Please reload the map.");
  } finally {
    opening = false;
    tripsButton.removeAttribute("aria-busy");
  }
}
tripsButton.onclick = () => openTrips();
$("#punch").onclick = () => openTrips(true);
const challenge = query.get("challenge");
if (/^[a-z0-9]{1,12}$/i.test(challenge ?? "")) {
  window.addEventListener("load",()=>openTrips(false,challenge),{once:true});
} else if (query.get("ships") === "1") {
  window.addEventListener("load",()=>openTrips(false,null,false,true),{once:true});
} else if (query.get("sheet") === "1") {
  window.addEventListener("load",()=>openTrips(false,null,true),{once:true});
}
document.addEventListener("click", e => {
  if (trips?.active && e.target.closest?.("#home,#region,#flyover,#search,nav,#status,#help"))
    trips.close();
}, true);
window.addEventListener("keyup", travel.release);
for (const event of ["blur", "focusin", "visibilitychange"])
  window.addEventListener(event, travel.clear, true);
window.onkeydown = (e) => {
  if (e.defaultPrevented || e.isComposing || e.target.isContentEditable ||
      e.target.matches?.("textarea,select")) return;
  if (e.key === "Escape" || e.metaKey || e.ctrlKey || e.altKey) travel.clear();
  if (e.key === "Escape" && e.repeat) return;
  if (e.key === "Escape" && !$("#finder").hidden) {
    e.preventDefault();
    $("#finder").hidden = true;
    $("#search").focus({preventScroll:true});
    return;
  }
  if (!e.repeat && !e.altKey && e.target.tagName !== "INPUT" &&
      ((e.key === "/" && !e.metaKey && !e.ctrlKey) || ((e.metaKey || e.ctrlKey) && !e.shiftKey && e.key.toLowerCase() === "k"))) {
    e.preventDefault();
    if ($("#finder").hidden) $("#search").click();
    $("input").focus();
    $("input").select();
    return;
  }
  if (e.key !== "Escape" && e.target.closest?.("#finder")) return;
  if (e.key === "Escape") steer(false);
  if (!trips?.active && e.target.tagName !== "INPUT" &&
      !e.altKey && !e.metaKey && !e.ctrlKey) {
    if (e.code === "KeyE" && !e.repeat && $("#finder").hidden && $("#source").hidden &&
        (walking ? walkHud?.boardNearest() : chasing && rideExit?.exit())) {
      e.preventDefault();
      return;
    }
    if (travel.press(e, chasing)) {
      if (!e.repeat && !steering && !chasing && !e.code.startsWith("Arrow")) steer(true);
      interruptTour();
      e.preventDefault();
      return;
    }
    if (!chasing && e.key.toLowerCase() === "l" && !e.repeat) {
      interruptTour();
      $("#source").hidden = true;
      return steer(!steering);
    }
  }
  if (e.key === "Escape" && trips?.active) return trips.close();
  if (e.target.tagName !== "INPUT") {
    if (!e.altKey && !e.ctrlKey && !e.metaKey && !e.repeat && ["g","t"].includes(e.key.toLowerCase()))
      return openTrips(e.key.toLowerCase() === "t");
    if (e.key.toLowerCase() === "r" && !e.ctrlKey && !e.metaKey && !e.altKey && !e.repeat) board();
  }
  if (e.key === "Escape") {
    $("#finder").hidden = $("#source").hidden = true;
    choose(null);
  }
};
const vector = new T.Vector3();
function screen(x, z, y = 4, out = {}) {
  vector.set(x, regional ? 0 : heightAt(x, z) + y, z).project(camera);
  out.x = ((1 + vector.x) * w) / 2;
  out.y = ((1 - vector.y) * h) / 2;
  out.visible = vector.z < 1 && vector.z > 0;
  return out;
}
const cities = [
  ["HELSINKI", 60.17, 24.94],
  ["ESPOO", 60.205, 24.656],
  ["VANTAA", 60.293, 25.04],
  ["TAPIOLA", 60.176, 24.805],
  ["VUOSAARI", 60.207, 25.144],
  ["LEPPÄVAARA", 60.22, 24.81],
  ["AIRPORT", 60.317, 24.969],
].map(([n, a, b]) => [n, ...project(a, b)]);
const districts = [
  ["KAMPPI", 60.1679, 24.9304],
  ["KLUUVI", 60.1717, 24.9453],
  ["KAARTINKAUPUNKI", 60.1651, 24.9488],
  ["KRUUNUNHAKA", 60.1739, 24.956],
  ["PUNAVUORI", 60.1615, 24.936],
  ["KATAJANOKKA", 60.1667, 24.9695],
  ["ETU-TÖÖLÖ", 60.176, 24.924],
  ["KALLIO", 60.184, 24.95],
  ["ULLANLINNA", 60.158, 24.951],
  ["RUOHOLAHTI", 60.163, 24.914],
].map(([n, a, b]) => [n, ...project(a, b)]);
function useRibbon(v) {
  return !regional && dist < 850 && v.mode !== "metro";
}
const artwork = markerArt();
let overlayEmpty = true;
const visible = [], dots = [], places = [], markerPool = [], hitPool = [];
const previousLabels = new Set();
const regionalColors = {bus:"#027ac0",tram:"#008455",metro:"#e75d18",train:"#7342b2",ferry:"#027b93"};
const lineWidth = new Map();
function badgeRadius(line) {
  let r = lineWidth.get(line);
  if (r === undefined) {
    r = Math.max(18, ctx.measureText(line).width / 2 + 10);
    if (lineWidth.size >= 1024) lineWidth.clear();
    lineWidth.set(line,r);
  }
  return r;
}
function addHit(list, x,y,w,id,h) {
  const box = hitPool[pins.length+dots.length] ??= {};
  box.x=x;box.y=y;box.w=w;box.h=h;box.id=id;
  list.push(box);
}
function draw(activePath, vehicle, inRange) {
  routeCount=0;
  if (chasing || trips?.quiet || flight !== null || paused !== null) {
    if (!overlayEmpty) {
      ctx.clearRect(0, 0, w, h);
      pins.length = 0;
      previousLabels.clear();
      overlayEmpty = true;
    }
    return;
  }
  overlayEmpty = false;
  ctx.clearRect(0, 0, w, h);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  places.length = 0;
  if (finder?.map) {
    pins.length = visible.length = dots.length = 0;
    previousLabels.clear();
    return finder.map.draw(ctx, screen, stopLift, w, h, x, z, pins, addHit);
  }
  if (dist > 720) {
    for (let [n, a, b] of regional ? cities : districts) {
      let p = screen(a, b, 35);
      if (p.visible && p.x >= -130 && p.x < w+130 && p.y >= -60 && p.y < h+60) {
        if (!regional) artwork.district(ctx, p.x, p.y, n);
        places.push({ ...p, name: n });
      }
    }
  }
  if (activePath) {
    trace(
      ctx,
      screen,
      activePath,
      colors[vehicle.mode],
      dist,
      useRibbon(vehicle),
      w, h, markStop,
    );
  }
  pins.length = dots.length = 0;
  let count = 0;
  const labelRadius = Math.max(130, dist * 1.35);
  const radiusSquared = labelRadius ** 2;
  const dotOpacity = T.MathUtils.smoothstep(dist, 215, 285);
  for (let v of inRange) {
    if (filter && v.mode !== filter) continue;
    // Foreshortened streets used to collect hundreds of pins on the skyline.
    const gap2 = (v.x - x) ** 2 + (v.z - z) ** 2;
    if (!regional && v.id !== selected && gap2 > radiusSquared) continue;
    const marker = markerPool[count] ??= {p:{},v:null,index:count,priority:0,opacity:1};
    const p = screen(v.x, v.z, 4, marker.p);
    if (!p.visible || p.x < 0 || p.x > w || p.y < 0 || p.y > h) continue;
    if (
      dist < 220 &&
      v.id !== selected &&
      v.mode !== "metro" &&
      hiddenByBuilding(
        camera.position,
        v.x,
        heightAt(v.x, v.z) + 4,
        v.z,
        roofAt,
      )
    )
      continue;
    // Retain a readable badge when two services exchange depth order.
    marker.priority = v.id === selected ? 2 : Number(previousLabels.has(v.id));
    marker.opacity = regional || v.id === selected ? 1 :
      1 - T.MathUtils.smoothstep(gap2 / radiusSquared, .62, 1);
    if (marker.opacity < .05) continue;
    marker.v = v;
    count++;
    const c = colors[v.mode];
    if (regional) {
      artwork.regional(ctx, p.x, p.y, regionalColors[v.mode]);
      addHit(dots,p.x,p.y,6.5,v.id,6.5);
      continue;
    }
    if (v.mode === "metro") {
      ctx.globalAlpha = marker.opacity;
      const radius = v.id === selected ? 9 : 6;
      ctx.fillStyle = c;
      ctx.strokeStyle = "white";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      addHit(dots,p.x,p.y,radius+3,v.id,radius+3);
      continue;
    }
    if (!dotOpacity) continue;
    ctx.globalAlpha = marker.opacity * dotOpacity;
    artwork.dot(ctx, p.x, p.y, c);
  }
  ctx.globalAlpha = 1;
  if (regional) {
    for (const place of places) {
      place.y += placeOffset(place,dots);
      artwork.city(ctx, place.x, place.y, place.name);
    }
  }
  previousLabels.clear();
  orderMarkers(visible,markerPool,count);
  ctx.font = "bold 14px Arial";
  for (let { v, p, opacity } of visible) {
    const c = colors[v.mode],
      active = v.id === selected;
    let x = p.x,
      y =
        p.y -
        (active && v.mode !== "metro"
          ? Math.max(
              57,
              Math.min(h * 0.32, (h * dimensions(v.mode)[0] * 0.63) / dist),
            )
          : 37),
      r = badgeRadius(v.line);
    if (!active && markerOverlap(places,pins,x,y,r,dist>5000)) continue;
    if (
      y < 20 ||
      x < r ||
      x > w - r ||
      (!active &&
        ((y < 100 && (x < 280 || x > w - 285)) ||
          (y > h - 110 && Math.abs(x - w / 2) < 340) ||
          (x > w - 96 && Math.abs(y - h / 2) < 238)))
    )
      continue;
    if (!regional) ctx.globalAlpha = opacity;
    previousLabels.add(v.id);
    addHit(pins,x,y,r,v.id);
    const metro = v.mode === "metro";
    if (!regional || active) {
      ctx.fillStyle = c;
      const end = metro ? p.y - 6 : T.MathUtils.lerp(y + 22, p.y, dotOpacity);
      ctx.fillRect(x - .8, y, 1.6, end - y);
    }
    artwork.badge(ctx, x, y, r, c, active, regional, v.line, metro);
  }
  ctx.globalAlpha = 1;
  if (!regional) finder?.draw(ctx, screen, stopLift);
  pins.push(...dots);
}
// Reuse the last street draw's cars and fully open, detailed bus cabins.
const platform = { history, height: heightAt, obstacles: nearbyObstacles, roof: roofAt };
const models = fleet(scene, renderer, $("#portrait"), receiveCrowd, updateTraffic.prepare, () => quality);
const street = {};
let lastTiles = -Infinity, firstFlightFrame;
let frames = 0,
  last = 0;
let view = { angle: 0, lift: 0 },
  viewTime = 0;
function frame(now) {
  if (travel.active && (flight !== null || trips?.active || document.hidden)) travel.clear();
  const moving = travel.active || touchStick?.active || flight !== null || follow || pointers.size > 0 || gesture !== null ||
    Math.abs(dist-targetDist) > .001 * dist || navigating(now);
  const targetRate = clockRate.rate(now, moving, dist);
  if (document.hidden || !clockRate.ready(now, targetRate)) {
    budget.tick(now, !document.hidden);
    if (!document.hidden && !regional) bindTile(renderer, camera, true);
    requestAnimationFrame(frame);
    return;
  }
  budget.tick(now, false);
  monitor?.begin(now, targetRate, rideFrame);
  // One animation instant for the ferry camera, vehicle poses,
  // reflections, terrain and sky, regardless of pass order.
  waveTime.value = now * 0.001;
  magnify.step(now - viewTime);
  if (touchStick?.active) {
    gestureWork(now);
    touchStick.move(Math.min(50, now - viewTime), walking ? moveGround : moveFly, walking, dist);
  }
  if (travel.active) {
    gestureWork(now);
    travel.step(now - viewTime, dist, walking ? moveGround : moveFly, turnView, walking);
  }

  // Hold the opening shot while the central tile is constructed. Never
  // block input or the rest of the city if that request fails.
  if (flight === null) firstFlightFrame = undefined;
  else firstFlightFrame ??= now;
  const flying = flight !== null && (flight > 0 || atCentralStation() || now - firstFlightFrame > 3200);
  const delta = flightStep(now, flying && !document.hidden);
  if (flight !== null) {
    flight += delta;
    [x, z, dist, el, yaw] = flyover(flight);
    dist *= clamp((0.85 * h) / w, 1, 1.85);
    targetDist = dist;
  } else dist += (1 - Math.exp(-11.9 * Math.min(.09, (now - viewTime) * .001))) * (targetDist - dist);
  const flyingFree = steering && !walking;
  if (flyingFree) positionFly();
  const localView = dist < 2000 && !regional && !selected && !trips?.active &&
    !startRide && $("#finder").hidden;
  const idleLocal = targetRate <= 12 && localView;
  // Input, camera cuts and resize wake the high-rate path before sampling.
  const idlePlanes = idleLocal && dist > 850 && dist < 1550 && el >= .54 ? roadView.planes : null;
  const feed = read(now, x, z, localView ? dist : 0, !idleLocal, idlePlanes,
    follow && selected ? online : undefined);
  const inRange=feed.local;
  vehicles = feed.vehicles;
  if (feed.online !== online || (!feedTime && feed.time)) stamp = 0;
  online = feed.online;
  feedTime = feed.time;
  feedSecond = Math.floor(feedTime);
  monitor?.mark(3);
  if (startRide && vehicles.length) {
    startRide = false;
    choose(rideId || vehicles[0].id);
    trackCamera(
      !!rideId || startSeat || (replayCrossing && query.get("view") === "deck"),
      startDriver,
      startSeat,
      startOperator,
    );
    dist = targetDist;
  }
  let v = vehicles.find((a) => a.id === selected);
  const wasWaiting = !!heldPose;
  if (follow && selected && online && rideStream &&
      (!feed.connected || !v || feedTime - v.time > 12)) {
    // The background worker sleeps after 20 seconds. Reports arrive in
    // arbitrary order when it reconnects, and pruning can remove the old
    // stream. Hold just this vehicle at its last sampled location.
    waitingSince ??= now;
    if (now - waitingSince < 60000) {
      heldPose ??= { ...rideStream.pose, speed: null, delay: null, doors: null, acceleration: null };
      if (v) vehicles[vehicles.indexOf(v)] = heldPose;
      else vehicles.push(heldPose);
      v = heldPose;
    } else {
      choose(null);
      v = null;
      popup("No new reports from this vehicle. Ride ended.");
    }
  } else {
    if (v && follow && online) rideStream = history(v.id, true);
    waitingSince = heldPose = null;
  }
  if (wasWaiting !== !!heldPose) {
    stamp = 0;
    lastReport = vehicleTick = -1;
  }
  if (now - stamp > 500 || !stamp) {
    stamp = now;
    setHidden("#station-board", !!selected || regional || flight !== null ||
      dist > 260 || x < -40 || x > 275 || z < -35 || z > 485);

    if (feed.time) {
      const clockText = timeText(feed.time * 1000);
      if ($("time").textContent !== clockText) $("time").textContent = clockText;
      const status = heldPose ? "Reconnecting" : online ? "Live" : "Replay";
      if ($("#status").textContent !== status) $("#status").textContent = status;
      $("#status").classList.toggle("live", online && !heldPose);
      for (const mode of modes) modeCounts[mode] = 0;
      for (const vehicle of vehicles) modeCounts[vehicle.mode]++;
      for (const b of $("nav").children) {
        const count = String(b.dataset.mode ? modeCounts[b.dataset.mode] : vehicles.length);
        if (b.lastChild.textContent !== count) b.lastChild.textContent = count;
      }
    }
  }
  if (selected && !v) choose(null);
  const activePath = route(v);
  // Read the HUD and physical instrument screens from the same feed sample.
  const tick = Math.floor(now / 250);
  if (v) {
    const noCab = v.mode !== "bus" && v.mode !== "tram" && v.mode !== "train";
    setHidden("#chase", v.mode === "metro");
    setHidden("#cab", noCab);
    setHidden("#seat", v.mode === "metro");
    setHidden("#alongside", noCab && v.mode !== "ferry");
    if (follow) {
      if (chasing && !driverRide && !(alongside && (v.mode === "ferry" || v.mode === "train"))) {
        const direction = (-v.angle * Math.PI) / 180;
        const aim =
          v.mode === "ferry"
            ? direction + ferryOffset()
            : alongside && frontRide
              ? direction - frontAngle
              : chaseBearing(
                  alongside ? direction + 2.225 : direction,
                  yaw,
                  targetDist,
                  nearbyObstacles(v.x, v.z, targetDist, alongside),
                  alongside
                    ? (dx, dz) => Number.isFinite(roofAt(v.x + dx, v.z + dz))
                    : undefined,
                );
        const difference = aim - yaw;
        const turn = Math.atan2(Math.sin(difference), Math.cos(difference));
        const dt = clamp((now - viewTime) * 0.001, 0, 0.1);
        yaw += clamp(turn * (1 - Math.exp(-dt * 5)), -1.7 * dt, 1.7 * dt);
      }
      x = v.x;
      z = v.z;
      // Keep the trailing cab above the control strip. Aim into the last
      // coach and follow its actual lateral displacement on curves.
      if (chasing && !alongside && v.mode === "train") {
        const dir = (-v.angle * Math.PI) / 180;
        const offset = v.railOffsets?.[2] ?? 0;
        x += Math.sin(dir) * 24 + Math.cos(dir) * offset;
        z += Math.cos(dir) * 24 - Math.sin(dir) * offset;
      }
    }
    if (
      vehicleTick !== tick ||
      !$("#line").textContent ||
      $("#line").dataset.id !== v.id
    ) {
      vehicleTick = tick;
      if (driverRide) rideExit?.refresh(tick);
      const line = $("#line"), name = names[v.mode] + "  " + v.line;
      if (line.dataset.id !== v.id) line.dataset.id = v.id;
      if (line.textContent !== name) {
        line.textContent = name;
        line.style.color = colors[v.mode];
      }
      const heading = $("#info h2"), report = $("#info p");
      if (heading.textContent !== v.to) heading.textContent = v.to;
      const speed = (v.speed == null ? "—" : Math.round(v.speed * 3.6)) + " km/h";
      if (touchScreen && line.dataset.speed !== speed) line.dataset.speed = speed;
      const detail = speed + "   ·   Vehicle " +
        v.id +
        (driverRide
          ? seatRide && !operatorSeat ? " · Passenger"
            : v.mode === "ferry" ? " · Bridge"
            : v.mode === "train" && !operatorSeat ? " · Simulated carriage" : " · Simulated driver"
          : activePath
            ? " · Estimated route"
            : "");
      if (report.textContent !== detail) report.textContent = detail;
    }
    if (heldPose && !wasWaiting) {
      $("#telemetry").hidden = false;
      $(".speed-history").disabled = true;
      $("#speed-path").setAttribute("d", "");
      $(".timing strong").textContent = "Last known position";
      $(".timing small").textContent = "Waiting for a report";
    }
    if (!heldPose && (lastReport !== feedSecond || reportId !== v.id || reportOnline !== online)) {
      lastReport = feedSecond;
      reportId = v.id;
      reportOnline = online;
      const stream = history(v.id, online);
      const chart = speedTrace(stream.points, stream.cursor, feedSecond);
      const age = feedSecond - v.time;
      $("#telemetry").hidden = !chart.path && !Number.isFinite(v.delay);
      $(".speed-history").disabled = !chart.path;
      $(".speed-history").style.color = colors[v.mode];
      $("#speed-path").setAttribute("d", chart.path);
      $("#speed-path").setAttribute("transform", "translate(2 23) scale(1 " + (-20/chart.scale) + ")");
      $(".timing strong").textContent = age > 9 ? "Stale report" : age < 0 ? "Awaiting data" : offsetText(v.delay);
      $(".timing small").textContent = age > 9 ? age + " s behind" : doorLabel(v.doors) || "vs schedule";
    }
    const prompt = chasing ? "Unlock" : follow ? "Stop following" : "Follow vehicle";
    if ($("#follow").textContent !== prompt) $("#follow").textContent = prompt;
  }
  x = clamp(x, limits[0] + 100, limits[1] - 100);
  z = clamp(z, limits[2] + 100, limits[3] - 100);
  if (dist > 2700 || targetDist >= (touchScreen ? 1800 : regionalStart)) prepareOverview();
  // A ride or gesture may have begun while the module was loading.
  if (mountOverview && (needsOverview() || (idleLocal && idleOverview()))) {
    try {
      overview = mountOverview();
      if (dist < regionalStart) overview(x, z, regionalStart, yaw, w, h);
    } catch (error) {
      console.warn("Regional map unavailable", error);
    }
    mountOverview = null;
  }
  // Keep the current map through small pinch reversals at the boundary.
  const enabled = dist >= regionalStart + (regional ? 0 : 100) && !!overview;
  if (enabled !== regional) {
    regional = enabled;
    document.body.classList.toggle("regional", regional);
    lastTiles = -Infinity;
  }
  if (!regional && overview && (idleLocal || needsOverview())) overview.resume();
  // Compose above the vehicle panel without moving the tracked ground point.
  const onTrain = alongside && v?.mode === "train";
  const onRoof = onTrain && !driverRide;
  const onDeck = alongside && v?.mode === "ferry";
  const seated = (seatRide || (onTrain && driverRide)) && v && (onDeck || models.ready(v.mode)) && dist < 105;
  const fov = walking ? 68 * walkZoom : flyingFree ? flyFov : (onRoof ? 54 : seated ? (w < h ? 86 : 74) : 45) * rideZoom;
  const near = walking || (flyingFree && dist < 30) ? .12 : seated || onRoof ? 0.169 : 1;
  if (camera.fov !== fov || camera.near !== near) {
    camera.fov = fov;
    camera.near = near;
    camera.updateProjectionMatrix();
  }
  const shift =
    !steering && !seated && !onRoof && !onDeck && selected && !regional && w < 660 && h > w
      ? Math.min(h * 0.19, 154)
      : 0;
  if (shift && !camera.view?.enabled)
    camera.setViewOffset(w, h, 0, shift, w, h);
  else if (!shift && camera.view?.enabled) camera.clearViewOffset();
  // Slide the eye and its focus together. Only continuous free navigation
  // has a previous position. Flights, tracking and destination cuts retain
  // their own sightline and clearance rules.
  const free = !steering && !follow && !chasing && flight === null && dist < 600;
  if (freeEye && free && dist * Math.sin(el) < 70) {
    const reach = dist * Math.cos(el);
    const ex = x + reach * Math.sin(yaw), ez = z + reach * Math.cos(yaw);
    if (Math.abs(ex - camera.position.x) + Math.abs(ez - camera.position.z) > 1e-5) {
      const safe = slideEye(camera.position, ex, ez, roofAt, entranceFloor);
      if (safe) {
        x += safe.x - ex;
        z += safe.z - ez;
      }
    }
  }
  // A search result animates distance for many frames. Avoid sliding its
  // destination sideways while the approach travels past other buildings.
  freeEye = free && (freeEye || Math.abs(targetDist - dist) < 0.01);
  if (walking) {
    const landing = walkLanding(x, z, walkRoof, freeCameraGround);
    if (landing === false) {
      steer(true);
      popup("No open ground nearby. Try Walk over a street or square.");
    } else if (landing) {
      x = landing.x;
      z = landing.z;
    }
  }
  const surface = regional ? 0 : heightAt(x, z);
  const cab = onTrain ? roofView(v, dimensions(v.mode)[0], heightAt, w < h, seated ? (operatorSeat ? "driver" : seatRide ? "seat" : "window") : trainRide==="side"?"side":"roof") : onDeck
    ? deckView(v, waveTime.value, surface, seated ? (operatorSeat ? "bridge" : "bench") : "deck")
    : driverRide && v
      ? cabView(v, dimensions(v.mode)[0], w < h, heightAt, seated, seated && !operatorSeat)
      : null;
  if (cab) yaw = cab.yaw;
  view =
    steering ? {angle: walking ? -walkPitch : el, range: dist, lift: 0} : onTrain || onDeck || seated
      ? { angle: cab.pitch, range: cab.distance, lift: 0 }
      : clearView(
          x,
          z,
          yaw,
          cab?.pitch ?? pitch(),
          cab?.distance ?? dist,
          follow,
          (a, b) => Math.max(0, roofAt(a, b, !!follow) - surface),
          view,
          (now - viewTime) * 0.001,
          (a, b) => (follow ? heightAt : freeCameraGround)(a, b) - surface,
        );
  const focusBlend = 1 - Math.exp(-.01046 * Math.min(90, now - viewTime));
  viewTime = now;
  const { angle: elevation, range } = view;
  camera.position.set(
    x + range * Math.cos(elevation) * Math.sin(yaw),
    surface + range * Math.sin(elevation),
    z + range * Math.cos(elevation) * Math.cos(yaw),
  );
  const subjectHeight = landmarkAim(subject, x, z, range);
  aimHeight += (subjectHeight - aimHeight) * focusBlend;
  if (Math.abs(aimHeight - subjectHeight) < 0.001) aimHeight = subjectHeight;
  // Centre the projected ends of an oblique vehicle. The end nearest
  // the lens otherwise fills a disproportionate part of the frame.
  const heading = alongside ? (-v.angle * Math.PI) / 180 : 0;
  const offset = cab
    ? 0
    : alongside && frontRide
      ? 1.6 - dimensions(v.mode)[0] / 2
      : alongside
        ? sideAim(
            yaw - heading,
            range * Math.cos(elevation),
            w / h,
            dimensions(v.mode)[0],
            // The mirrors and tram bumper project beyond the nominal body.
            v.mode === "bus" ? 3.37 : dimensions(v.mode)[1],
            v.mode === "bus" ? 0.34 : 0.65,
          )
        : 0;
  if (walking) {
    walkHud?.update(now, x, z, yaw, walkChoices, getOn);
    camera.position.set(x, freeCameraGround(x,z) + 1.7, z);
    camera.rotation.set(walkPitch, yaw, 0, "YXZ");
  } else if (flyingFree) {
    camera.position.copy(eye);
    camera.rotation.set(-el, yaw, 0, "YXZ");
  } else if (cab) camera.lookAt(x + cab.aim.x, surface + cab.aim.y, z + cab.aim.z);
  else
    camera.lookAt(
      x + Math.sin(heading) * offset,
      surface +
        (alongside
          ? 1.35
          : chasing
            ? v.mode === "ferry"
              ? 4.1
              : 1.8
            : aimHeight),
      z + Math.cos(heading) * offset,
    );
  if (chasing && (lookYaw || lookPitch)) {
    head.setFromQuaternion(camera.quaternion, "YXZ");
    head.y += lookYaw;
    head.x = clamp(head.x + lookPitch, -1.52, 1.52);
    camera.quaternion.setFromEuler(head);
  }
  camera.updateMatrixWorld();
  monitor?.mark(4);
  // Keep the worker pump responsive during initial streaming. A settled
  // aerial camera only needs to check asynchronous upgrades periodically.
  const tileInterval = idleLocal && dist>850 && now>6500 ? 640 : 180;
  if (rideFrame !== 1 && now - lastTiles > tileInterval) {
    const fastFly = beginPrediction(
      now, x, z, dist, follow ? v : null, activePath, flyingFree ? camera : null,
      follow && cab && v && !heldPose ? history(v.id, online) : null, feedTime,
    );
    detail(x, z, quality, regional ? dist : Math.min(dist,regionalStart-1), camera, renderer, fastFly);
    finishPrediction(now);
    lastTiles = now;
  }
  monitor?.mark(5);
  const bearing = cab
    ? Math.atan2(
        camera.position.x - x - cab.aim.x,
        camera.position.z - z - cab.aim.z,
      )
    : yaw;
  $("#north svg").style.transform = "rotate(" + (bearing + lookYaw) + "rad)";
  const toggle = regional || el > 1.5 ? "3D" : "2D";
  if ($("#tilt").textContent !== toggle) $("#tilt").textContent = toggle;
  let unit = (range * 0.828) / h,
    meters =
      [0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000].find(
        (n) => n / unit > 45,
      ) || 1000;
  // Quantize subpixel changes so the footer needn't reflow every frame.
  const scaleWidth = Math.round(meters / unit) + "px";
  if ($("#scale").style.width !== scaleWidth) $("#scale").style.width = scaleWidth;
  const legend = meters < 1000 ? meters + " m" : meters / 1000 + " km";
  if ($("#scale").textContent !== legend) $("#scale").textContent = legend;
  if (!regional) monitor?.gpu();
  let cars, pedestrians;
  if (!regional) {
    streetFocus(street, x, z, range, camera.position);
    updateStops(street.x, street.z, street.range);
    updateSignals(street.x, street.z, street.range, signalPoles);
    // Include offscreen actors only on frames that redraw a visible pane.
    roadView.setFromProjectionMatrix(roadMatrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    const mirrorView = planGlazing(camera, dist, quality, now);
    const liveBus = online && (!filter || filter === "bus") && !heldPose;
    if (liveBus && models.openBuses.length && !platform.loading && !(platform.retry > now)) {
      platform.loading = true;
      import("./bus-transfer.js").then(({ transfers }) => {
        platform.update = transfers();
      }).catch(() => {
        platform.loading = false;
        platform.retry = performance.now() + 60000;
      });
    }
    if (platform.update) {
      platform.live = liveBus;
      platform.open = models.openBuses;
      platform.time = feedTime;
      platform.stops = nearbyStops;
      platform.vehicles = inRange;
    }
    pedestrians = updateCrowd(street.x, street.z, street.range, now * 0.001, camera.position, undefined, roadView, mirrorView, platform);
    cars = updateTraffic(street.x, street.z, street.range, now * 0.001, inRange, camera.position, pedestrians, roadView, mirrorView, idleLocal ? 1/targetRate : 0);
    platform.cars = cars;
  }
  updateAmbience(now, camera, vehicles, seated, regional, cars, pedestrians, seated && v, rideExit?.nextStop);
  if (!regional) updateStreet(street.x, street.z, street.range, quality, renderer.domElement.height, camera.position);
  if (!regional) updateSun(renderer, scene, x, z, dist, zooming() || rideFrame === 1);
  monitor?.mark(6);
  const windscreen = driverRide && !seated && !onDeck && !onTrain && cab;
  updateVehicleEnvironment(
    renderer,
    scene,
    windscreen ? x + cab.aim.x : x,
    windscreen ? z + cab.aim.z : z,
    dist,
    quality,
    now,
    !rideFrame && follow && v && !regional && v.mode !== "metro",
    !!windscreen,
  );
  models.instruments(seated || (v?.mode==="train" && dist<105) ? v : null, activePath, tick * 0.25);
  models(inRange, filter, v, x, z, dist, seated, camera, regional, chasing || foldedVehicle || h <= 650);
  drawRoute(
    !chasing && activePath && useRibbon(v) ? activePath : null,
    v && colors[v.mode],
    renderer.domElement.height / h,
  );
  // Spread a hard camera cut across consecutive draws. Rebuild local
  // shadows and tile visibility first, then resume environment probes.
  if (rideFrame && ++rideFrame > 2) rideFrame = 0;
  monitor?.mark(7);
  if (regional) {
    activeWeather?.update(now, null, online, true);
    overview(x, z, dist, yaw, w, h, true);
  }
  else {
    updateWakes(inRange, filter, x, z);
    trips?.water?.(now, vehicles);
    updateGulls(camera, now * 0.001);
    updateReflection(
      renderer,
      scene,
      camera,
      dist,
      quality,
      now,
      chasing && v?.mode === "ferry",
    );
    renderGlazing(renderer, scene, models.mirror);
    forwardCrowd();
    const parked = targetRate <= 12 && dist > 850 && now > 5500;
    bindTile(renderer, camera);
    // Check net motion across all touch events in this frame. Above
    // 2300 m the camera also tilts as it transitions to the regional map.
    const slowPinch = pinchStart !== undefined && dist < 2300 &&
      Math.abs(dist - pinchStart) <= .002 * pinchStart;
    const panning = (pinchStart !== undefined ? slowPinch : travel.active || now - lastPan < 55) &&
      !follow && flight === null && dist > 850;
    // Keep near glass and walk views native. A multisample refresh also
    // needs a separate depth resolve and raised street p95 in both views.
    const streetCache = !renderer.sceneSamples && dist >= 22 && targetRate >= 30;
    const settling = !parked && (dist > 850 || streetCache) && now > 5500 &&
      !follow && flight === null && !travel.active && !gesture && !pointers.size;
    activeWeather?.update(now, (seated || windscreen) && !onDeck ? v : null, online, false);
    try {
      renderCity(renderer, scene, camera, quality, parked ? now : 0, panning ? now : 0, settling ? now : 0, dist > 850 ? 100 : 46);
    } finally {
      activeWeather?.hide();
    }
  }
  pinchStart = undefined;
  monitor?.mark(8);
  draw(activePath, v, inRange);
  if (trips?.active) trips.frame(now);
  monitor?.mark(9);
  monitor?.finish(regional, dist, x, z);
  if (now > 2700 && !regional) {
    const next = budget.sample(now, targetRate < 60);
    if (next !== quality && !navigating()) {
      quality = next;
      resize();
    }
  }
  if (++frames && now - last > 1000) {
    const rate = Math.round((frames * 1000) / (now - last));
    if (targetRate >= 60) sampleCounts(rate,online);
    $("#fps").textContent = rate + " FPS" + (targetRate <= 15 ? " · idle" : "");
    if (now>1500 && (!stopsPrimed || !regionPrimed || !materialsPrimed) && !regional)
      window.requestIdleCallback?.(warmNavigation);
    if (!compact && now > 5000 && rate >= 11 && targetRate === 12 && dist < 1750 && !regional && !navigating())
      warmPhotos(x, z, dist, () => !document.hidden && !navigating() && flight === null && !follow && !regional);
    frames = 0;
    last = now;
    if (!$("#finder").hidden) {
      if (!$("#results").children.length) results();
      else finder?.refreshSaved();
    }
  }
  requestAnimationFrame(frame);
}
if (
  !startTour &&
  !replayCrossing &&
  !rideId &&
  (stationLight === "day" || stationLight === "night")
) {
  const viewName = query.get("view");
  const places = stationViews();
  const stationKey = [
    "entrance", "clock", "forecourt", "k", "l", "lanterns",
    "glass", "shelter", "waiting", "map", "line23", "wing", "base", "east-roof", "grilli", "kaivokatu", "lights", "junction", "stairs", "easttracks", "stop12", "westtracks",
    "lasipalatsi",
  ];
  const tour = harborTour ? harborViews() : districtTour ? districtViews : streetTour ? streetViews : null;
  const place = tour
    ? (tour.find(([key]) => key === viewName) ?? tour[0]).slice(1)
    : (places[stationKey.indexOf(viewName)] ?? places[0]);
  goToPlace(...place.slice(1));
  dist = targetDist;
  aimHeight = landmarkAim(subject, x, z, dist);
}
loadTerrain().then(startMap);
function startMap() {
  const pole = query.get("stop");
  const update=query.get("appUpdate");
  if(update)loadFinder().then(()=>finder?.recover(update));
  if (pole && (pole === "nearby" || /^\p{L}{1,2}\d{4}(?:-\d{7})?$/u.test(pole)) && !startTour && !rideId && !replayCrossing) {
    $("input").value = pole;
    $("#finder").hidden = false;
    results();
  }
  if (hasReports()) models.prepareOpening();
  // Submit static shader variants before generating meshes on the CPU.
  if (renderer.extensions.has("KHR_parallel_shader_compile"))
    compileCity(renderer, scene, camera, quality);
  window.requestIdleCallback?.(() => { if (!document.hidden && !navigating()) models.warmCabins(); });
  landmarks(terrainLayer, models.openingLandmarks);
  harbor(terrainLayer);
  requestAnimationFrame(now => {
    frame(now);
    prepareAssets();
    setTimeout(() => { bazaar = market(terrainLayer); }, 0);
    setTimeout(() => { terrainLayer.add(memorial()); }, 0);
  });
}
