import { scheduleOverview } from "./overview-schedule.js";
import { assetFetch as fetch, assetURL } from "./asset-url.js";
import { Map as VectorMap } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { layers } from "./regional-style.js";
function network(patterns, stops) {
  return {
    type: "geojson",
    data: {
      type: "FeatureCollection",
      features: patterns.map((p) => ({
        type: "Feature",
        properties: {},
        geometry: {
          type: stops ? "MultiPoint" : "LineString",
          coordinates: (stops ? p.stops : p.line).map(([lat, lon]) => [
            lon,
            lat,
          ]),
        },
      })),
    },
  };
}
export async function loadOverview(container, needed, idle) {
  const patterns = await Promise.all(
    ["M1", "M2"].map(async (name) => {
      const data = await (await fetch("/routes/metro" + name + ".json")).json();
      return data.sort((a, b) => b.stops.length - a.stops.length)[0];
    }),
  );
  const style = {
    version: 8,
    sources: {
      region: {
        type: "vector",
        tiles: [
          "https://tiles.openfreemap.org/planet/20261122_124456_pt/{z}/{x}/{y}.pbf",
        ],
        minzoom: 8,
        maxzoom: 14,
      },
      metro: network(patterns, false),
      stations: network(patterns, true),
    },
    layers,
  };
  // Loading the style and route data can finish after a camera cut. Hold
  // off creating the second GL context until the city is idle again.
  return function mount() {
    const map = new VectorMap({
      container,
      style,
      center: [24.9, 60.24],
      zoom: 10,
      interactive: false,
      attributionControl: false,
      trackResize: false,
      fadeDuration: 0,
      transformRequest(url) {
        const match = url.match(/\/(10|11)\/(\d+)\/(\d+)\.pbf$/);
        if (match) {
          const [, z, x, y] = match.map(Number);
          if (
            (z === 10 && x >= 581 && x <= 583 && y >= 295 && y <= 296) ||
            (z === 11 && x >= 1163 && x <= 1167 && y >= 590 && y <= 593)
          )
            return {
              url:
                location.origin +
                assetURL("/vector/" + z + "/" + x + "-" + y + ".pbf"),
            };
        }
        return { url };
      },
    });
    const repaint = scheduleOverview(map, needed, idle);
    let previous = "",
      width,
      height;
    function update(x, z, dist, yaw, w, h) {
      repaint();
      const key = [x, z, dist, yaw, w, h].join();
      if (previous === key) return;
      previous = key;
      const lon = ((9327 + x / 1216) / 16384) * 360 - 180;
      const lat =
        (Math.atan(Math.sinh(Math.PI * (1 - (4742 + z / 1216) / 8192))) * 180) /
        Math.PI;
      const zoom = Math.log2(
        (1216 * 16384 * h) / (512 * 2 * dist * Math.tan(Math.PI / 8)),
      );
      if (width !== w || height !== h) {
        width = w;
        height = h;
        map.resize();
      }
      map.jumpTo({ center: [lon, lat], bearing: (-yaw * 180) / Math.PI, zoom });
    }
    update.resume = repaint;
    return update;
  };
}
