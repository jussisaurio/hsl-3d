import { overviewRoutes } from "./domain/route-assets.js";
import { bundledVector } from "./domain/region-grid.js";
import { metresPerPixel } from "./domain/projection.js";
import { overviewSource } from "./domain/map-source.js";
import { touchScreen } from "./device.js";
import { unproject, tileSize, tilesAcross } from "./domain/grid.js";
import { routeData } from "./route-data.js";
import { warmOverview, showWhenPainted } from "./presentation/overview-warm.js";
import { linkAhead } from "./overview-programs.js";
import { scheduleOverview } from "./overview-schedule.js";
import { assetURL, detailsKnown } from "./asset-url.js";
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
  // The map asks for the addresses of its pieces and cannot wait then.
  await detailsKnown();
  const patterns = await Promise.all(
    overviewRoutes.map(async (key) => {
      const data = await routeData(key);
      return data.sort((a, b) => b.stops.length - a.stops.length)[0];
    }),
  );
  const style = {
    version: 8,
    sources: {
      region: overviewSource,
      metro: network(patterns, false),
      stations: network(patterns, true),
    },
    layers,
  };
  // Loading the style and route data can finish after a camera cut. Hold
  // off creating the second GL context until the city is idle again.
  return function mount(x, z) {
    // Bound overscan on narrow phones and large monitors. Set the inset
    // before MapLibre allocates the backing store on first mount.
    function overscan(w, h) {
      const px = Math.min(48, Math.floor(Math.min(w, h) / 18));
      container.style.inset = "-" + px + "px";
      return px;
    }
    // With the density of a phone, 3, it would hold 14 times the pixels of the city.
    const density = Math.min(window.devicePixelRatio || 1, touchScreen ? 1.5 : Infinity);
    container.style.maxWidth = container.style.maxHeight = "";
    let margin = overscan(container.clientWidth, container.clientHeight);
    const preview = !needed() && warmOverview(container, x, z);
    const map = new VectorMap({
      container,
      style,
      ...(preview || { center: [24.9, 60.24], zoom: 10 }),
      // Keep loading bundled parents through a fast jump to detailed tiles.
      cancelPendingTileRequestsWhileZooming: !preview,
      interactive: false,
      attributionControl: false,
      trackResize: false,
      fadeDuration: 0,
      pixelRatio: density,
      transformRequest(url) {
        const match = url.match(/\/(\d+)\/(\d+)\/(\d+)\.pbf$/);
        if (match) {
          const [, z, x, y] = match.map(Number);
          if (bundledVector(z, x, y))
            return {
              url:
                location.origin +
                assetURL("/vector/" + z + "/" + x + "-" + y + ".pbf"),
            };
        }
        return { url };
      },
    });
    linkAhead(map);
    showWhenPainted(container, map);
    const repaint = scheduleOverview(map, needed, idle);
    let lastX, lastZ, scale, bearing, width, height, shown;
    function update(x, z, dist, yaw, w, h, visible) {
      repaint();
      if (!visible && !needed()) return;
      const resized = width !== w || height !== h;
      const translating =
        !resized && scale === dist && bearing === yaw && shown === visible;
      if (translating && x === lastX && z === lastZ) return;
      lastX = x;
      lastZ = z;
      const [lat, lon] = unproject(x, z);
      // A flat Mercator map at fixed scale and bearing moves rigidly.
      // Keep the extra border offscreen, snapping to physical pixels.
      let center = [lon, lat];
      if (visible && translating) {
        const p = map.project(center);
        const ratio = map.getPixelRatio();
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
        (tileSize * tilesAcross) / (512 * metresPerPixel(dist, h)),
      );
      if (resized) {
        if (preview) container.style.maxWidth = container.style.maxHeight = "";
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
    update.dispose = () => map.remove();
    return update;
  };
}
