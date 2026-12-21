import { project } from "../domain/grid.js";
const bbox = "xMin=24.43&xMax=25.315&yMin=60.09&yMax=60.39";
function point(p) {
  if (!Array.isArray(p)) return;
  const [lon, lat] = p;
  if (
    !Number.isFinite(lon) ||
    !Number.isFinite(lat) ||
    lon < 19 ||
    lon > 32 ||
    lat < 59 ||
    lat > 71
  )
    return;
  return project(lat, lon);
}
function geometry(g) {
  const c = g?.coordinates;
  if (!Array.isArray(c)) return [];
  // Exterior rings are outlines only. Never fill courtyards or join disjoint road segments.
  const lines =
    g.type === "Point"
      ? [[c]]
      : g.type === "LineString"
        ? [c]
        : g.type === "MultiLineString"
          ? c
          : g.type === "MultiPolygon"
            ? c.map((a) => a?.[0])
            : g.type === "Polygon"
              ? [c[0]]
              : [];
  return lines
    .filter((a) => Array.isArray(a) && a.length)
    .map((a) => a.map(point))
    .filter((a) => a.every(Boolean));
}
const clean = (s) =>
  typeof s === "string" ? s.replace(/\s+/g, " ").trim().slice(0, 170) : "";
function permit(groups, source, p, lines) {
  const id = clean(p.hakemustunnus),
    start = p.liikennejarjestely_alkaa,
    end = p.liikennejarjestely_paattyy;
  if (
    !id ||
    start > end ||
    p.status !== "Käynnissä" ||
    ![start, end].every(
      (x) =>
        /^\d{4}-\d{2}-\d{2}$/.test(x) &&
        Number.isFinite(Date.parse(x)) &&
        new Date(x).toISOString().startsWith(x + "T"),
    )
  )
    return;
  if (!groups.has(id))
    groups.set(id, {
      key: source.id + "-" + id,
      kind: source.id,
      id,
      window: "calendar",
      title: clean(p.osoite) || id,

      start,
      end,
      lines: [],
    });
  const g = groups.get(id);
  if (g.start === start && g.end === end) g.lines.push(...lines);
}
function traffic(groups, source, p, lines) {
  const a =
      Array.isArray(p.announcements) &&
      p.announcements.find((x) => x?.language === "fi"),
    id = clean(p.situationId);
  if (!id || !a || !clean(a.title)) return;
  const start = Date.parse(a.timeAndDuration?.startTime),
    end = Date.parse(a.timeAndDuration?.endTime);
  if (!Number.isFinite(start) || !(end > start)) return;
  // Only a traffic bulletin can explicitly report a closed road. Works can contain overnight restrictions.
  const effects = Array.isArray(a.features)
    ? a.features.map((x) => clean(x?.name)).filter(Boolean)
    : [];

  groups.set(id, {
    key: source.id + "-" + id,
    kind: source.id,
    id,
    window: "instant",
    title: clean(a.title),
    effects,
    start,
    end,
    lines,
  });
}
const trafficSource = {
  decode: traffic,
  timestamp: "dataUpdatedTime",
  refreshMs: 120000,
  maxAgeMs: 180000,
  headers: { "Digitraffic-User": "jussisaurio/hsl-3d" },
};
const trafficURL = (type) =>
  "https://tie.digitraffic.fi/api/traffic-message/v2/" + type + "?" + bbox;
export const sources = {
  alerts: {
    ...trafficSource,
    id: "alerts",
    url: trafficURL("traffic-announcements"),
  },
  works: { ...trafficSource, id: "works", url: trafficURL("roadworks") },
  permits: {
    id: "permits",
    url: "https://kartta.hel.fi/ws/geoserver/avoindata/wfs?service=WFS&version=2.0.0&request=GetFeature&typeNames=avoindata:Tilapainen_liikennejarjestely_alue&outputFormat=application/json&srsName=EPSG:4326&count=600&propertyName=singlegeom,hakemustunnus,osoite,liikennejarjestely_alkaa,liikennejarjestely_paattyy,status",
    decode: permit,
    timestamp: "timeStamp",
    refreshMs: 900000,
    maxAgeMs: 1800000,
    generated: true,
  },
};
export function decode(data, source, now) {
  if (
    data?.type !== "FeatureCollection" ||
    !Array.isArray(data.features) ||
    data.features.length > 600
  )
    throw Error("Invalid collection");
  const published = Date.parse(data[source.timestamp]);
  // Fintraffic timestamps indicate when the feed changed, not the age of an HTTP response.
  if (
    !Number.isFinite(published) ||
    published > now + 120000 ||
    (source.generated && now - published >= source.maxAgeMs)
  )
    throw Error("Invalid timestamp");
  const groups = new Map();
  for (const f of data.features) {
    const p = f?.properties;
    if (!p) continue;
    const lines = geometry(f.geometry);
    if (!lines.length) continue;

    source.decode(groups, source, p, lines);
  }
  return {
    published,
    rows: [...groups.values()],
    partial: data.numberMatched > data.features.length,
  };
}

// Camera coordinates never enter a request. A cached HTTP response has
// already consumed part of its lifetime before the browser receives it.
export async function fetchStreetSource(source, signal, now) {
  const started = now();
  const response = await fetch(source.url, {
    cache: "no-store",
    credentials: "omit",
    referrerPolicy: "no-referrer",
    redirect: "error",
    signal: AbortSignal.any([signal, AbortSignal.timeout(10000)]),
    headers: source.headers,
  });
  if (response.status === 429) {
    const value = response.headers.get("Retry-After");
    const delay = /^\d+$/.test(value)
      ? Number(value) * 1000
      : Date.parse(value) - now();
    return { retryMs: Math.max(300000, Number.isFinite(delay) ? delay : 0) };
  }
  const age = Number(response.headers.get("Age")) * 1000;
  if (
    !response.ok ||
    !Number.isFinite(age) ||
    age < 0 ||
    age >= source.maxAgeMs
  )
    throw Error("Street source unavailable");
  const data = await response.json();
  const value = decode(data, source, now());
  // Helsinki publishes a generation time. Fintraffic's timestamp is when
  // content changed, which may be long before the most recent valid check.
  const observed = source.generated
    ? Math.min(started - age, value.published)
    : started - age;
  return { ...value, expires: observed + source.maxAgeMs };
}
