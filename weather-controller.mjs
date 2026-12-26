import { foggy } from "./weather-air.js";
import { cameraCell } from "./radar-cell.mjs";
import { kaisaniemi } from "./station-cache.mjs";
import { observations, sample } from "./weather-state.mjs";
import { roadUniforms } from "./road-light.js";
import { filmStrength, surfaceRain } from "./surface-rain.mjs";
import { smoothTouch } from "./device.js";
import { wetStreet } from "./wet-street.js";
import { coverFor } from "./snow.js";
import { snowKeeps } from "./domain/usual-air.js";
import { skyLayer } from "./weather-sky.mjs";
import { bumpSky, setWeatherAir } from "./lighting.js";
import { chillSea } from "./sea-winter.js";
import { blowSea } from "./sea-wind.js";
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
    shown,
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
    lampLight,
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
  // Puddles fill after the stone is wet, and outlast it.
  const freshStreet = () => ({ film: surfaceRain(), pools: surfaceRain(6000, 26000) });
  let street = freshStreet(),
    strength = 0,
    soaked = 0,
    mirror;
  function pause() {
    street = freshStreet();
    soaked = 0;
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
    if (!["off", "rain", "snow", "frost", "fog", "shower", "live"].includes(key)) return;
    if (mode !== key) {
      // Rain that is switched off leaves a street that still has to dry.
      const drying = soaked > 0.02 && !doc.hidden && street;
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
        if (drying) street = drying;
        else mirror?.dispose();
        soaked = drying ? 1 : 0;
      }
      if (soaked) strength = 0;
      attach(mode === "off" && !soaked ? null : controller);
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
    blowSea(snapshot.demo || snapshot.station || undefined);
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
          if ((!compact || smoothTouch) && renderer.extensions) reflect(module);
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
      snowfall?.(mode === "snow" || mode === "frost" ? 1 : mode === "live" && snowKeeps(shown?.() ?? now, now) ? coverFor(snapshot.station?.snow_aws) : 0);
    options.status?.(snapshot, feed.pending.size, error);
    listener?.(snapshot, feed.pending.size, error);
  }
  // Links its programs first, so the mirror appears without a pause.
  function reflect({ wetMirror }) {
    wetMirror(renderer).then((ready) => {
      mirror = ready;
      wetStreet.mirror = mode === "off" && !soaked ? null : mirror;
    }).catch(console.warn);
  }
  // Water on the street for this frame, as long as there is any.
  function soak(now, target, p) {
    soaked = street.film(now, target, p);
    roadUniforms.roadFilm.value = soaked;
    roadUniforms.puddles.value = street.pools(now, target, p);
    // Whole turns of every ring, so that none jumps.
    roadUniforms.rainClock.value = strength > 0 ? (now * 0.001) % 600 : -1;
    wetStreet.mirror = mirror ?? null;
    mirror?.expire(performance.now());
  }
  function dryUp(now) {
    const p = camera.position;
    soak(now, 0, p);
    if (soaked) return;
    wetStreet.mirror = null;
    mirror?.dispose();
    attach(null);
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
    const { cabin, online, regional, view, cars, actors, outdoors } = frame;
    audible = 0;
    roadUniforms.roadFilm.value = 0;
    if (doc.hidden) return;
    if (mode === "off") return regional ? undefined : dryUp(now);
    sync(now, online);
    const p = camera.position;
    if (
      regional ||
      (mode === "live" && !online) ||
      (!snapshot.cover && !snapshot.mist && snapshot.cloud === null && !snapshot.showers.length && !wet && !sky)
    )
      return;
    if (p.y > 1600) return;
    const altitude = p.y - heightAt(p.x, p.z);
    // A film stays in the street, also close beside a wall.
    const indoor = !outdoors && altitude < 125 && roofAt(p.x, p.z, true) > p.y + 0.1 &&
      roofAt(p.x, p.z, true, true) > p.y + 0.1;
    if (snapshot.cover || snapshot.mist || snapshot.showers.length || snapshot.cloud !== null) sky ??= skyLayer();
    sky?.update(now, snapshot, altitude, p.y);
    if (!indoor && altitude < 700 && (snapshot.demo || snapshot.grid)) soak(now, strength, p);
    opts.air = renderer.getContext && { renderer, view: camera, cars, actors, heightAt };
    // Fog marches through the light of the lamps, also when nothing falls.
    if (foggy() && !wet && opts.air && altitude < 180) {
      lampLight ??= import("./lamp-air.js").then((module) => { lampLight = module; }, console.warn);
      lampLight.lightAir?.(renderer, camera, { ...opts.air, gather: false });
    }
    if (!wet || indoor || altitude >= 180) return;
    if (!rain) {
      rain = precipitation.precipitation({ compact, noise: skyNoise });
      const { mesh } = rain, begin = () => { if (rain?.mesh === mesh) scene.add(mesh); wake(); };
      if (renderer.extensions) precipitation.linkRain(renderer, rain, camera, scene).then(begin, begin);
      else begin();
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
    // Streaks are as wide as pixels of the drawing, not of a finer canvas.
    const { width, height } = renderer.domElement, share = renderer.drawnShare || 1;
    rain.cover.refresh(now, p, roofAt, shelters?.roofs, heightAt);
    if (rain.update(now, wet, width * share, height * share, altitude, opts))
      audible = Math.min(1, Math.sqrt(wet.rate / 6)) * (1 - wet.snow) *
        Math.max(0, 1 - altitude / 70);
  }
  function hide() {
    roadUniforms.roadFilm.value = 0;
    if (rain) {
      rain.mesh.visible = false;
      precipitation.rest?.();
    }
    lampLight?.rest?.();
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
