import { cameraCell } from "./radar-cell.mjs";
import { kaisaniemi } from "./station-cache.mjs";
import { observations, sample } from "./weather-state.mjs";
import { roadUniforms } from "./road-light.js";
import { filmStrength, surfaceRain } from "./surface-rain.mjs";
import { coverFor } from "./snow.js";
import { skyLayer } from "./weather-sky.mjs";
import { bumpSky, setWeatherAir } from "./lighting.js";
import { chillSea } from "./sea-winter.js";
export function createWeather(
  {
    skyNoise,
    scene,
    camera,
    renderer,
    heightAt,
    roofAt,
    shelters,
    daylight,
    compact,
    wake,
    attach,
    live,
    snowfall,
  },
  options = {},
) {
  const feed = observations(
    options.worker ??
      (() =>
        new Worker(new URL("./weather.worker.mjs", import.meta.url), {
          type: "module",
        })),
    options.clock ?? Date.now,
    options.stationCache ?? kaisaniemi,
  );
  const load = options.load ?? (() => import("./precipitation.mjs"));
  const clock = options.clock ?? Date.now;
  const doc = options.doc ?? document;
  let mode = "off",
    sky,
    rain,
    spray,
    canopies,
    precipitation,
    snapshot,
    wet,
    loading,
    error,
    observed,
    last = -Infinity,
    lastX,
    lastZ,
    cell,
    listener;
  const opts = {};
  let audible = 0;
  let film = surfaceRain(),
    strength = 0;
  function pause() {
    film = surfaceRain();
    audible = 0;
    feed.pause();
    last = -Infinity;
    setWeatherAir(0, 0);
    hide();
  }
  function visibility() {
    if (doc.hidden) pause();
    else wake();
  }
  function select(key) {
    if (!["off", "rain", "snow", "frost", "live"].includes(key)) return;
    if (mode !== key) {
      pause();
      if (mode === "off") doc.addEventListener("visibilitychange", visibility);
      mode = key;
      wet = null;
      error = null;
      if (mode === "off") {
        doc.removeEventListener("visibilitychange", visibility);
        sky?.dispose();
        canopies?.dispose();
        canopies = null;
        spray?.dispose();
        spray = null;
        rain?.dispose();
        rain = null;
        sky = null;
        snowfall?.(0);
      }
      attach(mode === "off" ? null : controller);
    }
    refresh(live());
    wake();
  }
  function refresh(online) {
    if (mode === "live" && online && !doc.hidden) feed.due();
    else if (observed) feed.pause();
    observed = mode === "live" && online;
    const pos = camera.position,
      now = clock();
    lastX = pos.x;
    lastZ = pos.z;
    cell = cameraCell(lastX, lastZ);
    snapshot = sample(mode, feed.cache, pos, now, online);
    if (chillSea((snapshot.demo || snapshot.station)?.t2m)) bumpSky();
    wet = null;
    if (snapshot.rate && precipitation) {
      wet = precipitation.conditions(
        snapshot.grid,
        snapshot.station,
        snapshot.lat,
        snapshot.lon,
        now,
        snapshot.demo,
      );
    } else if (snapshot.rate && !loading && !error) {
      loading = true;
      load()
        .then((module) => {
          precipitation = module;
          last = -Infinity;
          wake();
        })
        .catch(() => {
          error = "Precipitation unavailable";
        })
        .finally(() => {
          loading = false;
        });
    }
    strength = filmStrength(wet);
    // Live cover follows the depth measured at Kaisaniemi.
    if (mode !== "off")
      snowfall?.(mode === "snow" || mode === "frost" ? 1 : mode === "live" ? coverFor(snapshot.station?.snow_aws) : 0);
    options.status?.(snapshot, feed.pending.size, error);
    listener?.(snapshot, feed.pending.size, error);
  }
  function sync(now, online) {
    const p = camera.position;
    const moved = lastX !== p.x || lastZ !== p.z;
    if (
      now - last > 500 ||
      observed !== (mode === "live" && online) ||
      (observed && moved && snapshot.grid && cameraCell(p.x, p.z) !== cell)
    ) {
      last = now;
      refresh(online);
    }
  }
  function prepareCrowd(now, online) {
    if (doc.hidden || mode === "off") return;
    sync(now, online);
    if (!strength || !wet || wet.snow >= .5 || (mode === "live" && !online)) return;
    const p = camera.position;
    if (p.y - heightAt(p.x, p.z) > 80) return;
    if (!canopies) {
      canopies = precipitation.umbrellas(compact, roofAt);
      scene.add(canopies.mesh);
    }
    canopies.begin(strength, daylight.value);
    return canopies;
  }
  function update(now, frame) {
    const { cabin, online, regional, view, cars, actors } = frame;
    audible = 0;
    roadUniforms.roadFilm.value = 0;
    if (doc.hidden || mode === "off") return;
    sync(now, online);
    const p = camera.position;
    if (
      regional ||
      (mode === "live" && !online) ||
      (!snapshot.cover && !snapshot.mist && snapshot.cloud === null && !wet && !sky)
    )
      return;
    if (p.y > 1600) return;
    const altitude = p.y - heightAt(p.x, p.z);
    const indoor = altitude < 125 && roofAt(p.x, p.z, true) > p.y + 0.1 &&
      roofAt(p.x, p.z, true, true) > p.y + 0.1;
    if (snapshot.cover || snapshot.mist || snapshot.cloud !== null) sky ??= skyLayer();
    sky?.update(now, snapshot, altitude);
    if (!indoor && altitude < 180) {
      const current = film(now, strength, p);
      if (snapshot.demo || snapshot.grid) roadUniforms.roadFilm.value = current;
    }
    if (!wet || indoor || altitude >= 180) return;
    if (!rain) {
      rain = precipitation.precipitation({ compact });
      scene.add(rain.mesh);
    }
    const water = roadUniforms.roadFilm.value;
    if (
      view &&
      strength > 0 &&
      water > 0.02 &&
      altitude < 60 &&
      (cars?.length || actors?.length)
    ) {
      if (!spray) {
        spray = precipitation.tyreSpray(compact, heightAt, roofAt);
        scene.add(spray.mesh);
      }
      spray.update(now, wet, water, daylight.value, p, frame);
    }
    opts.cabin = cabin;
    opts.day = daylight.value;
    opts.eye = p;
    const { width, height } = renderer.domElement;
    rain.cover.refresh(now, p, roofAt, shelters?.roofs, heightAt);
    if (rain.update(now, wet, width, height, altitude, opts))
      audible = Math.min(1, Math.sqrt(wet.rate / 6)) * (1 - wet.snow) *
        Math.max(0, 1 - altitude / 70);
  }
  function hide() {
    roadUniforms.roadFilm.value = 0;
    if (rain) rain.mesh.visible = false;
    if (spray) spray.mesh.visible = false;
    if (canopies) canopies.mesh.visible = false;
  }
  function subscribe(fn) {
    listener = fn;
    refresh(live());
    return {
      dispose() {
        if (listener === fn) listener = null;
      },
    };
  }
  function sound(field) {
    if (audible && mode !== "off" && wet) rain?.cover.sound(camera, audible, field);
  }
  const controller = { sound, select, prepareCrowd, update, hide, subscribe };
  return controller;
}
