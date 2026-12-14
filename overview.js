import { assetFetch as fetch, assetURL } from "./asset-url.js";
import { Map as VectorMap } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
const src = "region";
const layer = (id, type, sourceLayer, paint, filter) => ({
  id,
  type,
  source: src,
  "source-layer": sourceLayer,
  paint,
  ...(filter ? { filter } : {}),
});
const fill = (id, key, color, filter) =>
  layer(id, "fill", key, { "fill-color": color }, filter);
const classes = (...names) => ["in", ["get", "class"], ["literal", names]];
const width = (a, b) => [
  "interpolate",
  ["exponential", 1.45],
  ["zoom"],
  9,
  a,
  14,
  b,
];
const line = (id, key, color, w, filter, other = {}) => ({
  ...layer(
    id,
    "line",
    key,
    { "line-color": color, "line-width": w, ...other },
    filter,
  ),
  layout: { "line-join": "round", "line-cap": "round" },
});
const main = classes("motorway", "trunk", "primary");
const local = classes("minor", "secondary", "tertiary", "service");
const layers = [
  { id: "base", type: "background", paint: { "background-color": "#eeeee5" } },
  fill("woods", "landcover", [
    "match",
    ["get", "class"],
    "wood",
    "#b1d4b8",
    "grass",
    "#d1e4be",
    "#cedfd0",
  ]),
  fill(
    "neighborhoods",
    "landuse",
    "#e1e2de",
    classes("residential", "quarter", "neighbourhood"),
  ),
  fill(
    "commercial",
    "landuse",
    "#d6d9db",
    classes("commercial", "industrial", "retail", "railway"),
  ),
  fill("parks", "park", "#b7dcbc"),
  line("streams", "waterway", "#85bfd4", width(0.65, 3)),
  fill("sea", "water", "#95ccde"),
  line("shore", "water", "#7ebacf", 0.75),
  fill("piers", "transportation", "#e4e6df", classes("pier")),
  fill("buildings", "building", "#c1c6c5"),
  line("local outline", "transportation", "#c3c8c6", width(0.65, 5.7), local),
  line("local roads", "transportation", "#ffffff", width(0.42, 4.4), local),
  line("ring outline", "transportation", "#c8ae78", width(1.45, 8.5), main),
  line("ring roads", "transportation", "#fff0bc", width(0.85, 6.6), main),
  line("rail", "transportation", "#8a859e", width(0.94, 3.8), classes("rail")),
  line("ties", "transportation", "#ffffff", width(0.32, 1.8), classes("rail"), {
    "line-dasharray": [4, 5],
  }),
  line("ferry", "transportation", "#428faa", 1.2, classes("ferry"), {
    "line-dasharray": [3, 4],
  }),
  {
    id: "metro",
    source: "metro",
    type: "line",
    layout: { "line-join": "round" },
    paint: { "line-width": width(1.6, 5), "line-color": "#ee7131" },
  },
  {
    id: "stations",
    source: "stations",
    type: "circle",
    paint: {
      "circle-color": "#fff",
      "circle-stroke-width": 1.4,
      "circle-stroke-color": "#db5c21",
      "circle-radius": width(1.5, 4),
    },
  },
];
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
export async function createOverview(container) {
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
            url: location.origin + assetURL("/vector/" + z + "/" + x + "-" + y + ".pbf"),
          };
      }
      return { url };
    },
  });
  let previous = "", width, height;
  return function update(x, z, dist, yaw, w, h) {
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
      width = w; height = h;
      map.resize();
    }
    map.jumpTo({ center: [lon, lat], bearing: (-yaw * 180) / Math.PI, zoom });
  };
}
