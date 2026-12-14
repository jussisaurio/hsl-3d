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
export const layers = [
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
