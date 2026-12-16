import { routeData } from "./route-data.js";
import { scheduleOverview } from "./overview-schedule.js";
import { assetURL } from "./asset-url.js";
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
      const data = await routeData("metro" + name);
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
    // Bound overscan on narrow phones and large monitors. Set the inset
    // before MapLibre allocates the backing store on first mount.
    function overscan(w, h) {
      const px = Math.min(48, Math.floor(Math.min(w, h) / 18));
      container.style.inset = "-" + px + "px";
      return px;
    }
    let margin = overscan(container.clientWidth, container.clientHeight);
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
    let lastX, lastZ, scale, bearing, width, height, shown;
    function update(x, z, dist, yaw, w, h, visible) {
      repaint();
      const resized = width !== w || height !== h;
      const translating =
        !resized && scale === dist && bearing === yaw && shown === visible;
      if (translating && x === lastX && z === lastZ) return;
      lastX = x;
      lastZ = z;
      const lon = ((9327 + x / 1216) / 16384) * 360 - 180;
      const lat =
        (Math.atan(Math.sinh(Math.PI * (1 - (4742 + z / 1216) / 8192))) * 180) /
        Math.PI;
      // A flat Mercator map at fixed scale and bearing moves rigidly.
      // Keep the extra border offscreen, snapping to physical pixels.
      let center = [lon, lat];
      if (visible && translating) {
        const p = map.project(center);
        const ratio = window.devicePixelRatio || 1;
        const dx = Math.round((w / 2 + margin - p.x) * ratio) / ratio;
        const dy = Math.round((h / 2 + margin - p.y) * ratio) / ratio;
        if (Math.max(Math.abs(dx), Math.abs(dy)) <= margin - 1) {
          container.style.transform =
            "translate3d(" + dx + "px," + dy + "px,0)";
          return;
        }
        // Move two thirds of the spare border ahead of the gesture.
        // Shift the canvas back by the same pixel offset for this frame.
        // The inverse projection also handles a rotated map.
        const lead = Math.floor((margin * ratio * 2) / 3) / ratio;
        const ax = Math.abs(dx) >= margin / 2 ? -Math.sign(dx) * lead : 0;
        const ay = Math.abs(dy) >= margin / 2 ? -Math.sign(dy) * lead : 0;
        center = map.unproject([p.x + ax, p.y + ay]);
        container.style.transform = "translate3d(" + ax + "px," + ay + "px,0)";
      } else container.style.transform = "";
      shown = visible;
      scale = dist;
      bearing = yaw;
      const zoom = Math.log2(
        (1216 * 16384 * h) / (512 * 2 * dist * Math.tan(Math.PI / 8)),
      );
      if (resized) {
        margin = overscan(w, h);
        width = w;
        height = h;
        map.resize();
      }
      map.jumpTo({ center, bearing: (-yaw * 180) / Math.PI, zoom });
      // jumpTo schedules the map for the following animation frame.
      // Draw the new pose with this frame's markers instead.
      if (visible) map.redraw();
    }
    update.resume = repaint;
    return update;
  };
}
